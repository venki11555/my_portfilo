import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { certifications, educationList } from '../data/education';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education & Certifications"
          title="Academic foundation & verified credentials"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education column */}
          <div className="space-y-4 lg:col-span-6">
            <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <GraduationCap className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
              <span>Education</span>
            </div>

            {educationList.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <SpotlightCard className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="rounded-lg border border-slate-900/10 bg-slate-100/70 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                      {edu.period}
                    </span>
                  </div>
                  {edu.score && (
                    <div className="mt-3 inline-flex items-center rounded-md bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                      {edu.score}
                    </div>
                  )}
                </SpotlightCard>
              </motion.article>
            ))}
          </div>

          {/* Certifications column */}
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Award className="h-4 w-4 text-cyan-500" />
              <span>NPTEL Certifications</span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-5">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        {cert.provider}
                      </span>
                      <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                        {cert.title}
                      </h3>
                    </div>

                    {cert.badge ? (
                      <span className="mt-3 inline-flex w-fit items-center rounded-full bg-accent-gradient px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                        {cert.badge}
                      </span>
                    ) : (
                      <span className="mt-3 inline-flex w-fit items-center rounded-full border border-slate-900/10 bg-slate-100/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                        Verified Certificate
                      </span>
                    )}
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
