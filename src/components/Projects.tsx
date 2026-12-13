import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import {
  ProjectCategory,
  ProjectItem,
  projectCategories,
  projects,
} from '../data/projects';
import { GooglePlayIcon } from './Icons';
import { ProjectModal } from './ProjectModal';
import { ProjectThumbnail } from './ProjectThumbnail';
import { SectionHeading } from './SectionHeading';

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
      className="glass-card group flex flex-col justify-between transition duration-300 hover:border-slate-900/35 dark:hover:border-white/30"
    >
      <div>
        <div className="overflow-hidden border-b border-slate-900/10 dark:border-white/10">
          <ProjectThumbnail
            project={project}
            className="h-52 w-full transition duration-500 group-hover:scale-[1.02]"
          />
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-cyan-400">
              {project.subtitle}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {project.category}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight text-slate-950 dark:text-white">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="border border-slate-900/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-600 dark:border-white/10 dark:text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-900/10 pt-4 dark:border-white/10">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 border border-slate-950 bg-slate-950 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-transparent hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white dark:bg-white dark:text-[#08080A] dark:hover:bg-transparent dark:hover:text-white"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-slate-900/20 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-800 transition hover:border-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/20 dark:text-slate-200 dark:hover:border-white"
            >
              <span>Live</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-emerald-600/35 bg-emerald-500/10 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700 transition hover:bg-emerald-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-300"
            >
              <GooglePlayIcon className="h-3.5 w-3.5" />
              <span>Google Play</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredFeatured = useMemo(
    () =>
      projects.filter(
        (p) => p.featured && (selectedCategory === 'All' || p.category === selectedCategory)
      ),
    [selectedCategory]
  );

  const filteredAdditional = useMemo(
    () =>
      projects.filter(
        (p) => !p.featured && (selectedCategory === 'All' || p.category === selectedCategory)
      ),
    [selectedCategory]
  );

  return (
    <section
      id="projects"
      className="border-t border-slate-900/10 py-20 dark:border-white/[0.06] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Selected Work"
          title="My Portfolio"
          description="Production web platforms, Google Play mobile releases, interactive frontends, and ML pipelines."
          align="center"
        />

        {/* Minimal Sharp Filter Bar */}
        <div className="mb-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap justify-center gap-2 border border-slate-900/15 p-1.5 dark:border-white/15"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? 'bg-slate-950 text-white dark:bg-white dark:text-[#08080A]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Projects Triptych / Grid */}
        {filteredFeatured.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredFeatured.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        )}

        {/* Additional Projects Smaller Grid */}
        {filteredAdditional.length > 0 && (
          <div className={filteredFeatured.length > 0 ? 'mt-16' : ''}>
            <div className="mb-6 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              <Layers className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
              <span>Additional Builds</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredAdditional.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="glass-card group flex flex-col justify-between p-5 transition hover:border-slate-900/35 dark:hover:border-white/30"
                >
                  <div>
                    <ProjectThumbnail project={project} className="mb-4 h-28 w-full" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-cyan-400">
                      {project.category}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold uppercase text-slate-950 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-900/10 pt-3 dark:border-white/10">
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="border border-slate-900/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-white"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
