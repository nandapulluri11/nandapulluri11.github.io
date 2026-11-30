import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/personal';
import { SectionHeading } from './SectionHeading';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be under 100 characters.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a subject (at least 3 characters).')
    .max(150, 'Subject must be under 150 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter a message (at least 10 characters).')
    .max(2000, 'Message must be under 2000 characters.'),
  // Honeypot field for spam protection
  botcheck: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string; mailtoFallback?: string };

const INPUT_CLASS =
  'w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 transition-colors focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none';

export function Contact() {
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      botcheck: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Prevent accidental duplicate submissions while in flight
    if (submission.status === 'submitting') {
      return;
    }

    // Spam protection: honeypot check
    if (data.botcheck && data.botcheck.length > 0) {
      return;
    }

    // Rate-limit guard (30 seconds between submissions)
    const now = Date.now();
    if (now - lastSubmitTime < 30_000) {
      setSubmission({
        status: 'error',
        message: 'Please wait a few seconds before sending another message.',
      });
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      data.subject
    )}&body=${encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`)}`;

    if (!accessKey) {
      setSubmission({
        status: 'error',
        message:
          'The contact form service key (VITE_WEB3FORMS_ACCESS_KEY) is not configured in this environment yet. You can send your message directly via email below.',
        mailtoFallback: mailtoUrl,
      });
      return;
    }

    setSubmission({ status: 'submitting' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.name,
          email: data.email,
          subject: `[Portfolio] ${data.subject}`,
          message: data.message,
          from_name: 'Nanda Kishore Portfolio',
          botcheck: false,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setLastSubmitTime(Date.now());
        setSubmission({
          status: 'success',
          message: 'Thank you! Your message has been delivered successfully.',
        });
        reset();
      } else {
        setSubmission({
          status: 'error',
          message:
            result.message ||
            'Unable to deliver your message right now. Please use the direct email link below.',
          mailtoFallback: mailtoUrl,
        });
      }
    } catch {
      setSubmission({
        status: 'error',
        message:
          'Network error while sending your message. Please check your connection or email directly.',
        mailtoFallback: mailtoUrl,
      });
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title="Let's Connect &amp; Build Together"
          description="Open to internship opportunities, project collaborations, and technical discussions."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="atelier-card p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Prefer reaching out directly? Connect via email, GitHub, or LinkedIn.
              </p>

              <div className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group flex items-center justify-between gap-3 py-3.5 transition-colors"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-[var(--text-secondary)]">
                        Email
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                        {personalInfo.email}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)]" />
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-3.5 transition-colors"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <GithubIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-[var(--text-secondary)]">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                        github.com/nandapulluri11
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)]" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-3.5 transition-colors"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <LinkedinIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-[var(--text-secondary)]">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                        linkedin.com/in/nandapulluri11
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)]" />
                </a>

                <div className="flex items-center gap-3 py-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[var(--text-secondary)]">
                      Location
                    </p>
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="atelier-card p-6 sm:p-8"
            >
              {/* Hidden honeypot input for spam bots */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register('botcheck')}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={INPUT_CLASS}
                    {...register('name')}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={INPUT_CLASS}
                    {...register('email')}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Internship inquiry / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={INPUT_CLASS}
                  {...register('subject')}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${INPUT_CLASS} resize-y py-3`}
                  {...register('message')}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {submission.status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-600/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submission.message}</span>
                </div>
              )}

              {submission.status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 space-y-2.5 rounded-lg border border-rose-600/30 bg-rose-500/10 p-4 text-sm text-rose-800 dark:text-rose-300"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submission.message}</span>
                  </div>
                  {submission.mailtoFallback && (
                    <a
                      href={submission.mailtoFallback}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-600/30 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-rose-800 transition-colors hover:bg-rose-50 dark:text-rose-200 dark:hover:bg-white/10"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send via Email App Instead
                    </a>
                  )}
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submission.status === 'submitting'}
                  className="atelier-btn-primary w-full px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submission.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
