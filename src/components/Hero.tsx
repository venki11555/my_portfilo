import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { Theme } from '../hooks/useTheme';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

interface HeroProps {
  theme: Theme;
}

export function Hero({ theme }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitError, setPortraitError] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const getSocialIcon = (type: 'github' | 'linkedin' | 'email') => {
    switch (type) {
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'email':
        return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,black_25%,transparent_100%)]"
      />

      <Suspense fallback={null}>
        <HeroCanvas theme={theme} />
      </Suspense>

      <div className="h-2" />

      {/* Main Editorial Grid: Left Typographic Centerpiece + Right Portrait */}
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-block text-left"
          >
            <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
              I AM
            </div>

            <h1 className="font-display text-4xl font-bold uppercase tracking-[0.04em] text-slate-950 dark:text-white sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
              {profile.name}
            </h1>

            <div
              className="mt-3 flex min-h-[1.5rem] items-center justify-start sm:justify-end"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={profile.roles[roleIndex]}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-indigo-600 dark:text-cyan-400"
                >
                  {profile.roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Tagline & Minimal Sharp CTAs */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-7 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="border border-slate-950 bg-slate-950 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white dark:bg-white dark:text-[#08080A] dark:hover:bg-transparent dark:hover:text-white"
            >
              View Projects
            </a>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-900/20 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-800 transition hover:border-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/20 dark:text-slate-200 dark:hover:border-white dark:hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="border border-transparent px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:hover:text-white"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Minimal Stat Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-900/10 pt-6 dark:border-white/10"
          >
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Editorial Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        >
          <div className="glass-card group relative p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
              {!portraitError ? (
                <img
                  src="./hero-portrait.jpg"
                  alt="Kolakatla Venkatesh — Software Engineer"
                  onError={() => setPortraitError(true)}
                  className="h-full w-full object-cover object-top grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-5xl font-bold text-white">
                  {profile.initials}
                </div>
              )}

              {/* Subtle bottom gradient overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent"
              />

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/90">
                <span>{profile.shortLocation}</span>
                <span className="text-cyan-300">2+ Yrs Exp</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Corner Rails (Socials Left + Vertical Scroll Right) */}
      <div className="mx-auto flex w-full max-w-6xl items-end justify-between pt-8">
        <div className="flex flex-row gap-3 sm:flex-col">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.type === 'email' ? undefined : '_blank'}
              rel={social.type === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={social.label}
              title={social.isPlaceholder ? `${social.label} (Placeholder URL)` : social.label}
              className="text-slate-500 transition hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:hover:text-white"
            >
              {getSocialIcon(social.type)}
            </a>
          ))}
        </div>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 transition hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
        >
          <span className="[writing-mode:vertical-rl]">SCROLL</span>
          <span className="h-10 w-px bg-slate-400/50 transition-all group-hover:h-14 group-hover:bg-indigo-500 dark:bg-white/25 dark:group-hover:bg-cyan-400" />
        </a>
      </div>
    </section>
  );
}
