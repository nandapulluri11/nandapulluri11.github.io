import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Mail, MapPin } from 'lucide-react';
import profileImage from '../assets/DP.jpg';
import { personalInfo } from '../data/personal';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

function useTypingEffect(words: string[], disabled: boolean) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const pauseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (disabled || words.length === 0) return;

    const currentWord = words[wordIndex];
    const speed = isDeleting ? 40 : 75;

    const timeout = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentWord.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        pauseTimerRef.current = window.setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => {
      window.clearTimeout(timeout);
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
    };
  }, [words, wordIndex, charIndex, isDeleting, disabled]);

  if (disabled) return words[0] ?? '';
  return words[wordIndex].slice(0, charIndex);
}

export function Hero() {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const typedText = useTypingEffect(personalInfo.typingRoles, prefersReducedMotion);
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleResumeClick = () => {
    if (personalInfo.resumeUrl) {
      window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer');
    } else {
      setResumeNotice(true);
      window.setTimeout(() => setResumeNotice(false), 3500);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] py-12 sm:py-18 lg:py-22"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            <span>Open to internships &amp; collaborative projects</span>
            <span className="hidden text-[var(--border-strong)] sm:inline">•</span>
            <span className="hidden items-center gap-1 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
              {personalInfo.location}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {personalInfo.name}
          </h1>

          <p className="mt-3 text-base font-medium text-[var(--text-secondary)] sm:text-lg">
            {personalInfo.title}
          </p>

          {/* Animated Typing Line */}
          <div
            aria-live="polite"
            className="mt-4 flex min-h-7 items-center font-mono text-sm font-medium text-[var(--accent)] sm:text-base"
          >
            <span className="mr-2 text-[var(--text-secondary)]">&gt;</span>
            <span className="truncate">{typedText}</span>
            {!prefersReducedMotion && (
              <span className="ml-0.5 inline-block h-5 w-0.5 shrink-0 animate-pulse bg-[var(--accent)]" />
            )}
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
            {personalInfo.heroIntro}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className="atelier-btn-primary px-5 py-3 text-sm">
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a href="#contact" className="atelier-btn-secondary px-5 py-3 text-sm">
              Contact Me
            </a>

            <button
              type="button"
              onClick={handleResumeClick}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent)]/10 px-5 py-3 text-sm font-medium text-[var(--accent)] shadow-sm transition-all duration-200 hover:bg-[var(--accent)]/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <FileText className="h-4 w-4" />
              {personalInfo.resumeUrl ? 'Download Resume' : 'Resume (Coming Soon)'}
            </button>
          </div>

          {resumeNotice && (
            <p
              role="status"
              className="mt-3 font-mono text-xs text-amber-700 dark:text-amber-400"
            >
              Resume PDF will be linked here once uploaded.
            </p>
          )}

          {/* Social Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="atelier-btn-secondary px-3.5 py-2 text-xs font-medium"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="atelier-btn-secondary px-3.5 py-2 text-xs font-medium"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email to Nanda Kishore"
              className="atelier-btn-secondary px-3.5 py-2 text-xs font-medium"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </motion.div>

        {/* Right NK Studio Monogram Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="w-full max-w-[330px]">
            <div className="atelier-card overflow-hidden p-2">
              <img
                src={profileImage}
                alt="NK • AIML '29 studio monogram"
                width={400}
                height={420}
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>

            <div className="atelier-card mt-3 flex items-center justify-between gap-3 px-4 py-3 text-xs">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  {personalInfo.education.currentYear} • {personalInfo.education.duration}
                </p>
                <p className="mt-0.5 truncate font-semibold text-[var(--text-primary)]">
                  Malla Reddy University
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  CGPA
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-[var(--accent)]">
                  {personalInfo.education.cgpa}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
