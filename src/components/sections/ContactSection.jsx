import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import Reveal from '../ui/Reveal';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.name = 'Name must not exceed 100 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please enter a subject.';
  } else if (subject.length < 2) {
    errors.subject = 'Subject must be at least 2 characters.';
  } else if (subject.length > 150) {
    errors.subject = 'Subject must not exceed 150 characters.';
  }

  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 5000) {
    errors.message = 'Message must not exceed 5000 characters.';
  }

  return errors;
}

function buildComposedBody(values) {
  return [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    '',
    'Message:',
    values.message.trim(),
  ].join('\n');
}

function buildGmailComposeUrl(values) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PERSONAL_INFO.email,
    su: values.subject.trim(),
    body: buildComposedBody(values),
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function buildMailtoHref(values) {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(buildComposedBody(values));
  return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    companyWebsite: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({
    type: 'idle',
    message: '',
    draftLinks: null,
  });
  const [copiedField, setCopiedField] = useState('');
  const submittingLockRef = useRef(false);

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '', draftLinks: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submittingLockRef.current || status.type === 'submitting') {
      return;
    }

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
        draftLinks: null,
      });
      return;
    }

    submittingLockRef.current = true;
    setFieldErrors({});
    setStatus({
      type: 'submitting',
      message: 'Delivering your message...',
      draftLinks: null,
    });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          companyWebsite: formData.companyWebsite,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus({
          type: 'error',
          message:
            data?.error ||
            `Delivery failed (HTTP ${response.status}). Your message was preserved—you can retry or use Open in Email Client.`,
          draftLinks: null,
        });
        return;
      }

      setStatus({
        type: 'success',
        message:
          data.message ||
          `Thank you! Your message has been delivered to ${PERSONAL_INFO.email}.`,
        draftLinks: null,
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        companyWebsite: '',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error while contacting the email API. Your form data is preserved—please try again or use Open in Email Client.',
        draftLinks: null,
      });
    } finally {
      submittingLockRef.current = false;
    }
  };

  const handleOpenEmailClient = () => {
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: 'error',
        message:
          'Please complete all fields (Name, Email, Subject, and Message) before opening an email draft.',
        draftLinks: null,
      });
      return;
    }

    setFieldErrors({});
    const gmailUrl = buildGmailComposeUrl(formData);
    const mailtoUrl = buildMailtoHref(formData);

    const popup = window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    if (popup) {
      setStatus({
        type: 'info',
        message: `Gmail Compose draft opened in a new tab addressed to ${PERSONAL_INFO.email}. Please send the draft inside Gmail (it is not sent automatically).`,
        draftLinks: { gmailUrl, mailtoUrl },
      });
      return;
    }

    // Fallback to mailto: if popup blocker prevented opening Gmail in a new tab
    window.location.href = mailtoUrl;
    setStatus({
      type: 'info',
      message: `Popup blocked for a new tab, so your system mailto handler was triggered for ${PERSONAL_INFO.email}. You can also use the direct Gmail or mailto links below.`,
      draftLinks: { gmailUrl, mailtoUrl },
    });
  };

  const isSubmitting = status.type === 'submitting';

  return (
    <section
      id="contact"
      className="flex min-h-[100svh] flex-col justify-center border-t border-hairline bg-surface-secondary pb-16 pt-24 sm:pb-20 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              07 / Contact Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Let&apos;s connect about engineering roles and projects.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Reach out directly via the form below, Gmail, phone, or LinkedIn
              for software engineering internships, full-stack opportunities, or
              technical collaborations.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-card-glass p-6 sm:p-8">
              <div className="space-y-4">
                <div className="rounded-2xl border border-hairline bg-surface-primary/65 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                      <Mail className="h-3.5 w-3.5 text-blue-500" />
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[11px] text-ink-secondary transition hover:bg-blue-500/10 hover:text-ink-primary"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="mt-1.5 block break-all text-sm font-semibold text-ink-primary transition hover:text-blue-500"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <div className="rounded-2xl border border-hairline bg-surface-primary/65 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                      <Phone className="h-3.5 w-3.5 text-cyan-500" />
                      Phone
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[11px] text-ink-secondary transition hover:bg-blue-500/10 hover:text-ink-primary"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                    className="mt-1.5 block text-sm font-semibold text-ink-primary transition hover:text-blue-500"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>

                <div className="rounded-2xl border border-hairline bg-surface-primary/65 p-4">
                  <span className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-purple-500" />
                    Location
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-hairline pt-5">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-hairline bg-surface-primary/70 px-4 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-blue-500/40"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-hairline bg-surface-primary/70 px-4 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-blue-500/40"
                >
                  <LinkedinIcon className="h-4 w-4 text-blue-500" />
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-card-glass p-6 sm:p-8"
            >
              {/* Honeypot anti-spam field (hidden from human users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company-website">Company Website</label>
                <input
                  id="contact-company-website"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.companyWebsite}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-ink-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(fieldErrors.name)}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Recruiter or Hiring Manager"
                    className={`w-full rounded-xl border bg-surface-primary/75 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 disabled:opacity-60 ${
                      fieldErrors.name
                        ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-hairline focus:border-blue-500 focus:ring-blue-500/20'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-rose-500">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-ink-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(fieldErrors.email)}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={`w-full rounded-xl border bg-surface-primary/75 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 disabled:opacity-60 ${
                      fieldErrors.email
                        ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-hairline focus:border-blue-500 focus:ring-blue-500/20'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-rose-500">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-ink-secondary"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  disabled={isSubmitting}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Software Engineering / Full Stack Opportunity"
                  className={`w-full rounded-xl border bg-surface-primary/75 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 disabled:opacity-60 ${
                    fieldErrors.subject
                      ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-hairline focus:border-blue-500 focus:ring-blue-500/20'
                  }`}
                />
                {fieldErrors.subject && (
                  <p className="mt-1 text-xs text-rose-500">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  disabled={isSubmitting}
                  aria-invalid={Boolean(fieldErrors.message)}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share role details, project scope, or interview availability..."
                  className={`w-full resize-y rounded-xl border bg-surface-primary/75 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 disabled:opacity-60 ${
                    fieldErrors.message
                      ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-hairline focus:border-blue-500 focus:ring-blue-500/20'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-rose-500">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : status.type === 'error'
                        ? 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                        : 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-cyan-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : status.type === 'submitting' ? (
                    <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div className="space-y-1.5">
                    <p>{status.message}</p>
                    {status.draftLinks && (
                      <div className="flex flex-wrap gap-3 pt-0.5 font-mono text-[11px]">
                        <a
                          href={status.draftLinks.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline hover:opacity-80"
                        >
                          Open Gmail Compose
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={status.draftLinks.mailtoUrl}
                          className="inline-flex items-center gap-1 underline hover:opacity-80"
                        >
                          Use mailto: fallback
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-xl btn-primary-gradient px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleOpenEmailClient}
                  className="inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-surface-primary/75 px-4 py-3 text-sm font-semibold text-ink-primary transition hover:border-blue-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Mail className="h-4 w-4 text-cyan-500" />
                  Open in Email Client
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
