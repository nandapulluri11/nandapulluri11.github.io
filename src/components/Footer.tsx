import { ArrowUp, Mail } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { navItems } from '../data/navigation';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--text-primary)] font-mono text-xs font-semibold text-[var(--bg-canvas)] dark:bg-[var(--bg-canvas)] dark:text-[var(--accent)]">
                {personalInfo.initials}
              </span>
              <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                {personalInfo.name}
              </p>
            </div>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {personalInfo.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="atelier-link text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text-secondary)]">
            &copy; {CURRENT_YEAR} {personalInfo.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="atelier-btn-secondary h-9 w-9 p-0"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="atelier-btn-secondary h-9 w-9 p-0"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="atelier-btn-secondary h-9 w-9 p-0"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="atelier-btn-secondary h-9 px-3 text-xs"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
