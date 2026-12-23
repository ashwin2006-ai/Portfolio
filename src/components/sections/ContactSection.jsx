import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import ClickSpark from '../reactbits/ClickSpark';
import ElectricBorder from '../reactbits/ElectricBorder';
import StarBorder from '../reactbits/StarBorder';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';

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
  const { theme } = useTheme();
  const isDark = theme === 'dark';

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
  const directEmailHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent("Let's Work Together")}`;

  return (
    <section
      id="contact"
      className="flex min-h-[100svh] w-full max-w-full flex-col justify-center overflow-x-clip border-t border-hairline bg-surface-secondary pb-20 pt-24 sm:pb-24 sm:pt-28"
    >
      <ClickSpark
        sparkColor={
          isDark
            ? ['#38bdf8', '#60a5fa', '#a78bfa']
            : ['#2563eb', '#0891b2', '#7c3aed']
        }
        sparkSize={12}
        sparkRadius={26}
        sparkCount={8}
        duration={450}
        easing="ease-out"
        className="!h-auto"
      >
        <div className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              07 / Contact Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-indigo-400">
                LET&apos;S WORK TOGETHER
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Have an idea or exciting opportunity? Let&apos;s build something
              amazing together.
            </p>
          </div>

          {/* Highlighted Contact Container — React Bits ElectricBorder */}
          <div className="mt-10">
            <ElectricBorder
              theme={isDark ? 'dark' : 'light'}
              color={isDark ? '#38bdf8' : '#2563eb'}
              glowColor={isDark ? '#818cf8' : '#06b6d4'}
              borderRadius={28}
              chaos={0.35}
              spread={0.5}
              speed={0.85}
              thickness={1.4}
              glow={0.5}
              intensity={isDark ? 0.7 : 0.56}
              arcs={1}
              flicker={0.35}
            >
              <div className="relative rounded-[28px] bg-card-glass p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Direct Contact Info & Quick Actions */}
                  <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-5">
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-surface-primary/80 px-3 py-1 text-xs font-medium text-ink-secondary">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <span>{PERSONAL_INFO.availability}</span>
                      </div>

                      <div className="rounded-2xl border border-hairline bg-surface-primary/70 p-4">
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
                          className="mt-1.5 block break-all text-sm font-semibold text-ink-primary transition hover:text-blue-600 dark:hover:text-cyan-400"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                      </div>

                      <div className="rounded-2xl border border-hairline bg-surface-primary/70 p-4">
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
                          className="mt-1.5 block text-sm font-semibold text-ink-primary transition hover:text-blue-600 dark:hover:text-cyan-400"
                        >
                          {PERSONAL_INFO.phone}
                        </a>
                      </div>

                      <div className="rounded-2xl border border-hairline bg-surface-primary/70 p-4">
                        <span className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                          <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                          Location
                        </span>
                        <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                          {PERSONAL_INFO.location}
                        </p>
                      </div>
                    </div>

                    {/* Primary StarBorder CTA + Direct Links */}
                    <div className="space-y-3 border-t border-hairline pt-5">
                      <StarBorder
                        as="a"
                        href={directEmailHref}
                        theme={isDark ? 'dark' : 'light'}
                        color={isDark ? '#38bdf8' : '#60a5fa'}
                        trailColor={isDark ? '#818cf8' : '#22d3ee'}
                        backgroundColor={isDark ? '#0f172a' : '#1d4ed8'}
                        textColor="#ffffff"
                        borderColor={
                          isDark
                            ? 'rgba(56, 189, 248, 0.35)'
                            : 'rgba(37, 99, 235, 0.4)'
                        }
                        duration={3.5}
                        radius={14}
                        className="w-full justify-center text-sm font-semibold tracking-wide transition hover:-translate-y-0.5"
                      >
                        <Mail className="h-4 w-4" />
                        <span>GET IN TOUCH</span>
                      </StarBorder>

                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                        <a
                          href={directEmailHref}
                          className="flex items-center justify-center gap-2 rounded-xl border border-hairline bg-surface-primary/75 px-3 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-blue-500/45 hover:text-blue-600 dark:hover:text-cyan-400"
                        >
                          <Mail className="h-3.5 w-3.5 text-blue-500" />
                          Email Me
                        </a>

                        <a
                          href={PERSONAL_INFO.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 rounded-xl border border-hairline bg-surface-primary/75 px-3 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-blue-500/45 hover:text-blue-600 dark:hover:text-cyan-400"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>

                        <a
                          href={PERSONAL_INFO.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 rounded-xl border border-hairline bg-surface-primary/75 px-3 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-blue-500/45 hover:text-blue-600 dark:hover:text-cyan-400"
                        >
                          <LinkedinIcon className="h-3.5 w-3.5 text-blue-500" />
                          LinkedIn
                        </a>

                        {PERSONAL_INFO.resumePath && (
                          <div className="flex items-stretch overflow-hidden rounded-xl border border-hairline bg-surface-primary/75 transition hover:border-blue-500/45">
                            <a
                              href={PERSONAL_INFO.resumePath}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="View Resume (PDF)"
                              className="flex flex-1 items-center justify-center gap-1.5 px-2.5 py-2.5 text-xs font-semibold text-ink-primary transition hover:text-blue-600 dark:hover:text-cyan-400"
                            >
                              <FileText className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                              <span>Resume</span>
                            </a>
                            <a
                              href={PERSONAL_INFO.resumePath}
                              download={PERSONAL_INFO.resumeFileName}
                              aria-label="Download Resume PDF"
                              title="Download Resume PDF"
                              className="flex items-center justify-center border-l border-hairline px-2.5 text-ink-secondary transition hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-cyan-400"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Contact Message Form */}
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex min-w-0 flex-col justify-between rounded-2xl border border-hairline bg-surface-primary/55 p-5 sm:p-6 lg:col-span-7"
                  >
                    <div>
                      {/* Honeypot anti-spam field */}
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="contact-company-website">
                          Company Website
                        </label>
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
                            className={`w-full rounded-xl border bg-surface-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 disabled:opacity-60 ${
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
                            className={`w-full rounded-xl border bg-surface-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 disabled:opacity-60 ${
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
                          className={`w-full rounded-xl border bg-surface-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 disabled:opacity-60 ${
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
                          className={`w-full resize-y rounded-xl border bg-surface-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 disabled:opacity-60 ${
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
                    </div>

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
                        className="inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-surface-primary px-4 py-3 text-sm font-semibold text-ink-primary transition hover:border-blue-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Mail className="h-4 w-4 text-cyan-500" />
                        Open in Email Client
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </ElectricBorder>
          </div>
        </div>
      </ClickSpark>
    </section>
  );
}
