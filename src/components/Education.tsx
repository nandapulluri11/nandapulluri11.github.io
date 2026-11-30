import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { personalInfo } from '../data/personal';

export function Education() {
  const { education } = personalInfo;

  return (
    <motion.div
      id="education"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className="mt-14 border-t border-[var(--border-hairline)] pt-10"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
          <GraduationCap className="h-4 w-4" />
          <span>Academic Timeline</span>
        </div>
        <span className="font-mono text-xs text-[var(--text-secondary)]">
          {education.duration} • {education.currentYear}
        </span>
      </div>

      {/* Structured Timeline / Specification Row */}
      <div className="relative pl-6 sm:pl-8">
        {/* Vertical timeline rule */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-1.5 top-2 w-px bg-[var(--border-hairline)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-0 top-2 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-canvas)]"
        />

        <div className="atelier-card p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-3">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-[var(--text-secondary)]">
                  {education.institution}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{education.branch}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{education.duration}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{education.location}</span>
                </span>
              </div>
            </div>

            {/* Single Authoritative CGPA Metric */}
            <div className="flex shrink-0 items-center gap-4 self-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 lg:self-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                  CGPA
                </p>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {education.cgpa}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    / 10.0
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
