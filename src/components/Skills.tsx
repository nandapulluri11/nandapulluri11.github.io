import { motion } from 'framer-motion';
import {
  Code2,
  Compass,
  Database,
  Layout,
  Server,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { skillCategories, type SkillCategory } from '../data/skills';
import { SectionHeading } from './SectionHeading';

const iconMap: Record<SkillCategory['iconName'], LucideIcon> = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Compass,
  Users,
};

function getCellBorders(index: number): string {
  // Desktop (lg: 6-col): Row 1 (0,1 = 3+3), Row 2 (2,3 = 3+3), Row 3 (4,5,6 = 2+2+2)
  // Tablet (md: 2-col): 0|1, 2|3, 4|5, 6 (full span)
  switch (index) {
    case 0:
      return 'lg:col-span-3 border-b border-[var(--border-hairline)] md:border-r';
    case 1:
      return 'lg:col-span-3 border-b border-[var(--border-hairline)]';
    case 2:
      return 'lg:col-span-3 border-b border-[var(--border-hairline)] md:border-r';
    case 3:
      return 'lg:col-span-3 border-b border-[var(--border-hairline)]';
    case 4:
      return 'lg:col-span-2 border-b lg:border-b-0 border-[var(--border-hairline)] md:border-r';
    case 5:
      return 'lg:col-span-2 border-b lg:border-b-0 border-[var(--border-hairline)] lg:border-r';
    case 6:
    default:
      return 'md:col-span-2 lg:col-span-2';
  }
}

export function Skills() {
  return (
    <section id="skills" className="atelier-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Tools, Languages &amp; Core Foundations"
          description="A practical toolkit spanning full-stack web development, databases, computer vision, and ongoing exploration in cloud and generative AI."
        />

        {/* Unified Architectural Matrix (eliminates repetitive floating cards and orphan rows) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="atelier-card grid grid-cols-1 overflow-hidden md:grid-cols-2 lg:grid-cols-6"
        >
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.iconName];
            const cellClasses = getCellBorders(index);

            return (
              <div
                key={category.id}
                className={`min-w-0 p-6 sm:p-7 ${cellClasses} ${
                  category.isExploring ? 'bg-[var(--accent-subtle)]' : ''
                }`}
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold tracking-tight text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  {category.isExploring && (
                    <span className="shrink-0 rounded-full border border-[var(--accent)]/30 bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent)]">
                      Exploring
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
