import { motion } from 'framer-motion';
import { Award, BadgeCheck, Cpu, Trophy } from 'lucide-react';
import { certifications, hackathons } from '../data/achievements';
import { Experience } from './Experience';
import { SectionHeading } from './SectionHeading';

export function Achievements() {
  return (
    <section id="achievements" className="atelier-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Achievements, Experience &amp; Certifications"
          title="Hackathons, Training &amp; Continuous Learning"
          description="Competitive problem-solving experiences, practical industry training, and technical certifications across cloud, programming, and databases."
        />

        {/* Hackathons & Technical Events (Featured Prominently) */}
        <div className="mb-12">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
            <Trophy className="h-4 w-4 text-[var(--accent)]" />
            <span>Hackathons &amp; Technical Events</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {hackathons.map((hack, index) => (
              <motion.article
                key={hack.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="atelier-card flex min-w-0 flex-col justify-between p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-subtle)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
                      <Cpu className="h-3.5 w-3.5 shrink-0" />
                      <span>Presented: {hack.projectPresented}</span>
                    </span>
                    <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {hack.outcome}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    {hack.event}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                    {hack.organizer ? `${hack.organizer} • ` : ''}
                    {hack.institution}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {hack.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Integrated Experience & Technical Training */}
        <Experience />

        {/* Certifications & Learning Platforms (Compact Editorial Grid Matrix) */}
        <div>
          <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
            <Award className="h-4 w-4 text-[var(--accent)]" />
            <span>Certifications &amp; Learning Platforms</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="atelier-card grid grid-cols-1 overflow-hidden sm:grid-cols-2 md:grid-cols-3"
          >
            {certifications.map((cert, index) => {
              const isLastRowDesktop = index >= certifications.length - 3;
              const isRightEdgeDesktop = (index + 1) % 3 === 0;
              const isRightEdgeTablet = (index + 1) % 2 === 0;
              const isLastRowTablet = index >= certifications.length - 2;

              return (
                <div
                  key={cert.id}
                  className={`flex min-w-0 items-center gap-3.5 border-[var(--border-hairline)] p-4 sm:p-5 ${
                    index < certifications.length - 1 ? 'border-b' : ''
                  } ${isLastRowTablet ? 'sm:border-b-0' : 'sm:border-b'} ${
                    isLastRowDesktop ? 'md:border-b-0' : 'md:border-b'
                  } ${!isRightEdgeTablet ? 'sm:border-r' : ''} ${
                    !isRightEdgeDesktop ? 'md:border-r' : 'md:border-r-0'
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--accent)]">
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                      {cert.provider}
                    </p>
                    {cert.detail && (
                      <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                        {cert.detail}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
