import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { InteractiveCard } from '../components/InteractiveCard';
import { Reveal, SectionStage } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';
import { profileData } from '../data/portfolio';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a brief subject for your inquiry.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [emailCopied, setEmailCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      setStatusMessage({
        type: 'error',
        text: `Unable to access clipboard automatically. Please use ${profileData.contact.email}.`,
      });
    }
  };

  const buildMailtoHref = (form: FormValues) => {
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Hello Ansar,\n\n${form.message.trim()}\n\n---\nFrom: ${form.name.trim()}\nReply Email: ${form.email.trim()}`
    );
    return `mailto:${profileData.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    const mailtoHref = buildMailtoHref(values);
    setStatusMessage({
      type: 'success',
      text: 'Your message draft has been prepared for your email application. If it did not open automatically, use the button below or copy the message.',
      mailtoHref,
    });

    const anchor = document.createElement('a');
    anchor.href = mailtoHref;
    anchor.click();
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${profileData.contact.email}\nSubject: ${values.subject.trim()}\n\nHello Ansar,\n\n${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`;
    try {
      await navigator.clipboard.writeText(draft);
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2400);
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Clipboard access was unavailable. Please copy the email address directly.',
      });
    }
  };

  return (
    <SectionStage
      id="contact"
      ariaLabelledBy="contact-heading"
      className="relative z-10 bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="contact-heading">
          <SectionHeader
            chapter="07"
            eyebrow="Get in Touch"
            title="Contact & Professional Inquiries"
            description="Reach out directly via phone, email, or LinkedIn for regional banking discussions, professional networking, or leadership opportunities."
          />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Direct Channels */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <Reveal delayMs={40}>
              <InteractiveCard className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)] hover:border-[var(--accent-primary)]">
                <a
                  href={profileData.contact.phoneHref}
                  className="group flex items-center justify-between gap-4 p-5 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary)]/25 bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110">
                      <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Phone
                      </p>
                      <p className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)]">
                        {profileData.contact.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-0.5">
                    Call
                  </span>
                </a>
              </InteractiveCard>
            </Reveal>

            <Reveal delayMs={90}>
              <InteractiveCard className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={profileData.contact.emailHref}
                    className="group flex min-w-0 items-center gap-4 cursor-pointer"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary)]/25 bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110">
                      <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Email
                      </p>
                      <p className="mt-0.5 truncate font-display text-sm font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-base">
                        {profileData.contact.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="interactive-btn inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <span className="sr-only" aria-live="polite">
                  {emailCopied ? 'Email address copied to clipboard.' : ''}
                </span>
              </InteractiveCard>
            </Reveal>

            <Reveal delayMs={140}>
              <InteractiveCard className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)] hover:border-[var(--accent-primary)]">
                <a
                  href={profileData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-5 cursor-pointer"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary)]/25 bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110">
                      <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 truncate font-display text-sm font-bold text-[var(--text-primary)]">
                        {profileData.contact.linkedinLabel}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </InteractiveCard>
            </Reveal>

            <Reveal delayMs={180}>
              <InteractiveCard className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)]">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Curriculum Vitae
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Download the complete verified PDF resume for offline review.
                </p>
                <ActionButton
                  as="a"
                  variant="primary"
                  href={profileData.resume.url}
                  download={profileData.resume.fileName}
                  className="mt-4 px-4 py-2.5 text-xs"
                >
                  <Download
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Download {profileData.resume.fileName}</span>
                </ActionButton>
              </InteractiveCard>
            </Reveal>
          </div>

          {/* Interactive Contact Form */}
          <Reveal delayMs={100} className="min-w-0 lg:col-span-7">
            <InteractiveCard
              enableTilt={false}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)] sm:p-8"
            >
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Send a Direct Message
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Compose an inquiry below to open a pre-addressed draft in your email client.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="e.g. Rajesh Kumar"
                      className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-all duration-200 placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15 focus:outline-none"
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs text-red-500 dark:text-red-400"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@organization.com"
                      className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-all duration-200 placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15 focus:outline-none"
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs text-red-500 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, subject: e.target.value }));
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Regional operations inquiry or professional connection"
                    className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-all duration-200 placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15 focus:outline-none"
                  />
                  {errors.subject ? (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs text-red-500 dark:text-red-400"
                    >
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details regarding your message or inquiry..."
                    className="mt-2 w-full resize-y rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-all duration-200 placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15 focus:outline-none"
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-red-500 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {statusMessage ? (
                  <div
                    role="alert"
                    className={`rounded-xl border p-4 text-sm ${
                      statusMessage.type === 'success'
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                        : 'border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-300'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {statusMessage.type === 'success' ? (
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <div className="space-y-2.5">
                        <p>{statusMessage.text}</p>
                        {statusMessage.type === 'success' && statusMessage.mailtoHref ? (
                          <div className="flex flex-wrap gap-2">
                            <ActionButton
                              as="a"
                              variant="primary"
                              href={statusMessage.mailtoHref}
                              className="px-3 py-1.5 text-xs"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Open Email Client</span>
                            </ActionButton>
                            <button
                              type="button"
                              onClick={handleCopyDraft}
                              className="interactive-btn inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                            >
                              {draftCopied ? (
                                <>
                                  <Check
                                    className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                                    aria-hidden="true"
                                  />
                                  <span>Draft Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Copy Message Draft</span>
                                </>
                              )}
                            </button>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-[var(--text-muted)]">
                    Uses a direct mailto handoff — no third-party form tracking.
                  </p>
                  <ActionButton type="submit" variant="primary" className="py-2.5">
                    <Send
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>Compose Email</span>
                  </ActionButton>
                </div>
              </form>
            </InteractiveCard>
          </Reveal>
        </div>
      </div>
    </SectionStage>
  );
}
