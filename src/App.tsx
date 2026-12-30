import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  Box,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Quote,
  Star,
  X,
} from 'lucide-react';
import { profile } from './data/profile';
import { stackLayers, type StackLayerId } from './data/layers';
import { experienceRoles } from './data/experience';
import { compactProjects, featuredProjects, projects, type ProjectEntry } from './data/projects';
import { StackFallback } from './components/StackFallback';
import { TiltCard3D } from './components/TiltCard3D';

gsap.registerPlugin(ScrollTrigger);

const HeroScene3D = lazy(() => import('./components/HeroScene3D'));
const StackScene3D = lazy(() => import('./components/StackScene3D'));

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const SERVICES = [
  {
    id: 'frontend',
    title: 'Web & Mobile Apps',
    featured: false,
    description: 'Responsive React.js, TypeScript, Tailwind CSS, PWA and mobile-first interfaces.',
    tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'React Native'],
  },
  {
    id: 'fullstack',
    title: 'Full Stack & APIs',
    featured: true,
    description: 'Node.js, Express, Django REST, PostgreSQL schemas, JWT auth & RBAC.',
    tags: ['Node.js', 'Express.js', 'Django REST', 'PostgreSQL'],
  },
  {
    id: 'ops',
    title: 'Deployment & Ops',
    featured: false,
    description: 'VPS deployment, Nginx configuration, PM2 process management & Certbot SSL.',
    tags: ['VPS', 'Nginx', 'PM2', 'SSL / Certbot'],
  },
];

