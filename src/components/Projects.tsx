import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  projectFilters,
  projects,
  type ProjectCategory,
} from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  const gridColsClass =
    filteredProjects.length === 1
      ? 'grid grid-cols-1 gap-6 max-w-xl'
      : filteredProjects.length === 2
        ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
        : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="projects"
      className="atelier-section overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Selected Work &amp; Active Builds"
          description="Hands-on applications spanning full-stack web development, computer vision, and upcoming AI &amp; marketplace platforms."
        />

        {/* Filter Bar: horizontal scroll-snap on mobile, wrapped on sm+ */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {projectFilters.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative shrink-0 snap-start rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'text-[var(--accent-contrast)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[var(--accent)]"
                    />
                  )}
                  {filter}
                </button>
              );
            })}
          </div>

          <p className="shrink-0 font-mono text-xs text-[var(--text-secondary)]">
            Showing {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Adaptive Projects Grid */}
        <motion.div layout className={gridColsClass}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
