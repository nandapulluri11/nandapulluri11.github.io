import { motion } from 'framer-motion';
import { Compass, Target } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { Education } from './Education';
import { SectionHeading } from './SectionHeading';

export function About() {
  const [leadParagraph, ...bodyParagraphs] = personalInfo.aboutParagraphs;

  return (
    <section id="about" className="atelier-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About &amp; Education"
          title="Engineering Mindset &amp; Academic Path"
          description={personalInfo.tagline}
        />

        {/* Editorial Bio + Specification Sheet */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 max-w-prose space-y-5 lg:col-span-7"
          >
            {/* Visually distinctive lead paragraph */}
            <p className="border-l-2 border-[var(--accent)] pl-4 text-lg font-medium leading-relaxed text-[var(--text-primary)] sm:pl-5 sm:text-xl">
              {leadParagraph}
            </p>

            {bodyParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Right: Clean Architectural Specification Sheet (no boxed card clutter) */}
          <motion.aside
            aria-label="Developer profile specifications"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="min-w-0 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] lg:col-span-5"
          >
            <div className="py-5">
              <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                <Compass className="h-3.5 w-3.5" />
                <span>Technical Interests</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {personalInfo.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="py-5">
              <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                <Target className="h-3.5 w-3.5" />
                <span>Career Objective</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Become a skilled software developer and build scalable, user-friendly applications that create meaningful impact.
              </p>
            </div>
          </motion.aside>
        </div>

        {/* Structured Education Timeline Block */}
        <Education />
      </div>
    </section>
  );
}
