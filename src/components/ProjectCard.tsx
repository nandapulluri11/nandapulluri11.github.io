import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { GithubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

function ProjectMotif({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'nutriguide':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-5 -right-5 h-36 w-36 text-[var(--accent)] opacity-[0.12]"
          fill="none"
        >
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="60" cy="60" r="32" stroke="currentColor" strokeWidth="2" />
          <path d="M60 28 A32 32 0 0 1 92 60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'book-lms':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-4 -right-4 h-36 w-36 text-[var(--accent)] opacity-[0.12]"
          fill="none"
        >
          <rect x="22" y="24" width="22" height="72" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="50" y="34" width="22" height="62" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="78" y="18" width="22" height="78" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <line x1="16" y1="96" x2="108" y2="96" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'student-face-recognition':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-4 -right-4 h-36 w-36 text-[var(--accent)] opacity-[0.14]"
          fill="none"
        >
          <path d="M24 40V24H40M80 24H96V40M96 80V96H80M40 96H24V80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="60" cy="56" r="18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="53" cy="53" r="2" fill="currentColor" />
          <circle cx="67" cy="53" r="2" fill="currentColor" />
          <path d="M52 64C55 67 65 67 68 64" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'gesture-control-system':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-4 -right-4 h-36 w-36 text-[var(--accent)] opacity-[0.14]"
          fill="none"
        >
          <path d="M34 86L44 48M54 86L56 32M68 86L72 36M82 86L88 52M34 86H82" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="44" cy="48" r="3" fill="currentColor" />
          <circle cx="56" cy="32" r="3" fill="currentColor" />
          <circle cx="72" cy="36" r="3" fill="currentColor" />
          <circle cx="88" cy="52" r="3" fill="currentColor" />
          <circle cx="58" cy="86" r="4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'drivex':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-4 -right-4 h-36 w-36 text-[var(--accent)] opacity-[0.12]"
          fill="none"
        >
          <path d="M24 84C42 84 42 40 60 40C78 40 78 76 96 76" stroke="currentColor" strokeWidth="1.75" strokeDasharray="4 4" />
          <circle cx="24" cy="84" r="5" stroke="currentColor" strokeWidth="2" />
          <circle cx="60" cy="40" r="5" fill="currentColor" />
          <circle cx="96" cy="76" r="5" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'yonvix-ai':
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-4 -right-4 h-36 w-36 text-[var(--accent)] opacity-[0.12]"
          fill="none"
        >
          <circle cx="60" cy="60" r="14" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="28" cy="36" r="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="92" cy="36" r="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="90" r="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="90" cy="88" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M34 40L49 51M86 40L71 51M37 84L50 70M84 82L70 70" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
  }
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { prefersReducedMotion, isFinePointer } = useDeviceCapabilities();
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const enableTilt = isFinePointer && !prefersReducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 3.5,
      rotateY: x * 3.5,
    });
  };

  const handleMouseLeave = () => {
    if (enableTilt) {
      setTilt({ rotateX: 0, rotateY: 0 });
    }
  };

  const isCompleted = project.status === 'Completed';

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt
          ? {
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 0.18s ease-out',
            }
          : undefined
      }
      className="atelier-card group flex h-full min-w-0 flex-col overflow-hidden"
    >
      {/* Project Visual Header */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        {project.screenshotUrl ? (
          <img
            src={project.screenshotUrl}
            alt={`${project.title} project preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="bg-arch-grid relative flex h-full w-full flex-col justify-between p-5">
            <ProjectMotif projectId={project.id} />

            <div className="relative flex items-center justify-between gap-2 pr-28">
              <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]">
                <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span className="truncate">{project.accentLabel}</span>
              </span>
            </div>

            <div className="relative flex items-end justify-between gap-3">
              <p className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                {project.title}
              </p>
              <span className="shrink-0 font-mono text-xs font-medium text-[var(--text-secondary)]">
                #{String(index + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        )}

        {/* Status Pill */}
        <div className="absolute right-3 top-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs font-medium backdrop-blur-md ${
              isCompleted
                ? 'border-emerald-600/30 bg-emerald-50/90 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-950/75 dark:text-emerald-300'
                : 'border-amber-600/30 bg-amber-50/90 text-amber-800 dark:border-amber-400/30 dark:bg-amber-950/75 dark:text-amber-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isCompleted
                  ? 'bg-emerald-600 dark:bg-emerald-400'
                  : 'bg-amber-600 dark:bg-amber-400'
              }`}
            />
            {project.status}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        {/* Planned Capabilities for In Progress Projects */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {isCompleted ? 'Key Features' : 'Planned Capabilities'}
            </p>
            <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technology Stack (anchored consistently toward bottom) */}
        <div className="mt-auto pt-5">
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            {isCompleted ? 'Technologies' : 'Planned Stack / Architecture'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>View Repository</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-700 dark:text-amber-400">
              <Clock className="h-3.5 w-3.5" />
              <span>GitHub: Coming Soon</span>
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="atelier-btn-primary px-3 py-1.5 text-xs"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
