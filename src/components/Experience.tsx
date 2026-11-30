import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { experiences } from '../data/achievements';

export function Experience() {
  return (
    <div id="experience" className="mb-12">
      <div className="mb-6 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
        <Briefcase className="h-4 w-4 text-[var(--accent)]" />
        <span>Experience &amp; Technical Training</span>
      </div>

      {/* Editorial Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8">
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-1.5 top-3 w-px bg-[var(--border-hairline)]"
        />

        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="relative py-6 transition-colors"
            >
              {/* Timeline node marker */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-7 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-canvas)] sm:-left-8"
              />

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0 space-y-1.5">
                  {/* 1. Role or Position */}
                  <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {exp.title}
                  </h3>

                  {/* 2. Organization & Location */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[var(--text-secondary)]">
                    <span>{exp.organization}</span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>{exp.location}</span>
                      </span>
                    )}
                  </div>

                  {/* 3. Summary */}
                  <p className="max-w-prose pt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>
                </div>

                {/* Engagement Type Label */}
                <span className="shrink-0 self-start rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
                  {exp.type}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
