import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SkillCategory, skillCategories } from '../data/skills';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const iconMap: Record<SkillCategory['iconName'], typeof Layout> = {
  Layout,
  Server,
  Database,
  Code2,
  Wrench,
  BrainCircuit,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Full-stack toolkit & production stack"
          description="Grouped by layer — from responsive client interfaces to REST APIs, relational data models, and VPS deployment."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.iconName];
            const num = String(index + 1).padStart(2, '0');

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard className="group h-full p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 ring-1 ring-indigo-500/20 transition group-hover:bg-accent-gradient group-hover:text-white dark:bg-indigo-500/15 dark:text-cyan-300 dark:ring-cyan-400/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                    </div>

                    <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                      {num}
                    </span>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-900/10 bg-slate-100/80 px-2.5 py-1 text-xs font-medium text-slate-700 transition group-hover:border-indigo-500/25 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
