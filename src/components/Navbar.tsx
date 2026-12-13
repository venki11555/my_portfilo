import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navSections, profile } from '../data/profile';
import { Theme } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-accent-gradient"
      />

      <header className="sticky top-0 z-40 w-full border-b border-slate-900/10 bg-[#F8FAFC]/85 backdrop-blur-md transition-colors dark:border-white/[0.06] dark:bg-[#08080A]/85">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Bold Minimalist Monogram */}
          <a
            href="#hero"
            className="font-display text-xl font-bold tracking-tight text-slate-950 transition hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-white"
            aria-label={`${profile.name} — Back to top`}
          >
            {profile.initials}
            <span className="text-indigo-500 dark:text-cyan-400">.</span>
          </a>

          {/* Uppercase Spaced Nav Links */}
          <div className="flex items-center gap-6">
            <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
              {navSections
                .filter((item) => item.id !== 'hero')
                .map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`font-mono text-[11px] font-medium uppercase tracking-[0.2em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        isActive
                          ? 'text-slate-950 dark:text-white'
                          : 'text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="flex h-8 w-8 items-center justify-center border border-slate-900/15 text-slate-700 transition hover:border-slate-900 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/15 dark:text-slate-300 dark:hover:border-white dark:hover:text-white"
              >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="flex h-8 w-8 items-center justify-center border border-slate-900/15 text-slate-700 transition hover:border-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/15 dark:text-slate-300 md:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              aria-label="Mobile navigation"
              className="overflow-hidden border-t border-slate-900/10 bg-[#F8FAFC] dark:border-white/10 dark:bg-[#08080A] md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {navSections.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3 py-2.5 font-mono text-xs uppercase tracking-[0.2em] transition ${
                        isActive
                          ? 'bg-slate-900/5 font-semibold text-slate-950 dark:bg-white/10 dark:text-white'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
