import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { CursorGlow } from './components/CursorGlow';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { navSections } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

const Skills = lazy(() =>
  import('./components/Skills').then((m) => ({ default: m.Skills }))
);
const Experience = lazy(() =>
  import('./components/Experience').then((m) => ({ default: m.Experience }))
);
const Projects = lazy(() =>
  import('./components/Projects').then((m) => ({ default: m.Projects }))
);
const Education = lazy(() =>
  import('./components/Education').then((m) => ({ default: m.Education }))
);
const Contact = lazy(() =>
  import('./components/Contact').then((m) => ({ default: m.Contact }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

const sectionIds = navSections.map((s) => s.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas-light text-slate-900 transition-colors duration-300 dark:bg-canvas-dark dark:text-slate-100">
        {/* Subtle noise grain overlay */}
        <div
          aria-hidden="true"
          className="bg-grain pointer-events-none fixed inset-0 z-20 opacity-[0.025] dark:opacity-[0.04]"
        />

        <CursorGlow />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content">
          <Hero theme={theme} />
          <About />
          <Suspense fallback={null}>
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Contact />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
