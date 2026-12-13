import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, Globe2 } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function About() {
  return (
    <section
      id="about"
      className="border-t border-slate-900/5 py-20 dark:border-white/[0.06] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <SectionHeading
                index="01"
                eyebrow="About"
                title="Engineering reliable products from idea to production"
                description="Full-stack ownership across React interfaces, REST APIs, PostgreSQL schemas, and VPS deployment."
              />

              <div className="grid grid-cols-2 gap-3">
                <SpotlightCard className="p-4">
                  <div className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    2+ Years
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Hands-on Delivery
                  </div>
                </SpotlightCard>
                <SpotlightCard className="p-4">
                  <div className="flex items-center gap-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                    <Globe2 className="h-4 w-4 text-cyan-500" />
                    <span>Bengaluru</span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Karnataka, India
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>

          {/* Right Bento Content */}
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
            >
              <SpotlightCard className="p-6 sm:p-8">
                <div className="mb-4 font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                  Engineering Background
                </div>
                <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[1.0625rem]">
                  {profile.about.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <SpotlightCard className="p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-gradient text-white shadow-glow">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      Core Strengths
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      End-to-end ownership across layers
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {profile.about.coreStrengths.map((strength) => (
                    <div
                      key={strength}
                      className="flex items-center gap-2 rounded-xl border border-slate-900/10 bg-slate-100/70 px-3.5 py-2.5 text-xs font-medium text-slate-800 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                      <span>{strength}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
