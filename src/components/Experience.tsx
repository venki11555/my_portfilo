import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Where I have built & shipped"
          description="Progression from AI & full-stack internships to leading end-to-end delivery of production web platforms."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical animated timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ originY: 0 }}
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-indigo-500 via-cyan-400 to-transparent sm:left-3.5"
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="relative"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[1.35rem] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-canvas-light dark:ring-canvas-dark sm:-left-[2.05rem] ${
                    index === 0 ? 'bg-accent-gradient shadow-glow' : 'bg-indigo-500/70'
                  }`}
                />

                <SpotlightCard className="p-6 sm:p-8">
                  <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left Role Summary */}
                    <div className="lg:col-span-4">
                      <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-cyan-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.company}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/10 bg-slate-100/70 px-2.5 py-1 dark:border-white/10 dark:bg-white/5">
                          <Calendar className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400" />
                          {exp.period}
                        </span>
                        <span className="rounded-lg bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 dark:bg-white/10 dark:text-slate-300">
                          {exp.type}
                        </span>
                      </div>

                      {exp.location && (
                        <div className="mt-2.5 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                          <span>{exp.location}</span>
                        </div>
                      )}

                      {exp.stack && exp.stack.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {exp.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-900/10 bg-slate-900/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right Impact Highlights */}
                    <div className="border-t border-slate-900/10 pt-5 dark:border-white/10 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                      <ul className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[0.9375rem]">
                        {exp.highlights.map((item, i) => (
                          <li key={i} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gradient"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