export default function App() {
  const scrollProgressRef = useRef(0.35);
  const archSectionRef = useRef<HTMLElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [activeLayer, setActiveLayer] = useState<StackLayerId>('interface');
  const [forceExploded, setForceExploded] = useState<boolean | null>(null);
  const [phase, setPhase] = useState<'request' | 'response'>('request');
  const [workFilter, setWorkFilter] = useState<'all' | StackLayerId>('all');

  const [hasWebGL, setHasWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showWelcome, setShowWelcome] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [welcomeLeaving, setWelcomeLeaving] = useState(false);

  useEffect(() => {
    setHasWebGL(detectWebGL());
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mqMotion.matches);
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mqMotion.addEventListener('change', onMotion);
    return () => mqMotion.removeEventListener('change', onMotion);
  }, []);

  useEffect(() => {
    if (!showWelcome) return;
    const leaveTimer = window.setTimeout(() => setWelcomeLeaving(true), 1700);
    const hideTimer = window.setTimeout(() => setShowWelcome(false), 2400);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, [showWelcome]);

  useEffect(() => {
    if (!archSectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: archSectionRef.current,
        start: 'top 85%',
        end: 'bottom 15%',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          setPhase(self.progress >= 0.72 ? 'response' : 'request');
        },
      });
    }, archSectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const dismissWelcome = () => {
    setWelcomeLeaving(true);
    window.setTimeout(() => setShowWelcome(false), 450);
  };

  const currentLayer = stackLayers.find((l) => l.id === activeLayer) ?? stackLayers[0];
  const currentLayerProjects = projects.filter((p) => currentLayer.projectIds.includes(p.id));
  const filteredCompact =
    workFilter === 'all'
      ? compactProjects
      : compactProjects.filter((p) => p.layers.includes(workFilter));

  const portraitUrl = `${import.meta.env.BASE_URL}hero-portrait.jpg`;

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#FD6F3B] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Cinematic 3D Opening Welcome Animation */}
      {showWelcome && (
        <div
          aria-hidden="true"
          style={{ perspective: '1200px' }}
          onClick={dismissWelcome}
          className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#111111] text-white transition-all duration-700 ease-in-out ${
            welcomeLeaving
              ? 'pointer-events-none scale-110 opacity-0'
              : 'scale-100 opacity-100'
          }`}
        >
          {/* Ambient spotlight */}
          <div
            className="pointer-events-none absolute h-[440px] w-[440px] rounded-full opacity-35 blur-[120px]"
            style={{ background: 'radial-gradient(circle, #FD6F3B 0%, transparent 70%)' }}
          />

          <div
            className="cinema-3d-enter relative flex flex-col items-center px-6 text-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* 3D Rotating Cube + Dual Orbital Rings + V Emblem */}
            <div
              className="relative flex h-32 w-32 items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="cinema-orbit-ring absolute inset-0 rounded-full border-2 border-[#FD6F3B]/75" />
              <div
                className="cinema-orbit-ring absolute inset-3 rounded-full border border-white/25"
                style={{ animationDirection: 'reverse', animationDuration: '4s' }}
              />
              <div
                className="cinema-cube absolute h-20 w-20 rounded-xl border border-[#FD6F3B]/45"
                style={{ transformStyle: 'preserve-3d' }}
              />
              <span className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FD6F3B] font-display text-2xl font-extrabold text-white shadow-[0_0_50px_rgba(253,111,59,0.65)]">
                V
              </span>
            </div>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.42em] text-[#FD6F3B]">
              Interactive 3D Portfolio
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Venkatesh <span className="text-[#FD6F3B]">Kolakatla</span>
            </h2>
            <p className="mt-3 text-xs tracking-wide text-white/70 sm:text-sm">
              Full Stack Developer · IT Support &amp; Technical Operations
            </p>

            {/* Cinematic sweep bar */}
            <div className="relative mt-8 h-[2px] w-56 overflow-hidden rounded-full bg-white/15">
              <div className="cinema-bar-sweep h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FD6F3B] to-transparent" />
            </div>

            <span className="mt-5 text-[10px] uppercase tracking-[0.25em] text-white/40">
              Click anywhere to enter
            </span>
          </div>
        </div>
      )}

      {/* Floating Dark Pill Navbar */}
      <header className="sticky top-0 z-40 px-4 pt-4">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full bg-[#191919]/95 px-4 text-white shadow-lg backdrop-blur-md sm:px-6">
          <nav aria-label="Primary left" className="hidden items-center gap-5 text-xs font-medium text-white/80 md:flex">
            <a href="#top" className="rounded-full bg-[#FD6F3B] px-4 py-1.5 font-semibold text-white">
              Home
            </a>
            <a href="#services" className="transition-colors hover:text-white">Services</a>
            <a href="#architecture" className="transition-colors hover:text-white">3D Stack</a>
          </nav>

          <a href="#top" className="flex items-center gap-2 font-display text-sm font-bold tracking-tight">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FD6F3B] text-xs font-extrabold text-white">
              V
            </span>
            <span>Venkatesh</span>
          </a>

          <nav aria-label="Primary right" className="hidden items-center gap-5 text-xs font-medium text-white/80 md:flex">
            <a href="#experience" className="transition-colors hover:text-white">Experience</a>
            <a href="#projects" className="transition-colors hover:text-white">Projects</a>
            <a href="#contact" className="transition-colors hover:text-white">Contact</a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white md:hidden"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile"
            className="mx-auto mt-2 flex max-w-6xl flex-col rounded-2xl bg-[#191919] px-5 py-3 text-sm font-medium text-white shadow-xl md:hidden"
          >
            <a href="#top" onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-2.5 text-[#FD6F3B]">Home</a>
            <a href="#services" onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-2.5">Services</a>
            <a href="#architecture" onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-2.5">3D Stack</a>
            <a href="#experience" onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-2.5">Experience</a>
            <a href="#projects" onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-2.5">Projects</a>
            <a href="#skills" onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-2.5">Skills &amp; Certs</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="py-2.5 text-[#FD6F3B]">Contact</a>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* HERO: Centered Greeting, Ambient 3D Spatial Geometry, Orange Arch Portrait & Dual Pill CTA */}
        <section id="top" className="stage-grid-light relative mx-auto max-w-6xl overflow-hidden px-5 pt-10 sm:px-8 sm:pt-14">
          {/* Lazy-loaded 3D Ambient Spatial Primitives (Desktop) */}
          {hasWebGL && !reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 hidden opacity-90 md:block"
            >
              <Suspense fallback={null}>
                <HeroScene3D reducedMotion={reducedMotion} />
              </Suspense>
            </div>
          )}

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1A1A1A]/20 bg-white/90 px-4 py-1 text-xs font-semibold text-[#1A1A1A] shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#FD6F3B]" />
              Hello!
            </span>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1A1A1A] sm:text-6xl">
              I&apos;m <span className="text-[#FD6F3B]">Venkatesh</span>,
              <br />
              Full Stack Developer
            </h1>
          </div>

          <div className="relative z-10 mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-4">
            {/* Left highlight note */}
            <div className="order-2 rounded-2xl bg-white/80 p-3 backdrop-blur-sm md:order-1 md:col-span-3 md:bg-transparent md:p-0">
              <Quote size={20} className="mb-2 text-[#1A1A1A]" />
              <p className="text-xs leading-relaxed text-[#4A4A4A]">
                Building fast, scalable web and mobile platforms with React.js, Node.js, Django
                REST, and PostgreSQL — from architecture to VPS deployment.
              </p>
              <div className="mt-5 flex items-baseline gap-6 md:block">
                <div>
                  <p className="font-display text-2xl font-extrabold text-[#1A1A1A]">5+</p>
                  <p className="text-xs font-medium text-[#5A5A5A]">Business Apps Delivered</p>
                </div>
              </div>
            </div>

            {/* Center Portrait with Orange Half-Circle Arch */}
            <div className="relative order-1 flex flex-col items-center justify-end md:order-2 md:col-span-6">
              <div className="relative flex w-full max-w-[360px] justify-center pt-6">
                {/* Soft 3D depth ring + Orange half-circle backdrop */}
                <div
                  className="absolute bottom-0 left-1/2 h-[220px] w-[300px] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-[#FD6F3B] to-[#E55320] shadow-[0_24px_50px_-12px_rgba(253,111,59,0.45)] sm:h-[250px] sm:w-[340px]"
                  aria-hidden="true"
                />
                {/* Portrait */}
                <img
                  src={portraitUrl}
                  alt="Venkatesh Kolakatla"
                  className="relative z-10 h-[270px] w-[240px] rounded-t-full object-cover object-top shadow-xl sm:h-[310px] sm:w-[270px]"
                />
                {/* Overlapping Dual Pill CTA */}
                <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/50 bg-white/95 p-1.5 shadow-xl backdrop-blur-md">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FD6F3B] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.03]"
                  >
                    Portfolio
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold text-[#1A1A1A] transition-colors hover:bg-[#F3F3F3]"
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </div>

            {/* Right Experience note */}
            <div className="order-3 flex flex-col rounded-2xl bg-white/80 p-3 backdrop-blur-sm md:col-span-3 md:items-end md:bg-transparent md:p-0 md:text-right">
              <div className="mb-1.5 flex items-center gap-0.5 text-[#FD6F3B]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="#FD6F3B" />
                ))}
              </div>
              <p className="font-display text-2xl font-extrabold text-[#1A1A1A]">~2 Years</p>
              <p className="text-xs font-medium text-[#5A5A5A]">Full Stack &amp; Ops</p>
              <div className="mt-4 h-[1.5px] w-20 bg-[#1A1A1A]/20" />
              <div className="mt-4 flex flex-wrap gap-2 md:justify-end">
                <a
                  href="#architecture"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#191919] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#FD6F3B]"
                >
                  <Box size={13} />
                  Explore 3D Stack
                </a>
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1A1A]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#FD6F3B] hover:text-[#FD6F3B]"
                >
                  <Download size={13} />
                  CV
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DARK ROUNDED "MY SERVICES" SECTION WITH 3D TILT CARDS */}
        <section id="services" className="scroll-mt-20 px-3 sm:px-5">
          <div className="mx-auto max-w-6xl rounded-[32px] bg-[#1E1E1E] px-6 py-14 text-white shadow-2xl sm:px-10 sm:py-16">
            <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                My <span className="text-[#FD6F3B]">Services</span>
              </h2>
              <p className="max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
                End-to-end engineering across frontend interfaces, backend REST APIs, database
                modelling, and production server operations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {SERVICES.map((svc) => (
                <TiltCard3D
                  key={svc.id}
                  glowColor={svc.featured ? 'rgba(255, 255, 255, 0.22)' : 'rgba(253, 111, 59, 0.22)'}
                  className={`rounded-[24px] p-6 ${
                    svc.featured
                      ? 'bg-[#FD6F3B] text-white shadow-[0_20px_45px_-12px_rgba(253,111,59,0.5)]'
                      : 'border border-white/10 bg-[#2A2A2A] text-white'
                  }`}
                >
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold">{svc.title}</h3>
                      <div className="my-4 h-px w-full bg-white/20" />
                      <p className="text-sm leading-relaxed text-white/90">{svc.description}</p>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {svc.tags.map((t) => (
                          <span
                            key={t}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              svc.featured ? 'bg-white/20 text-white' : 'bg-white/10 text-white/85'
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <a
                        href="#projects"
                        aria-label={`View ${svc.title} projects`}
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                          svc.featured
                            ? 'bg-[#1E1E1E] text-white hover:bg-black'
                            : 'bg-[#3A3A3A] text-white hover:bg-[#FD6F3B]'
                        }`}
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </article>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE 3D FULL-STACK ARCHITECTURE SECTION */}
        <section
          id="architecture"
          ref={archSectionRef}
          className="scroll-mt-20 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#FD6F3B]">
                  Interactive 3D System View
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
                  One Request, <span className="text-[#FD6F3B]">Through the Stack</span>
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setForceExploded((prev) => (prev === null ? false : !prev))}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1A1A]/15 bg-[#F7F7F8] px-4 py-2 text-xs font-bold text-[#1A1A1A] transition-colors hover:border-[#FD6F3B] hover:text-[#FD6F3B]"
                >
                  <Layers size={14} />
                  {forceExploded === false ? 'Explode Layers' : 'Toggle Explode'}
                </button>
                {forceExploded !== null && (
                  <button
                    type="button"
                    onClick={() => setForceExploded(null)}
                    className="rounded-full bg-[#191919] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#FD6F3B]"
                  >
                    Sync to Scroll
                  </button>
                )}
              </div>
            </div>

            {/* 4 Layer Selector Pills */}
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4" role="tablist" aria-label="3D Stack Layers">
              {stackLayers.map((layer) => {
                const selected = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveLayer(layer.id)}
                    className={`rounded-2xl border px-4 py-3 text-left transition-all ${
                      selected
                        ? 'border-[#FD6F3B] bg-[#191919] text-white shadow-lg'
                        : 'border-[#1A1A1A]/10 bg-[#F7F7F8] text-[#1A1A1A] hover:border-[#FD6F3B]'
                    }`}
                  >
                    <span className="block font-display text-[11px] font-extrabold text-[#FD6F3B]">
                      {layer.index} · {layer.eyebrow}
                    </span>
                    <span className="mt-0.5 block font-display text-base font-bold">
                      {layer.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* 3D WebGL Canvas Stage */}
              <div className="stage-grid-dark relative min-h-[400px] overflow-hidden rounded-[28px] bg-[#191919] shadow-xl sm:min-h-[480px] lg:col-span-7">
                {hasWebGL && !reducedMotion ? (
                  <Suspense
                    fallback={
                      <StackFallback
                        activeLayer={activeLayer}
                        onSelectLayer={(id) => setActiveLayer(id)}
                        phase={phase}
                      />
                    }
                  >
                    <StackScene3D
                      scrollProgressRef={scrollProgressRef}
                      activeLayer={activeLayer}
                      onSelectLayer={(id) => setActiveLayer(id)}
                      reducedMotion={reducedMotion}
                      forceExploded={forceExploded}
                    />
                  </Suspense>
                ) : (
                  <StackFallback
                    activeLayer={activeLayer}
                    onSelectLayer={(id) => setActiveLayer(id)}
                    phase={phase}
                  />
                )}

                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-full border border-white/10 bg-black/55 px-4 py-2 text-[11px] font-medium text-white/85 backdrop-blur-md">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        phase === 'response' ? 'bg-white' : 'bg-[#FD6F3B]'
                      }`}
                    />
                    {phase === 'response'
                      ? 'Response ascending back to Interface'
                      : 'Request descending through stack'}
                  </span>
                  <span className="hidden text-white/60 sm:inline">
                    Drag to orbit 3D · Click slab to inspect
                  </span>
                </div>
              </div>

              {/* Layer Details Inspector */}
              <div className="flex flex-col justify-between rounded-[28px] border border-[#1A1A1A]/10 bg-[#F7F7F8] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FD6F3B] px-3 py-1 font-display text-[11px] font-extrabold uppercase tracking-wider text-white">
                    Layer {currentLayer.index} · {currentLayer.eyebrow}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-extrabold text-[#1A1A1A]">
                    {currentLayer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A]">
                    {currentLayer.description}
                  </p>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#FD6F3B]">
                    Stack Technologies
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {currentLayer.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-[#1A1A1A]/10 bg-white px-3 py-1 text-xs font-semibold text-[#1A1A1A] shadow-sm"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#1A1A1A]/10 pt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5A5A5A]">
                    Projects built with {currentLayer.title} ({currentLayerProjects.length})
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {currentLayerProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProject(p)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#191919] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#FD6F3B]"
                      >
                        {p.title}
                        <ArrowUpRight size={12} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORK EXPERIENCE: Centered Dashed Timeline */}
        <section id="experience" className="scroll-mt-20 border-t border-[#1A1A1A]/5 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <h2 className="text-center font-display text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
              My <span className="text-[#FD6F3B]">Work Experience</span>
            </h2>

            <div className="relative mt-12 space-y-10">
              <div
                className="absolute bottom-2 left-4 top-2 hidden border-l-2 border-dashed border-[#1A1A1A]/25 md:left-1/2 md:block md:-translate-x-1/2"
                aria-hidden="true"
              />

              {experienceRoles.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="relative grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start"
                >
                  <div className="md:col-span-5 md:pr-8 md:text-right">
                    <h3 className="font-display text-lg font-bold text-[#1A1A1A]">{exp.company}</h3>
                    <p className="text-xs font-medium text-[#5A5A5A]">
                      {exp.period}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </p>
                  </div>

                  <div className="hidden justify-center pt-1 md:col-span-2 md:flex">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-dashed ${
                        idx % 2 === 0 ? 'border-[#FD6F3B]' : 'border-[#1A1A1A]'
                      } bg-white`}
                    >
                      <span
                        className={`h-3 w-3 rounded-full ${
                          idx % 2 === 0 ? 'bg-[#FD6F3B]' : 'bg-[#1A1A1A]'
                        }`}
                      />
                    </span>
                  </div>

                  <div className="md:col-span-5 md:pl-2">
                    <h4 className="font-display text-lg font-bold text-[#1A1A1A]">{exp.role}</h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD6F3B]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS: Screenshot-free 3D Tilt Cards + Filterable Archive */}
        <section id="projects" className="scroll-mt-20 bg-[#F7F7F8] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#FD6F3B]">
                  Portfolio
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
                  Featured Projects
                </h2>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by layer">
                {(['all', 'interface', 'api', 'data', 'deploy'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setWorkFilter(f)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      workFilter === f
                        ? 'bg-[#FD6F3B] text-white'
                        : 'border border-[#1A1A1A]/15 bg-white text-[#1A1A1A] hover:border-[#FD6F3B]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredProjects.map((project, idx) => (
                <TiltCard3D
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  glowColor={idx === 0 ? 'rgba(253, 111, 59, 0.25)' : 'rgba(253, 111, 59, 0.14)'}
                  className={`group cursor-pointer rounded-[28px] p-7 ${
                    idx === 0
                      ? 'bg-[#191919] text-white shadow-xl'
                      : 'border border-[#1A1A1A]/10 bg-white text-[#1A1A1A] shadow-sm hover:border-[#FD6F3B]'
                  }`}
                >
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-display text-xs font-extrabold ${
                            idx === 0
                              ? 'bg-[#FD6F3B] text-white'
                              : 'bg-[#FD6F3B]/10 text-[#FD6F3B]'
                          }`}
                        >
                          {project.index}
                        </span>
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                            idx === 0
                              ? 'bg-white/10 text-white group-hover:bg-[#FD6F3B]'
                              : 'bg-[#F3F3F5] text-[#1A1A1A] group-hover:bg-[#FD6F3B] group-hover:text-white'
                          }`}
                        >
                          <ArrowUpRight size={16} />
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight">
                        {project.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          idx === 0 ? 'text-white/65' : 'text-[#666]'
                        }`}
                      >
                        {project.subtitle}
                      </p>
                      <p
                        className={`mt-4 text-sm leading-relaxed ${
                          idx === 0 ? 'text-white/80' : 'text-[#4A4A4A]'
                        }`}
                      >
                        {project.problem}
                      </p>
                      <ul
                        className={`mt-3 space-y-1.5 text-xs leading-relaxed ${
                          idx === 0 ? 'text-white/75' : 'text-[#555]'
                        }`}
                      >
                        {project.built.map((b, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD6F3B]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              idx === 0
                                ? 'bg-white/10 text-white/90'
                                : 'bg-[#F3F3F5] text-[#1A1A1A]'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {(project.liveUrl || project.playStoreUrl) && (
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-current/10 pt-4">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-full bg-[#FD6F3B] px-3 py-1 text-[11px] font-bold text-white"
                            >
                              Live <ArrowUpRight size={12} />
                            </a>
                          )}
                          {project.playStoreUrl && (
                            <a
                              href={project.playStoreUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
                                idx === 0
                                  ? 'bg-white text-[#191919]'
                                  : 'bg-[#191919] text-white'
                              }`}
                            >
                              Play Store <ArrowUpRight size={12} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </TiltCard3D>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCompact.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex flex-col justify-between rounded-2xl border border-[#1A1A1A]/10 bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#FD6F3B] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#FD6F3B]">{project.index}</span>
                      <ArrowUpRight size={15} className="text-[#5A5A5A]" />
                    </div>
                    <h4 className="mt-2 font-display text-lg font-bold text-[#1A1A1A]">
                      {project.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#5A5A5A]">{project.subtitle}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((s) => (
                        <span key={s} className="rounded-full bg-[#F3F3F5] px-2.5 py-0.5 text-[11px] text-[#333]">
                          {s}
                        </span>
                      ))}
                    </div>
                    {project.liveUrl && (
                      <span className="rounded-full bg-[#FD6F3B]/10 px-2 py-0.5 text-[10px] font-bold text-[#FD6F3B]">
                        Live
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* IT SUPPORT & TECHNICAL OPERATIONS */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#FD6F3B]">
                  Operations &amp; Reliability
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
                  IT Support &amp; Technical Operations
                </h2>
              </div>
              <p className="max-w-md text-xs text-[#5A5A5A] sm:text-sm">
                Hands-on production ownership covering client handover, troubleshooting, VPS
                operations, and SSL maintenance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {profile.itSupport.map((item, idx) => (
                <TiltCard3D
                  key={item.title}
                  className="rounded-2xl border border-[#1A1A1A]/10 bg-[#F7F7F8] p-5 hover:border-[#FD6F3B]"
                >
                  <div>
                    <span className="font-display text-xs font-extrabold text-[#FD6F3B]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#1A1A1A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A4A4A]">
                      {item.description}
                    </p>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS, EDUCATION & CERTIFICATES */}
        <section id="skills" className="scroll-mt-20 bg-[#F7F7F8] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-center font-display text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
              Skills, <span className="text-[#FD6F3B]">Education</span> &amp; Certificates
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {profile.skillGroups.map((group) => (
                <div key={group.label} className="rounded-2xl border border-[#1A1A1A]/10 bg-white p-5 shadow-sm">
                  <h3 className="font-display text-sm font-bold text-[#FD6F3B]">{group.label}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#1A1A1A]/10 bg-[#F3F3F5] px-2.5 py-1 text-xs font-medium text-[#1A1A1A]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#1A1A1A]/10 bg-[#1E1E1E] p-6 text-white shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FD6F3B]">
                  Education
                </p>
                <div className="mt-4 space-y-4">
                  {profile.education.map((edu) => (
                    <div key={edu.degree} className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                      <h3 className="font-display text-lg font-bold">{edu.degree}</h3>
                      <p className="text-sm text-white/75">{edu.institution}</p>
                      <p className="mt-1 text-xs font-semibold text-[#FD6F3B]">
                        {edu.period} · {edu.score}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#1A1A1A]/10 bg-[#FD6F3B] p-6 text-white shadow-sm">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
                  <Award size={14} /> Certificates
                </p>
                <ul className="mt-4 space-y-2.5">
                  {profile.certificates.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex items-center justify-between border-b border-white/20 pb-2 text-sm last:border-b-0 last:pb-0"
                    >
                      <span className="font-semibold">{cert.title}</span>
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold">
                        {cert.meta}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-20 px-3 py-10 sm:px-5">
          <div className="mx-auto max-w-6xl rounded-[32px] bg-[#191919] px-6 py-14 text-center text-white shadow-2xl sm:px-10">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Have an idea? <span className="text-[#FD6F3B]">Let&apos;s talk.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/70">
              {profile.location} · Open to Full Stack Developer &amp; Technical Operations roles.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FD6F3B] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#e85e2b]"
              >
                <Mail size={15} /> {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#FD6F3B]"
              >
                <Phone size={15} /> {profile.phone}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#FD6F3B]"
              >
                <Github size={15} /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#FD6F3B]"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="pb-8 text-center text-xs text-[#666]">
        © {new Date().getFullYear()} {profile.name}
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-[24px] bg-white p-6 text-[#1A1A1A] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F3F5] text-[#1A1A1A] hover:bg-[#FD6F3B] hover:text-white"
            >
              <X size={16} />
            </button>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FD6F3B]">
              {selectedProject.index} · {selectedProject.subtitle}
            </p>
            <h2 id="project-modal-title" className="mt-1 pr-10 font-display text-2xl font-extrabold">
              {selectedProject.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A]">{selectedProject.problem}</p>
            <ul className="mt-4 space-y-1.5 text-sm text-[#333]">
              {selectedProject.built.map((b, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD6F3B]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.stack.map((s) => (
                <span key={s} className="rounded-full bg-[#F3F3F5] px-3 py-1 text-xs font-semibold">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FD6F3B] px-5 py-2 text-xs font-bold text-white"
                >
                  Live site <ArrowUpRight size={14} />
                </a>
              )}
              {selectedProject.playStoreUrl && (
                <a
                  href={selectedProject.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#191919] px-5 py-2 text-xs font-bold text-white"
                >
                  Google Play <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
