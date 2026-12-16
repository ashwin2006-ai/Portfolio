import { Resend } from 'resend';

const DEFAULT_CONTACT_EMAIL = 'ashwincaliaperoumal@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRequests = new Map();

/**
 * Filter ASCII control characters using char codes (avoids control-regex lint warnings).
 */
function stripControlChars(value, { allowNewlinesAndTabs = false } = {}) {
  let out = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code === 127) continue;
    if (code < 32) {
      if (allowNewlinesAndTabs && (code === 9 || code === 10)) {
        out += value[i];
      } else {
        out += allowNewlinesAndTabs ? '' : ' ';
      }
      continue;
    }
    out += value[i];
  }
  return out;
}

/**
 * Strip CR, LF, NUL, and control characters from single-line header fields
 * to prevent email header injection.
 */
export function sanitizeHeaderField(value) {
  if (typeof value !== 'string') return '';
  return stripControlChars(value, { allowNewlinesAndTabs: false })
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalize newlines and strip dangerous control characters in message text.
 */
export function sanitizeMessageBody(value) {
  if (typeof value !== 'string') return '';
  const normalized = value.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  return stripControlChars(normalized, { allowNewlinesAndTabs: true }).trim();
}

export function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactPayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      isMalformed: true,
      isSpam: false,
      errors: {},
      sanitized: null,
    };
  }

  const honeypot =
    typeof raw.website === 'string'
      ? raw.website.trim()
      : typeof raw.companyWebsite === 'string'
        ? raw.companyWebsite.trim()
        : '';

  if (honeypot.length > 0) {
    return {
      isMalformed: false,
      isSpam: true,
      errors: {},
      sanitized: null,
    };
  }

  const name = sanitizeHeaderField(raw.name);
  const email = sanitizeHeaderField(raw.email);
  const subject = sanitizeHeaderField(raw.subject);
  const message = sanitizeMessageBody(raw.message);

  const errors = {};

  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.name = 'Name must not exceed 100 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Subject is required.';
  } else if (subject.length < 2) {
    errors.subject = 'Subject must be at least 2 characters.';
  } else if (subject.length > 150) {
    errors.subject = 'Subject must not exceed 150 characters.';
  }

  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 5000) {
    errors.message = 'Message must not exceed 5000 characters.';
  }

  return {
    isMalformed: false,
    isSpam: false,
    errors,
    sanitized: { name, email, subject, message },
  };
}

/**
 * In-memory per-instance sliding-window rate limiter keyed by client IP.
 */
export function checkRateLimit(clientIp, now = Date.now()) {
  const key = clientIp || 'unknown';
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequests.get(key) || []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    ipRequests.set(key, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  ipRequests.set(key, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimitStore() {
  ipRequests.clear();
}

export function extractClientIp(headers = {}, fallbackIp = '') {
  const forwarded = headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return fallbackIp || 'unknown';
}

const PLACEHOLDER_API_KEYS = new Set([
  'your_resend_api_key',
  're_your_resend_api_key_here',
]);

export function validateServerEnv(env = process.env) {
  const apiKey = (env.RESEND_API_KEY || '').trim();
  const contactEmail = sanitizeHeaderField(
    env.CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL
  );
  const fromEmail = sanitizeHeaderField(env.FROM_EMAIL || '');

  const missing = [];
  if (!apiKey || PLACEHOLDER_API_KEYS.has(apiKey)) {
    missing.push('RESEND_API_KEY');
  }
  if (
    !fromEmail ||
    fromEmail.includes('your_verified_sender@example.com')
  ) {
    missing.push('FROM_EMAIL');
  }
  if (!contactEmail || !EMAIL_REGEX.test(contactEmail)) {
    missing.push('CONTACT_EMAIL');
  }

  return {
    valid: missing.length === 0,
    missing,
    config: { apiKey, contactEmail, fromEmail },
  };
}

export async function handleContactSubmission({
  method,
  body,
  clientIp,
  env = process.env,
  sendEmailFn,
}) {
  if (method !== 'POST') {
    return {
      status: 405,
      headers: { Allow: 'POST' },
      body: { ok: false, error: 'Method not allowed. Use POST.' },
    };
  }

  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return {
      status: 429,
      headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      body: {
        ok: false,
        error:
          'Too many messages sent recently. Please wait a few minutes or use Open in Email Client.',
      },
    };
  }

  const validation = validateContactPayload(body);

  if (validation.isMalformed) {
    return {
      status: 400,
      headers: {},
      body: { ok: false, error: 'Invalid JSON request payload.' },
    };
  }

  if (validation.isSpam) {
    return {
      status: 400,
      headers: {},
      body: { ok: false, error: 'Request rejected by spam protection.' },
    };
  }

  if (Object.keys(validation.errors).length > 0) {
    const firstError = Object.values(validation.errors)[0];
    return {
      status: 400,
      headers: {},
      body: {
        ok: false,
        error: firstError,
        fieldErrors: validation.errors,
      },
    };
  }

  const envCheck = validateServerEnv(env);
  if (!envCheck.valid) {
    return {
      status: 503,
      headers: {},
      body: {
        ok: false,
        error: `Email delivery is not configured on the server (missing or placeholder: ${envCheck.missing.join(', ')}). Configure these server environment variables or use Open in Email Client.`,
      },
    };
  }

  const { apiKey, contactEmail, fromEmail } = envCheck.config;

  const { name, email, subject, message } = validation.sanitized;

  const textBody = [
    'New message from your developer portfolio contact form',
    '-----------------------------------------------------',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a; line-height: 1.6;">
      <h2 style="margin: 0 0 16px; font-size: 18px; color: #1d4ed8;">New Portfolio Contact Message</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tr>
          <td style="padding: 6px 0; font-weight: 600; width: 90px; color: #475569;">Name:</td>
          <td style="padding: 6px 0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: 600; color: #475569;">Email:</td>
          <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: 600; color: #475569;">Subject:</td>
          <td style="padding: 6px 0;">${escapeHtml(subject)}</td>
        </tr>
      </table>
      <div style="padding: 16px; border-radius: 10px; background: #f8fafc; border: 1px solid #e2e8f0; white-space: pre-wrap; font-size: 14px;">${escapeHtml(message)}</div>
    </div>
  `.trim();

  try {
    const emailPayload = {
      from: fromEmail,
      to: [contactEmail],
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    };

    const result = sendEmailFn
      ? await sendEmailFn(emailPayload)
      : await new Resend(apiKey).emails.send(emailPayload);

    if (result?.error || !result?.data?.id) {
      const statusCode = result?.error?.statusCode;
      const isAuthOrSenderError = statusCode === 401 || statusCode === 403;
      return {
        status: 502,
        headers: {},
        body: {
          ok: false,
          error: isAuthOrSenderError
            ? 'Email provider rejected the API key or sender address. Verify RESEND_API_KEY and FROM_EMAIL.'
            : result?.error?.message ||
              'Email provider failed to send the message. Please try again or use Open in Email Client.',
        },
      };
    }

    return {
      status: 200,
      headers: {},
      body: {
        ok: true,
        id: result.data.id,
        message: `Your message has been delivered to ${contactEmail}.`,
      },
    };
  } catch {
    return {
      status: 502,
      headers: {},
      body: {
        ok: false,
        error:
          'Unable to reach the email provider right now. Please try again or use Open in Email Client.',
      },
    };
  }
}
