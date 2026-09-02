import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

/* ─── Google Fonts ─── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  `}</style>
);

/* ─── GLOBAL STYLES ─── */
const GlobalStyle = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: #030305;
      --bg2: #08080a;
      --bg3: #0c0c10;
      --surface: rgba(255,255,255,0.02);
      --surface-hover: rgba(255,255,255,0.05);
      --border: rgba(255,255,255,0.05);
      --border-hover: rgba(0, 240, 255, 0.4);
      --text: #f0f0f5;
      --text-muted: rgba(240,240,245,0.6);
      --text-faint: rgba(240,240,245,0.3);
      --accent: #00f0ff;
      --accent2: #ff00e5;
      --accent-glow: rgba(0,240,255,0.4);
      --green: #00ff88;
      --gold: #ffb800;
      --radius: 16px;
      --radius-sm: 10px;
      --shadow: 0 8px 40px rgba(0,0,0,0.8);
      --transition: 0.3s cubic-bezier(0.25, 1, 0.5, 1);
    }
    html { scroll-behavior: smooth; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Inter', sans-serif;
      overflow-x: hidden;
      line-height: 1.6;
    }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg2); }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 10px; }
    a { color: inherit; text-decoration: none; }
    img { max-width: 100%; display: block; }

    /* ── Custom Cursor ── */
    .cursor-dot {
      position: fixed; z-index: 9999; pointer-events: none;
      width: 6px; height: 6px; background: var(--accent);
      border-radius: 50%; transform: translate(-50%, -50%);
      transition: transform 0.1s;
    }
    .cursor-ring {
      position: fixed; z-index: 9998; pointer-events: none;
      width: 30px; height: 30px; border: 1.5px solid rgba(79,110,247,0.5);
      border-radius: 50%; transform: translate(-50%, -50%);
      transition: all 0.18s ease;
    }
    .cursor-ring.expand { width: 50px; height: 50px; opacity: 0.5; border-color: var(--accent2); }
    @media (hover: none), (pointer: coarse) {
      .cursor-dot, .cursor-ring { display: none; }
      body { cursor: default; }
    }
    @media (hover: hover) and (pointer: fine) { body { cursor: none; } }

    /* ── Noise Overlay ── */
    .noise-overlay {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E");
      opacity: 0.5;
    }

    /* ── Animated BG Gradient ── */
    .bg-gradient {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background:
        radial-gradient(ellipse 60% 60% at 20% -10%, rgba(0,240,255,0.08) 0%, transparent 70%),
        radial-gradient(ellipse 50% 50% at 80% 80%, rgba(255,0,229,0.05) 0%, transparent 60%),
        var(--bg);
    }

    /* ── NAV ── */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      display: flex; align-items: center; justify-content: space-between;
      padding: 20px 7vw;
      transition: background var(--transition), box-shadow var(--transition);
    }
    nav.scrolled {
      background: rgba(3,3,5,0.7);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border-bottom: 1px solid var(--border);
    }
    .nav-logo {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 1.05rem; font-weight: 700; color: var(--text);
      display: flex; align-items: center; gap: 6px;
      letter-spacing: -0.01em;
    }
    .nav-logo-tag { color: var(--accent); font-size: 1.1rem; }
    .nav-links {
      display: flex; align-items: center; gap: 2.2rem;
    }
    .nav-links a {
      font-size: 0.875rem; font-weight: 500; color: var(--text-muted);
      transition: color var(--transition); position: relative;
      letter-spacing: 0.01em;
    }
    .nav-links a:hover { color: var(--text); }
    .nav-links a::after {
      content: ''; position: absolute; bottom: -3px; left: 0;
      width: 0; height: 1.5px;
      background: var(--accent);
      transition: width var(--transition);
    }
    .nav-links a:hover::after { width: 100%; }
    .nav-cta {
      font-size: 0.82rem; font-weight: 600;
      color: var(--accent) !important;
      border: 1.5px solid rgba(79,110,247,0.4);
      padding: 8px 18px; border-radius: 8px;
      transition: all var(--transition) !important;
      background: rgba(79,110,247,0.06);
    }
    .nav-cta:hover {
      background: rgba(79,110,247,0.14) !important;
      border-color: var(--accent) !important;
    }
    .nav-cta::after { display: none !important; }

    /* ── Mobile Nav Toggle ── */
    .nav-toggle {
      display: none; flex-direction: column; gap: 5px; cursor: pointer;
      padding: 4px; background: none; border: none;
    }
    .nav-toggle span {
      display: block; width: 22px; height: 2px;
      background: var(--text); border-radius: 2px;
      transition: all var(--transition);
    }
    @media (max-width: 768px) {
      .nav-toggle { display: flex; }
      .nav-links {
        position: fixed; inset: 0 0 0 30%;
        flex-direction: column; align-items: flex-start;
        gap: 2rem; padding: 6rem 2rem 2rem;
        background: rgba(13,13,15,0.97);
        backdrop-filter: blur(24px);
        transform: translateX(100%);
        transition: transform var(--transition);
        z-index: 99;
        border-left: 1px solid var(--border);
      }
      .nav-links.open { transform: translateX(0); }
      .nav-links a { font-size: 1.1rem; }
    }

    /* ── SECTIONS ── */
    section {
      position: relative; z-index: 1;
      padding: 110px 7vw 80px;
      scroll-margin-top: 80px;
      max-width: 1340px; margin: 0 auto;
    }

    /* ── HERO ── */
    #hero {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: 60px;
      padding-top: 140px;
    }
    .hero-content { z-index: 1; }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.78rem; font-weight: 600; letter-spacing: 0.06em;
      text-transform: uppercase; color: var(--accent);
      background: rgba(79,110,247,0.1);
      border: 1px solid rgba(79,110,247,0.25);
      padding: 6px 14px; border-radius: 100px;
      margin-bottom: 28px;
      opacity: 0; animation: fadeUp 0.6s 0.2s forwards;
    }
    .hero-badge-dot {
      width: 6px; height: 6px; background: var(--accent);
      border-radius: 50%; animation: pulse 2s infinite;
    }
    .hero-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(2.6rem, 5vw, 4.8rem);
      font-weight: 800; line-height: 1.08;
      color: var(--text); margin-bottom: 24px;
      letter-spacing: -0.03em;
      opacity: 0; animation: fadeUp 0.6s 0.35s forwards;
    }
    .hero-title .highlight {
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .hero-role {
      font-size: clamp(1rem, 2vw, 1.2rem);
      color: var(--text-muted); margin-bottom: 36px;
      font-weight: 400; line-height: 1.7;
      max-width: 520px;
      opacity: 0; animation: fadeUp 0.6s 0.5s forwards;
    }
    .hero-ctas {
      display: flex; gap: 14px; flex-wrap: wrap;
      margin-bottom: 56px;
      opacity: 0; animation: fadeUp 0.6s 0.65s forwards;
    }
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.88rem; font-weight: 600; letter-spacing: 0.01em;
      padding: 13px 28px; border-radius: var(--radius-sm);
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      color: #fff; border: none; cursor: pointer;
      transition: all var(--transition); text-decoration: none;
      box-shadow: 0 4px 20px rgba(79,110,247,0.35);
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 30px rgba(79,110,247,0.5);
    }
    .btn-outline {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.88rem; font-weight: 600; letter-spacing: 0.01em;
      padding: 13px 28px; border-radius: var(--radius-sm);
      background: var(--surface); color: var(--text);
      border: 1.5px solid var(--border); cursor: pointer;
      transition: all var(--transition); text-decoration: none;
    }
    .btn-outline:hover {
      background: var(--surface-hover);
      border-color: var(--border-hover);
      transform: translateY(-2px);
    }
    .hero-socials {
      display: flex; gap: 14px; flex-wrap: wrap;
      opacity: 0; animation: fadeUp 0.6s 0.8s forwards;
    }
    .social-chip {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.78rem; font-weight: 500; color: var(--text-muted);
      background: var(--surface); border: 1px solid var(--border);
      padding: 8px 14px; border-radius: 8px;
      transition: all var(--transition);
      overflow-wrap: anywhere; min-width: 0;
    }
    .social-chip:hover { color: var(--text); border-color: var(--border-hover); background: var(--surface-hover); }
    .social-chip svg { width: 14px; height: 14px; stroke: currentColor; fill: none; flex-shrink: 0; }

    /* ── Hero Image ── */
    .hero-image-wrap {
      position: relative; display: flex; justify-content: center; align-items: center;
      opacity: 0; animation: fadeIn 0.8s 0.4s forwards;
    }
    .hero-img-glow {
      position: absolute; inset: -30px;
      background: radial-gradient(ellipse at center, rgba(79,110,247,0.2) 0%, transparent 70%);
      z-index: 0;
    }
    .hero-img-frame {
      position: relative; z-index: 1;
      border-radius: 24px; overflow: hidden;
      border: 1.5px solid var(--border);
      box-shadow: 0 20px 80px rgba(0,0,0,0.7);
      max-width: 480px; width: 100%;
    }
    .hero-img-frame img {
      width: 100%; height: auto; display: block;
      object-fit: cover;
    }
    .hero-img-badge {
      position: absolute; bottom: 24px; left: 24px;
      background: rgba(13,13,15,0.85);
      backdrop-filter: blur(16px);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 12px 18px;
      display: flex; align-items: center; gap: 10px;
    }
    .avail-dot { width: 8px; height: 8px; background: var(--green); border-radius: 50%; animation: pulse 1.5s infinite; }
    .avail-text { font-size: 0.78rem; font-weight: 500; color: var(--text); }
    .avail-sub { font-size: 0.69rem; color: var(--text-muted); }

    /* ── Section Header ── */
    .section-kicker {
      font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em;
      text-transform: uppercase; color: var(--accent);
      margin-bottom: 10px;
    }
    .section-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(1.8rem, 3vw, 2.8rem);
      font-weight: 800; color: var(--text);
      letter-spacing: -0.025em; line-height: 1.15;
      margin-bottom: 16px;
    }
    .section-desc {
      font-size: 0.95rem; color: var(--text-muted);
      line-height: 1.75; max-width: 600px;
      margin-bottom: 52px;
    }
    .section-divider {
      width: 40px; height: 3px;
      background: linear-gradient(90deg, var(--accent), var(--accent2));
      border-radius: 4px; margin: 14px 0 48px;
    }

    /* ── STATS ── */
    .stats-row {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 1px; background: var(--border);
      border: 1px solid var(--border); border-radius: var(--radius);
      overflow: hidden; margin-bottom: 64px;
    }
    .stat-item {
      background: var(--bg2); padding: 28px 24px;
      text-align: center; transition: background var(--transition);
    }
    .stat-item:hover { background: var(--bg3); }
    .stat-num {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 2.2rem; font-weight: 800;
      color: var(--text); letter-spacing: -0.04em;
      display: block; line-height: 1;
    }
    .stat-num .accent { color: var(--accent); }
    .stat-label { font-size: 0.72rem; color: var(--text-muted); margin-top: 6px; display: block; font-weight: 500; }

    /* ── ABOUT ── */
    .about-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 60px; align-items: start; }
    .about-copy { font-size: 0.94rem; line-height: 1.85; color: var(--text-muted); margin-bottom: 28px; }
    .about-copy strong { color: var(--text); font-weight: 600; }

    /* ── Highlights Cards ── */
    .highlights-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .hl-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius-sm); padding: 20px;
      transition: all var(--transition);
    }
    .hl-card:hover { background: var(--surface-hover); border-color: var(--border-hover); transform: translateY(-2px); }
    .hl-icon {
      width: 36px; height: 36px; border-radius: 8px;
      background: rgba(79,110,247,0.12); border: 1px solid rgba(79,110,247,0.2);
      display: flex; align-items: center; justify-content: center;
      margin-bottom: 12px;
    }
    .hl-icon svg { width: 18px; height: 18px; stroke: var(--accent); fill: none; }
    .hl-title { font-size: 0.82rem; font-weight: 700; color: var(--text); margin-bottom: 4px; }
    .hl-desc { font-size: 0.75rem; color: var(--text-muted); line-height: 1.6; }

    /* ── SKILLS ── */
    .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .skill-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 28px;
      transition: all var(--transition); position: relative; overflow: hidden;
    }
    .skill-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: linear-gradient(90deg, var(--accent), var(--accent2));
      opacity: 0; transition: opacity var(--transition);
    }
    .skill-card:hover { background: var(--surface-hover); border-color: var(--border-hover); transform: translateY(-3px); }
    .skill-card:hover::before { opacity: 1; }
    .skill-cat {
      font-size: 0.8rem; font-weight: 700; color: var(--accent);
      letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 16px;
    }
    .skill-tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .skill-tag {
      font-size: 0.76rem; font-weight: 500; color: var(--text-muted);
      background: rgba(255,255,255,0.05); border: 1px solid var(--border);
      padding: 5px 12px; border-radius: 6px;
      transition: all var(--transition);
    }
    .skill-tag:hover { color: var(--text); border-color: var(--border-hover); background: rgba(79,110,247,0.1); }

    /* ── COMPANIES STRIP ── */
    #companies {
      padding: 60px 7vw;
      max-width: 1340px; margin: 0 auto;
      position: relative; z-index: 1;
    }
    .companies-label {
      text-align: center; font-size: 0.72rem; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-faint);
      margin-bottom: 28px;
    }
    .companies-row {
      display: flex; align-items: center; justify-content: center;
      gap: 32px; flex-wrap: wrap;
    }
    .company-badge {
      display: flex; align-items: center; gap: 10px;
      padding: 12px 22px; border-radius: var(--radius-sm);
      background: var(--surface); border: 1px solid var(--border);
      transition: all var(--transition);
    }
    .company-badge:hover { border-color: var(--border-hover); background: var(--surface-hover); }
    .company-badge svg { width: 18px; height: 18px; stroke: var(--accent); fill: none; flex-shrink: 0; }
    .company-name { font-size: 0.82rem; font-weight: 600; color: var(--text-muted); }

    /* ── EXPERIENCE TIMELINE ── */
    .timeline { position: relative; padding-left: 28px; }
    .timeline::before {
      content: ''; position: absolute; left: 0; top: 8px; bottom: 8px; width: 1.5px;
      background: linear-gradient(180deg, var(--accent), var(--accent2), transparent);
    }
    .tl-item { position: relative; margin-bottom: 48px; }
    .tl-dot {
      position: absolute; left: -34px; top: 4px;
      width: 12px; height: 12px;
      border: 2px solid var(--accent); background: var(--bg);
      border-radius: 50%;
    }
    .tl-dot::after {
      content: ''; position: absolute; inset: 2px;
      background: var(--accent); border-radius: 50%;
    }
    .tl-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 28px 28px 24px;
      transition: all var(--transition);
    }
    .tl-card:hover { background: var(--surface-hover); border-color: var(--border-hover); }
    .tl-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
    .tl-role { font-size: 1rem; font-weight: 700; color: var(--text); }
    .tl-year {
      font-size: 0.72rem; font-weight: 600; color: var(--accent);
      background: rgba(79,110,247,0.1); border: 1px solid rgba(79,110,247,0.2);
      padding: 4px 10px; border-radius: 6px; white-space: nowrap;
    }
    .tl-company { font-size: 0.84rem; color: var(--text-muted); margin-bottom: 16px; font-weight: 500; }
    .tl-bullets { list-style: none; display: flex; flex-direction: column; gap: 8px; }
    .tl-bullets li {
      font-size: 0.86rem; color: var(--text-muted); line-height: 1.65;
      padding-left: 16px; position: relative;
    }
    .tl-bullets li::before {
      content: ''; position: absolute; left: 0; top: 10px;
      width: 5px; height: 5px; background: var(--accent);
      border-radius: 50%; flex-shrink: 0;
    }

    /* ── PROJECTS ── */
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; }
    .project-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 32px 28px;
      position: relative; overflow: hidden;
      transition: all var(--transition);
      display: flex; flex-direction: column;
    }
    .project-card::after {
      content: ''; position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(79,110,247,0.04) 0%, transparent 60%);
      opacity: 0; transition: opacity var(--transition);
    }
    .project-card:hover { background: var(--surface-hover); border-color: rgba(79,110,247,0.3); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.4); }
    .project-card:hover::after { opacity: 1; }
    .project-num {
      position: absolute; top: 20px; right: 20px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 3rem; font-weight: 900; letter-spacing: -0.05em;
      color: rgba(255,255,255,0.04); line-height: 1; z-index: 0;
    }
    .project-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 1.05rem; font-weight: 700;
      color: var(--text); margin-bottom: 6px; position: relative; z-index: 1;
    }
    .project-repo { font-size: 0.72rem; color: var(--text-faint); margin-bottom: 14px; position: relative; z-index: 1; }
    .project-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; position: relative; z-index: 1; }
    .project-tag {
      font-size: 0.7rem; font-weight: 600; letter-spacing: 0.04em;
      color: var(--gold); background: rgba(245,158,11,0.08);
      border: 1px solid rgba(245,158,11,0.2); padding: 3px 10px; border-radius: 6px;
    }
    .project-desc { font-size: 0.84rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 16px; position: relative; z-index: 1; flex: 1; }
    .project-highlights { list-style: none; margin-bottom: 18px; display: flex; flex-direction: column; gap: 6px; position: relative; z-index: 1; }
    .project-highlights li { font-size: 0.8rem; color: var(--text-muted); padding-left: 14px; position: relative; line-height: 1.6; }
    .project-highlights li::before { content: ''; position: absolute; left: 0; top: 9px; width: 5px; height: 5px; background: var(--accent2); border-radius: 50%; }
    .project-meta { font-size: 0.72rem; color: var(--text-faint); margin-bottom: 18px; position: relative; z-index: 1; }
    .project-links { display: flex; gap: 10px; flex-wrap: wrap; margin-top: auto; position: relative; z-index: 1; }
    .project-link {
      display: inline-flex; align-items: center; gap: 6px;
      font-size: 0.78rem; font-weight: 600; color: var(--accent);
      background: rgba(79,110,247,0.08); border: 1px solid rgba(79,110,247,0.2);
      padding: 8px 14px; border-radius: 8px; transition: all var(--transition);
    }
    .project-link:hover { background: rgba(79,110,247,0.16); border-color: rgba(79,110,247,0.5); }
    .project-link-live { color: var(--green) !important; background: rgba(34,197,94,0.08) !important; border-color: rgba(34,197,94,0.2) !important; }
    .project-link-live:hover { background: rgba(34,197,94,0.16) !important; border-color: rgba(34,197,94,0.5) !important; }
    .projects-footer { text-align: center; margin-top: 10px; }

    /* ── CLIENT WORK ── */
    .client-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
      gap: 14px;
    }
    .client-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius-sm); padding: 18px 20px;
      display: flex; align-items: center; gap: 14px;
      transition: all var(--transition); position: relative; overflow: hidden;
      text-decoration: none;
    }
    .client-card::before {
      content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
      background: linear-gradient(180deg, var(--accent), var(--accent2));
      opacity: 0; transition: opacity var(--transition);
    }
    .client-card:hover {
      background: var(--surface-hover); border-color: rgba(79,110,247,0.3);
      transform: translateX(4px);
    }
    .client-card:hover::before { opacity: 1; }
    .client-icon {
      width: 38px; height: 38px; flex-shrink: 0;
      background: rgba(79,110,247,0.1); border: 1px solid rgba(79,110,247,0.18);
      border-radius: 8px; display: flex; align-items: center; justify-content: center;
    }
    .client-icon svg { width: 18px; height: 18px; stroke: var(--accent); fill: none; }
    .client-info { flex: 1; min-width: 0; }
    .client-domain {
      font-size: 0.84rem; font-weight: 600; color: var(--text);
      letter-spacing: -0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .client-cat { font-size: 0.72rem; color: var(--text-faint); margin-top: 2px; }
    .client-arrow {
      width: 16px; height: 16px; stroke: var(--text-faint); fill: none; flex-shrink: 0;
      transition: all var(--transition);
    }
    .client-card:hover .client-arrow { stroke: var(--accent); transform: translateX(3px); }
    .client-stats-row {
      display: flex; gap: 24px; flex-wrap: wrap; margin-bottom: 40px;
    }
    .client-stat {
      display: flex; align-items: center; gap: 8px;
      font-size: 0.84rem; color: var(--text-muted);
    }
    .client-stat-num {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 1.6rem; font-weight: 800; color: var(--accent);
      letter-spacing: -0.04em; line-height: 1;
    }
    .client-stat-label { font-size: 0.72rem; color: var(--text-faint); }
    .client-filter-row {
      display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 28px;
    }
    .filter-btn {
      font-size: 0.76rem; font-weight: 600;
      padding: 6px 14px; border-radius: 6px;
      border: 1px solid var(--border); background: var(--surface);
      color: var(--text-muted); cursor: pointer;
      transition: all var(--transition);
    }
    .filter-btn:hover, .filter-btn.active {
      border-color: var(--accent); background: rgba(79,110,247,0.12); color: var(--accent);
    }

    /* ── CONTACT ── */
    .contact-wrapper {
      display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start;
    }
    .contact-copy { font-size: 0.93rem; color: var(--text-muted); line-height: 1.8; margin-bottom: 32px; }
    .contact-links-col { display: flex; flex-direction: column; gap: 12px; }
    .contact-link-row {
      display: flex; align-items: center; gap: 14px;
      font-size: 0.84rem; color: var(--text-muted); font-weight: 500;
      background: var(--surface); border: 1px solid var(--border);
      padding: 14px 18px; border-radius: var(--radius-sm);
      transition: all var(--transition); min-width: 0; overflow-wrap: anywhere;
    }
    .contact-link-row:hover { color: var(--text); border-color: var(--border-hover); background: var(--surface-hover); }
    .contact-link-row svg { width: 16px; height: 16px; stroke: var(--accent); fill: none; flex-shrink: 0; }
    .contact-panel {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 40px;
      position: relative; overflow: hidden;
    }
    .contact-panel::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: linear-gradient(90deg, var(--accent), var(--accent2));
    }
    .avail-banner {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.78rem; font-weight: 600; color: var(--green);
      background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.25);
      padding: 6px 14px; border-radius: 8px; margin-bottom: 24px;
    }
    .avail-banner-dot { width: 7px; height: 7px; background: var(--green); border-radius: 50%; animation: pulse 1.5s infinite; }
    .panel-title { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1.3rem; font-weight: 800; color: var(--text); margin-bottom: 8px; }
    .panel-sub { font-size: 0.85rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 24px; }
    .panel-location { display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: var(--text-faint); margin-bottom: 28px; }
    .panel-location svg { width: 14px; height: 14px; stroke: var(--text-faint); fill: none; }
    .current-focus { list-style: none; display: flex; flex-direction: column; gap: 10px; }
    .focus-item {
      display: flex; align-items: flex-start; gap: 10px;
      font-size: 0.82rem; color: var(--text-muted); line-height: 1.6;
    }
    .focus-dot { width: 6px; height: 6px; background: var(--accent2); border-radius: 50%; margin-top: 7px; flex-shrink: 0; }

    /* ── EDU ── */
    .edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .edu-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 24px;
      transition: all var(--transition);
    }
    .edu-card:hover { background: var(--surface-hover); border-color: var(--border-hover); }
    .edu-degree { font-size: 0.9rem; font-weight: 700; color: var(--text); margin-bottom: 6px; }
    .edu-school { font-size: 0.8rem; color: var(--accent); margin-bottom: 3px; font-weight: 500; }
    .edu-meta { font-size: 0.74rem; color: var(--text-faint); margin-bottom: 8px; }
    .edu-year { font-size: 0.72rem; color: var(--text-faint); margin-bottom: 10px; }
    .edu-cgpa { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1.5rem; font-weight: 800; color: var(--text); }
    .edu-cgpa-label { font-size: 0.7rem; color: var(--text-faint); font-weight: 400; }

    /* ── FOOTER ── */
    footer {
      position: relative; z-index: 1;
      border-top: 1px solid var(--border);
      padding: 32px 7vw;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 12px;
      max-width: 1340px; margin: 0 auto;
    }
    .footer-logo { font-size: 0.88rem; font-weight: 700; color: var(--text-muted); }
    .footer-copy { font-size: 0.76rem; color: var(--text-faint); }
    .footer-links { display: flex; gap: 16px; }
    .footer-links a { font-size: 0.78rem; color: var(--text-faint); transition: color var(--transition); }
    .footer-links a:hover { color: var(--accent); }

    /* ── Typewriter ── */
    .tw-cursor { display: inline-block; width: 2px; height: 1em; background: var(--accent); vertical-align: middle; margin-left: 3px; animation: blink 1s infinite; }

    /* ── ANIMATIONS ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50%       { opacity: 0.5; transform: scale(0.8); }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; } 50% { opacity: 0; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50%       { transform: translateY(-10px); }
    }

    /* ── Reveal on scroll ── */
    .reveal {
      opacity: 0; transform: translateY(28px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .reveal-delay-1 { transition-delay: 0.1s; }
    .reveal-delay-2 { transition-delay: 0.2s; }
    .reveal-delay-3 { transition-delay: 0.3s; }
    .reveal-delay-4 { transition-delay: 0.4s; }

    /* ── Responsive ── */
    @media (max-width: 1024px) {
      #hero { grid-template-columns: 1fr; gap: 48px; padding-top: 110px; }
      .hero-image-wrap { max-width: 400px; margin: 0 auto; }
      .about-grid { grid-template-columns: 1fr; gap: 40px; }
      .contact-wrapper { grid-template-columns: 1fr; gap: 32px; }
    }
    @media (max-width: 768px) {
      nav { padding: 16px 5vw; }
      section { padding: 90px 5vw 60px; }
      #hero { padding-top: 90px; }
      #companies { padding: 40px 5vw; }
      .hero-ctas { flex-direction: column; align-items: stretch; }
      .btn-primary, .btn-outline { text-align: center; justify-content: center; }
      .highlights-grid { grid-template-columns: 1fr; }
      .edu-grid { grid-template-columns: 1fr; }
      .projects-grid { grid-template-columns: 1fr; }
      .skills-grid { grid-template-columns: 1fr; }
      footer { flex-direction: column; text-align: center; }
    }
    @media (max-width: 540px) {
      section { padding: 80px 4vw 48px; }
      .hero-img-badge { bottom: 12px; left: 12px; }
    }
  `}</style>
);

/* ── Custom Cursor ── */
function CustomCursor() {
  const supportsHover =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!supportsHover) return;
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", move);
    let frameId;
    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (dotRef.current) { dotRef.current.style.left = pos.current.x + "px"; dotRef.current.style.top = pos.current.y + "px"; }
      if (ringRef.current) { ringRef.current.style.left = ring.current.x + "px"; ringRef.current.style.top = ring.current.y + "px"; }
      frameId = requestAnimationFrame(loop);
    };
    loop();
    const over = () => ringRef.current?.classList.add("expand");
    const out = () => ringRef.current?.classList.remove("expand");
    const els = Array.from(document.querySelectorAll("a, button, .skill-card, .project-card"));
    els.forEach(el => { el.addEventListener("mouseenter", over); el.addEventListener("mouseleave", out); });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", move);
      els.forEach(el => { el.removeEventListener("mouseenter", over); el.removeEventListener("mouseleave", out); });
    };
  }, [supportsHover]);

  if (!supportsHover) return null;
  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}

/* ── Typewriter ── */
function Typewriter({ phrases }) {
  const [text, setText] = useState("");
  const [pi, setPi] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [wait, setWait] = useState(false);

  useEffect(() => {
    const phrase = phrases[pi % phrases.length];
    if (wait) { const t = setTimeout(() => setWait(false), 1400); return () => clearTimeout(t); }
    if (deleting) {
      if (text.length === 0) { setDeleting(false); setPi(p => p + 1); return; }
      const t = setTimeout(() => setText(s => s.slice(0, -1)), 40);
      return () => clearTimeout(t);
    }
    if (text === phrase) { setWait(true); setDeleting(true); return; }
    const t = setTimeout(() => setText(phrase.slice(0, text.length + 1)), 65);
    return () => clearTimeout(t);
  }, [text, pi, deleting, wait, phrases]);

  return <span>{text}<span className="tw-cursor" /></span>;
}

/* ── Reveal on scroll ── */
function useReveal(deps = []) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, deps);
}

/* ── Tilt Card ── */
function TiltCard({ children, className }) {
  const supportsHover =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    if (!supportsHover || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);
    ref.current.style.transform = `perspective(700px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-3px)`;
  }, [supportsHover]);
  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = "";
  }, []);
  return (
    <div ref={ref} className={className} onMouseMove={supportsHover ? onMove : undefined} onMouseLeave={supportsHover ? onLeave : undefined}>
      {children}
    </div>
  );
}

/* ─── DATA ─── */
const skills = [
  { cat: "Frontend", tags: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Responsive UI"] },
  { cat: "Backend & APIs", tags: ["Python", "Django", "REST APIs", "SQL", "Authentication", "CRUD"] },
  { cat: "Programming", tags: ["Java", "C", "Data Structures", "OOP", "Problem Solving"] },
  { cat: "AI / ML", tags: ["Scikit-learn", "Pandas", "NumPy", "Model Evaluation", "Machine Learning", "Deep Learning"] },
  { cat: "Tools & Platforms", tags: ["Git", "GitHub", "VS Code", "Postman", "Netlify", "Vercel"] },
  { cat: "Domain Knowledge", tags: ["Banking Workflows", "FinTech Products", "KYC/AML", "Financial Analysis", "Agile Collaboration"] },
];

const githubUsername = "venki11555";
const maxVisibleProjects = 6;
const projectsDataUrl = `${process.env.PUBLIC_URL || ""}/github-projects.json`;

const professionalSummary = "Computer Science graduate and frontend developer with hands-on experience building React.js interfaces, responsive UI systems, and business-oriented digital products. My background includes banking-focused application workflows, Django-based full-stack development, and AI/ML project exposure, giving me a practical understanding of both product usability and technical implementation. I enjoy translating requirements into clean, reliable user experiences and I am actively seeking frontend, full-stack, or FinTech opportunities where I can contribute with ownership, adaptability, and strong execution.";

const professionalHighlights = [
  {
    title: "Frontend Delivery",
    description: "Build responsive and user-focused interfaces with strong attention to layout structure, usability, and clean implementation.",
    icon: (
      <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
    ),
  },
  {
    title: "Full-Stack Exposure",
    description: "Comfortable working across the interface and backend boundary through Django, REST APIs, SQL, and integration workflows.",
    icon: (
      <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
    ),
  },
  {
    title: "AI / ML Foundation",
    description: "Hands-on experience with Python-based data workflows, model evaluation, and machine learning on real-world business datasets.",
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
    ),
  },
  {
    title: "Professional Strengths",
    description: "Known for learning quickly, adapting to project needs, collaborating well with teams, and approaching delivery with a practical problem-solving mindset.",
    icon: (
      <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    ),
  },
];

const projectMetadata = {
  pixelaudiowebsite: {
    priority: 1,
    title: "Karnataka Suman TV Website",
    description: "Designed and delivered as part of project work through Infiny Global Pvt Ltd. The site focuses on structured media presentation, responsive browsing, and a polished content-first experience for viewers.",
    tags: ["Frontend", "Media Platform", "UI Design", "Client Delivery"],
    highlights: [
      "Created a professional layout direction that improves content hierarchy and section readability.",
      "Focused on responsive behavior and practical screen composition for a production-ready browsing experience.",
    ],
  },
  "PROJECT-SNYCON-INFRA": {
    priority: 2,
    title: "Backend Projects",
    description: "Backend and infrastructure-oriented repository work reflecting my ability to contribute beyond the UI layer and support real-world application setup, structure, and delivery.",
    tags: ["Backend", "Infrastructure", "JavaScript", "Project Support"],
    highlights: [
      "Shows exposure to project setup and engineering tasks that support broader application development.",
      "Represents my willingness to work across layers instead of limiting contributions to frontend only.",
    ],
  },
  "my-portfolio": {
    priority: 3,
    title: "Portfolio Website",
    description: "Personal portfolio built with React.js to present my experience, technical strengths, education, and featured GitHub work in a recruiter-friendly and professional format.",
    tags: ["React.js", "Portfolio", "Personal Branding", "Responsive UI"],
    highlights: [
      "Built to communicate my profile clearly without sacrificing visual personality or responsiveness.",
      "Organizes education, skills, experience, and selected work into a clean one-page presentation.",
    ],
  },
  builders: {
    priority: 4,
    title: "Suraksha Builders & Developers Website",
    description: "Professional website project created for Suraksha Builders & Developers to present residential and commercial projects with a modern, brand-aligned, and business-focused web experience.",
    tags: ["TypeScript", "Real Estate", "React", "Modern UI"],
    highlights: [
      "Designed to showcase property offerings, brand credibility, and project presentation.",
      "Built as a modern TypeScript-based web experience with structured frontend organization.",
    ],
  },
  music: {
    priority: 5,
    title: "Music Player Web App",
    description: "Modern TypeScript-based music player web application with an Android-inspired experience, progressive web app support, real-time lyrics, and queue-driven playback interactions.",
    tags: ["TypeScript", "Music Player", "PWA", "Real-Time Lyrics"],
    highlights: [
      "Includes real-time lyrics, queue management, and media-focused interaction patterns.",
      "Demonstrates ability to work on richer frontend product experiences beyond standard business websites.",
    ],
  },
};

const fallbackProjects = [
  { name: "pixelaudiowebsite", html_url: "https://github.com/venki11555/pixelaudiowebsite", description: null, homepage: null, language: null, stargazers_count: 0, pushed_at: "2026-03-05T04:45:14Z", visibility: "public" },
  { name: "PROJECT-SNYCON-INFRA", html_url: "https://github.com/venki11555/PROJECT-SNYCON-INFRA", description: null, homepage: null, language: "JavaScript", stargazers_count: 0, pushed_at: "2026-02-13T12:51:34Z", visibility: "public" },
  { name: "my-portfolio", html_url: "https://github.com/venki11555/my-portfolio", description: null, homepage: null, language: "JavaScript", stargazers_count: 0, pushed_at: "2026-04-01T19:31:20Z", visibility: "public" },
];

function normalizeProject(p) {
  return { name: p.name, html_url: p.html_url || "", description: p.description || null, homepage: p.homepage || null, language: p.language || null, stargazers_count: p.stargazers_count ?? 0, pushed_at: p.pushed_at || null, visibility: p.visibility || "public" };
}
function getProjectPriority(p) { return projectMetadata[p.name]?.priority ?? 100; }
function byProjectPriority(a, b) {
  const d = getProjectPriority(a) - getProjectPriority(b);
  if (d !== 0) return d;
  return (b.pushed_at ? new Date(b.pushed_at).getTime() : 0) - (a.pushed_at ? new Date(a.pushed_at).getTime() : 0);
}
function getProjectTitle(p) { return projectMetadata[p.name]?.title || p.name; }
function formatProjectDate(d) { if (!d) return "Recently updated"; return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(d)); }
function getProjectDescription(p) { return projectMetadata[p.name]?.description || p.description || "Open this repository on GitHub to view the latest code, commits, and project details."; }
function getProjectTags(p) { return projectMetadata[p.name]?.tags || [p.language || "GitHub", p.visibility === "private" ? "Private Repo" : "Public Repo"]; }
function getProjectRepoLabel(p) { return `${githubUsername}/${p.name}`; }
function getProjectHighlights(p) { return projectMetadata[p.name]?.highlights || []; }

const internships = [
  {
    year: "Present",
    role: "TL and Senior Web Developer",
    company: "Worexa Technologies",
    bullets: [
      "Currently working as TL and Senior Web Developer",
      "Overseeing full-stack and mobile application delivery",
    ],
  },
  {
    year: "2.5 Years",
    role: "Frontend Developer",
    company: "Infiny Global Private LTD",
    bullets: [
      "Contributed to frontend delivery for banking-focused Android application workflows used in practical business environments",
      "Built and refined interface components to support reliable customer journeys and task-based financial processes",
      "Worked with backend and business teams to translate requirements into clear, usable product screens",
    ],
  },
  {
    year: "2023",
    role: "AI Intern",
    company: "Sun Square Technologies",
    bullets: [
      "Built Python-based AI/ML models on business datasets and supported experimentation across multiple approaches",
      "Performed preprocessing, evaluation, hyperparameter tuning, and benchmarking to improve model quality",
      "Collaborated with engineers to understand how predictive outputs fit into broader workflow needs",
    ],
  },
  {
    year: "2023",
    role: "Python Full Stack Developer Intern",
    company: "Besant Technologies, Bangalore",
    bullets: [
      "Developed end-to-end applications using Django for backend logic and React.js for frontend delivery",
      "Designed and integrated REST APIs to support dynamic data-driven user experiences",
      "Created responsive interfaces with Bootstrap, HTML, and CSS while following structured development practices",
    ],
  },
];

const currentFocus = [
  "Frontend or full-stack software roles where I can contribute to production-ready user experiences",
  "FinTech, business applications, or product teams that value ownership, learning, and dependable execution",
  "Opportunities involving React.js, Django, REST API integration, and responsive interface development",
];

const clientProjects = [
  { domain: "worexatechnologies.com", url: "https://worexatechnologies.com", cat: "Technology Company", icon: "code" },
  { domain: "worexa.in", url: "https://worexa.in", cat: "Brand Homepage", icon: "globe" },
  { domain: "worexahrms.xyz", url: "https://worexahrms.xyz", cat: "HR Management System", icon: "users" },
  { domain: "worexatechnologies.portfilo.in", url: "https://worexatechnologies.portfilo.in", cat: "Portfolio Site", icon: "briefcase" },
  { domain: "allfreshnaturals.in", url: "https://allfreshnaturals.in", cat: "E-Commerce / Naturals Brand", icon: "shopping" },
  { domain: "allfreshnaturals.com", url: "https://allfreshnaturals.com", cat: "E-Commerce / Naturals Brand", icon: "shopping" },
  { domain: "blushmakeuphairacademy.in", url: "https://blushmakeuphairacademy.in", cat: "Beauty Academy", icon: "star" },
  { domain: "viyana.productions", url: "https://viyana.productions", cat: "Production House", icon: "film" },
  { domain: "viyanaeventsandgifting.com", url: "https://viyanaeventsandgifting.com", cat: "Events & Gifting", icon: "gift" },
  { domain: "volpehub.in", url: "https://volpehub.in", cat: "Tech Hub / Platform", icon: "code" },
  { domain: "mydearpartner.in", url: "https://mydearpartner.in", cat: "Relationship / Gifting App", icon: "heart" },
  { domain: "amoghmasurassociates.in", url: "https://amoghmasurassociates.in", cat: "Legal / Professional Services", icon: "scale" },
  { domain: "spysense.in", url: "https://spysense.in", cat: "Security / Intelligence Platform", icon: "shield" },
  { domain: "appuge.com", url: "https://appuge.com", cat: "App / Digital Platform", icon: "globe" },
  { domain: "indiraconvent.in", url: "https://indiraconvent.in", cat: "Educational Institution", icon: "book" },
  { domain: "advocateseva.com", url: "https://advocateseva.com", cat: "Legal Services", icon: "scale" },
  { domain: "hireadvocates.com", url: "https://hireadvocates.com", cat: "Legal Marketplace", icon: "scale" },
  { domain: "sahanaphotography.com", url: "https://sahanaphotography.com", cat: "Photography Portfolio", icon: "camera" },
  { domain: "brightstarpreschool.in", url: "https://brightstarpreschool.in", cat: "Preschool / Education", icon: "book" },
];

const clientIcons = {
  code: <svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
  globe: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>,
  users: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  briefcase: <svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
  shopping: <svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  film: <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" /><line x1="7" y1="2" x2="7" y2="22" /><line x1="17" y1="2" x2="17" y2="22" /><line x1="2" y1="12" x2="22" y2="12" /><line x1="2" y1="7" x2="7" y2="7" /><line x1="2" y1="17" x2="7" y2="17" /><line x1="17" y1="17" x2="22" y2="17" /><line x1="17" y1="7" x2="22" y2="7" /></svg>,
  gift: <svg viewBox="0 0 24 24"><polyline points="20 12 20 22 4 22 4 12" /><rect x="2" y="7" width="20" height="5" /><line x1="12" y1="22" x2="12" y2="7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" /></svg>,
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>,
  scale: <svg viewBox="0 0 24 24"><line x1="12" y1="3" x2="12" y2="21" /><path d="M5 21h14" /><path d="M3 6l9-3 9 3" /><path d="M3 6c0 2.21 2.01 4 4.5 4S12 8.21 12 6" /><path d="M12 6c0 2.21 2.01 4 4.5 4S21 8.21 21 6" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  book: <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>,
  camera: <svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>,
};

/* ── 3D & Animation Components ── */
function AnimatedSection({ children, id, style, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [10, 0, 0, -10]);
  const scale = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.92, 1, 1, 0.95]);

  return (
    <motion.section
      ref={ref} id={id} style={{ ...style, y, opacity, rotateX, scale, perspective: 1000, transformStyle: "preserve-3d" }} className={className}
    >
      {children}
    </motion.section>
  );
}

function Reveal3D({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 15, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 1, 0.5, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── MAIN ─── */
export default function Portfolio() {
  const [githubProjects, setGithubProjects] = useState(fallbackProjects.map(normalizeProject));
  const [projectCount, setProjectCount] = useState(fallbackProjects.length);
  const [navOpen, setNavOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  useReveal([githubProjects]);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const loadStaticProjects = async () => {
      const response = await fetch(projectsDataUrl, { signal: controller.signal, headers: { Accept: "application/json" }, cache: "no-store" });
      if (!response.ok) throw new Error(`Feed failed: ${response.status}`);
      const data = await response.json();
      const projects = Array.isArray(data.projects) ? data.projects.map(normalizeProject).sort(byProjectPriority) : [];
      if (projects.length === 0) return false;
      setProjectCount(data.totalCount || projects.length);
      setGithubProjects(projects.slice(0, data.maxVisibleProjects || maxVisibleProjects));
      return true;
    };

    const loadBrowserProjects = async () => {
      const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`, { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } });
      if (!response.ok) throw new Error(`GitHub failed: ${response.status}`);
      const repos = await response.json();
      const publicRepos = repos.filter(r => !r.fork).map(normalizeProject).sort(byProjectPriority);
      if (publicRepos.length > 0) { setProjectCount(publicRepos.length); setGithubProjects(publicRepos.slice(0, maxVisibleProjects)); }
    };

    const load = async () => {
      try { const loaded = await loadStaticProjects(); if (loaded) return; } catch (e) { if (e.name !== "AbortError") console.error(e); }
      try { await loadBrowserProjects(); } catch (e) { if (e.name !== "AbortError") console.error(e); }
    };

    load();
    return () => controller.abort();
  }, []);

  const closeNav = () => setNavOpen(false);

  return (
    <>
      <FontLink />
      <GlobalStyle />
      <CustomCursor />
      <div className="bg-gradient" />
      <div className="noise-overlay" />

      {/* NAV */}
      <nav className={navScrolled ? "scrolled" : ""}>
        <div className="nav-logo">
          <span className="nav-logo-tag">&lt;/&gt;</span> Venkatesh
        </div>
        <button
          className="nav-toggle"
          onClick={() => setNavOpen(o => !o)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`nav-links ${navOpen ? "open" : ""}`}>
          {["About", "Skills", "Experience", "Projects", "Client Work", "Contact"].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} onClick={closeNav}>{l}</a>
          ))}
          <a href="mailto:venkateshkolakatla94@gmail.com" className="nav-cta" onClick={closeNav}>Hire Me</a>
        </div>
      </nav>

      {/* HERO */}
      <AnimatedSection id="hero" style={{ maxWidth: "1340px", margin: "0 auto" }}>
        <Reveal3D className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for opportunities
          </div>
          <h1 className="hero-title">
            I'm Venkatesh,<br />
            a <span className="highlight">Web Developer</span>
          </h1>
          <p className="hero-role">
            <Typewriter phrases={[
              "Frontend developer for modern web interfaces",
              "React.js, Django, REST APIs & AI/ML",
              "Building reliable FinTech & business products",
              "Turning requirements into polished experiences",
            ]} />
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="btn-primary">
              <svg style={{ width: 16, height: 16, stroke: "currentColor", fill: "none", flexShrink: 0 }} viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              View Projects
            </a>
            <a href="#contact" className="btn-outline">
              <svg style={{ width: 16, height: 16, stroke: "currentColor", fill: "none", flexShrink: 0 }} viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              Get In Touch
            </a>
          </div>
          <div className="hero-socials">
            <a href="mailto:venkateshkolakatla94@gmail.com" className="social-chip">
              <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              venkateshkolakatla94@gmail.com
            </a>
            <a href="https://linkedin.com/in/k-venkatesh-b3b499235" target="_blank" rel="noreferrer" className="social-chip">
              <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              LinkedIn
            </a>
            <a href="https://github.com/venki11555" target="_blank" rel="noreferrer" className="social-chip">
              <svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
              github.com/venki11555
            </a>
            <a href="tel:+919182483997" className="social-chip">
              <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              +91 9182483997
            </a>
          </div>
        </Reveal3D>

        <Reveal3D delay={0.2} className="hero-image-wrap">
          <div className="hero-img-glow" />
          <motion.div 
            whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5 }} 
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="hero-img-frame"
            style={{ transformStyle: "preserve-3d" }}
          >
            <img
              src={`${process.env.PUBLIC_URL || ""}/hero-portrait.jpg`}
              alt="Kolakatla Venkatesh — Frontend Developer"
            />
            <motion.div 
              initial={{ z: 50 }} 
              whileHover={{ z: 80 }} 
              className="hero-img-badge"
            >
              <span className="avail-dot" />
              <div>
                <div className="avail-text">Open to Work</div>
                <div className="avail-sub">Frontend & Full-Stack Roles</div>
              </div>
            </motion.div>
          </motion.div>
        </Reveal3D>
      </AnimatedSection>

      {/* COMPANIES STRIP */}
      <div id="companies">
        <div className="companies-label">Previously worked on projects for</div>
        <div className="companies-row">
          {[
            { name: "Infiny Global Pvt Ltd", icon: <svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg> },
            { name: "Sun Square Technologies", icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg> }
          ].map(c => (
            <div key={c.name} className="company-badge">
              {c.icon}
              <span className="company-name">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <AnimatedSection id="about">
        <Reveal3D>
          <div className="section-kicker">// About Me</div>
          <h2 className="section-title">Profile Overview</h2>
          <div className="section-divider" />
        </Reveal3D>

        <Reveal3D delay={0.1} className="stats-row">
          {[
            ["7.8", "CGPA — B.Tech CSE"],
            ["85%", "ML Model Accuracy"],
            ["2.5 Yr", "Banking App Frontend"],
            ["19", "Live Client Websites"],
            [`${projectCount}`, "GitHub Projects"],
          ].map(([n, l]) => (
            <div key={l} className="stat-item">
              <span className="stat-num">{n}</span>
              <span className="stat-label">{l}</span>
            </div>
          ))}
        </Reveal3D>

        <div className="about-grid">
          <div>
            <Reveal3D>
              <p className="about-copy">
                {professionalSummary}
              </p>
            </Reveal3D>
            <Reveal3D delay={0.1} className="highlights-grid">
              {professionalHighlights.map(item => (
                <div key={item.title} className="hl-card">
                  <div className="hl-icon">{item.icon}</div>
                  <div className="hl-title">{item.title}</div>
                  <div className="hl-desc">{item.description}</div>
                </div>
              ))}
            </Reveal3D>
          </div>

          <div>
            <Reveal3D style={{ marginBottom: 28 }}>
              <div className="section-kicker">// Education</div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.4rem", fontWeight: 800, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: 20 }}>Academic Background</h3>
            </Reveal3D>
            <Reveal3D delay={0.1} className="edu-grid">
              <div className="edu-card">
                <div className="edu-degree">B.Tech — Computer Science & Engineering</div>
                <div className="edu-school">JNTU Anantapur</div>
                <div className="edu-meta">KMM Institute of Science and Technology, Tirupati</div>
                <div className="edu-year">2020 — May 2024</div>
                <div className="edu-cgpa">7.8 <span className="edu-cgpa-label">/ 10</span></div>
              </div>
              <div className="edu-card">
                <div className="edu-degree">Intermediate — MPC</div>
                <div className="edu-school">Board of Intermediate Education, AP</div>
                <div className="edu-meta">NRI Junior College, Tirupati</div>
                <div className="edu-year">2018 — May 2020</div>
                <div className="edu-cgpa">8.1 <span className="edu-cgpa-label">/ 10</span></div>
              </div>
            </Reveal3D>
          </div>
        </div>
      </AnimatedSection>

      {/* SKILLS */}
      <AnimatedSection id="skills">
        <Reveal3D>
          <div className="section-kicker">// Capabilities</div>
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-divider" />
          <p className="section-desc">
            My toolkit covers frontend implementation, backend fundamentals, AI/ML experimentation, and domain awareness for business and fintech-oriented products.
          </p>
        </Reveal3D>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <Reveal3D key={s.cat} delay={i * 0.1}>
              <TiltCard className="skill-card">
                <div className="skill-cat">{s.cat}</div>
                <div className="skill-tags">
                  {s.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
                </div>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </AnimatedSection>

      {/* EXPERIENCE */}
      <AnimatedSection id="experience">
        <Reveal3D>
          <div className="section-kicker">// Work History</div>
          <h2 className="section-title">Experience</h2>
          <div className="section-divider" />
          <p className="section-desc">
            Each role has strengthened a different part of my profile, from production-facing UI delivery to full-stack development and AI/ML experimentation.
          </p>
        </Reveal3D>
        <div className="timeline">
          {internships.map((item, i) => (
            <Reveal3D key={item.role} delay={i * 0.15} className="tl-item">
              <div className="tl-dot" />
              <div className="tl-card">
                <div className="tl-header">
                  <div className="tl-role">{item.role}</div>
                  <div className="tl-year">{item.year}</div>
                </div>
                <div className="tl-company">{item.company}</div>
                <ul className="tl-bullets">
                  {item.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </Reveal3D>
          ))}
        </div>
      </AnimatedSection>

      {/* PROJECTS */}
      <AnimatedSection id="projects">
        <Reveal3D>
          <div className="section-kicker">// Featured Work</div>
          <h2 className="section-title">GitHub Projects</h2>
          <div className="section-divider" />
          <p className="section-desc">
            These projects represent the work that best reflects my current profile across personal branding, interface development, and broader engineering exposure.
          </p>
        </Reveal3D>
        <div className="projects-grid">
          {githubProjects.map((project, idx) => (
            <Reveal3D key={project.html_url} delay={idx * 0.1}>
              <TiltCard className="project-card">
                <div className="project-num">0{idx + 1}</div>
                <div className="project-title">{getProjectTitle(project)}</div>
                <div className="project-repo">
                  <svg style={{ display: "inline", width: 11, height: 11, stroke: "currentColor", fill: "none", marginRight: 4, verticalAlign: "middle" }} viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                  {getProjectRepoLabel(project)}
                </div>
                <div className="project-tags">
                  {getProjectTags(project).map(tag => (
                    <span key={`${project.html_url}-${tag}`} className="project-tag">{tag}</span>
                  ))}
                </div>
                <p className="project-desc">{getProjectDescription(project)}</p>
                {getProjectHighlights(project).length > 0 && (
                  <ul className="project-highlights">
                    {getProjectHighlights(project).map(point => (
                      <li key={`${project.name}-${point}`}>{point}</li>
                    ))}
                  </ul>
                )}
                <div className="project-meta">Updated {formatProjectDate(project.pushed_at)}</div>
                <div className="project-links">
                  <a href={project.html_url} target="_blank" rel="noreferrer" className="project-link">
                    <svg style={{ width: 12, height: 12, stroke: "currentColor", fill: "none" }} viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                    View Repo
                  </a>
                  {project.homepage && (
                    <a href={project.homepage} target="_blank" rel="noreferrer" className="project-link project-link-live">
                      <svg style={{ width: 12, height: 12, stroke: "currentColor", fill: "none" }} viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                      Live Demo
                    </a>
                  )}
                </div>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
        <Reveal3D className="projects-footer">
          <a href={`https://github.com/${githubUsername}`} target="_blank" rel="noreferrer" className="btn-outline">
            <svg style={{ width: 16, height: 16, stroke: "currentColor", fill: "none" }} viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
            View All {projectCount} Repositories
          </a>
        </Reveal3D>
      </AnimatedSection>

      {/* CLIENT WORK */}
      <AnimatedSection id="client-work">
        <Reveal3D>
          <div className="section-kicker">// Live Websites Delivered</div>
          <h2 className="section-title">Client Work</h2>
          <div className="section-divider" />
          <p className="section-desc">
            19 live websites delivered across diverse industries — from legal platforms and e-commerce to education, events, HR systems, and technology companies. Each built and deployed under Worexa Technologies.
          </p>
        </Reveal3D>

        <Reveal3D delay={0.1} className="client-stats-row">
          <div>
            <div className="client-stat-num">19</div>
            <div className="client-stat-label">Live Sites Delivered</div>
          </div>
          <div>
            <div className="client-stat-num">8+</div>
            <div className="client-stat-label">Industry Verticals</div>
          </div>
          <div>
            <div className="client-stat-num">100%</div>
            <div className="client-stat-label">Client-Facing Deployments</div>
          </div>
        </Reveal3D>

        <div className="client-grid">
          {clientProjects.map((p, i) => (
            <Reveal3D key={p.domain} delay={(i % 4) * 0.1}>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="client-card"
              >
                <div className="client-icon">{clientIcons[p.icon]}</div>
                <div className="client-info">
                  <div className="client-domain">{p.domain}</div>
                  <div className="client-cat">{p.cat}</div>
                </div>
                <svg className="client-arrow" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </a>
            </Reveal3D>
          ))}
        </div>
      </AnimatedSection>

      {/* CONTACT */}
      <AnimatedSection id="contact">
        <Reveal3D>
          <div className="section-kicker">// Let's Connect</div>
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-divider" />
        </Reveal3D>
        <div className="contact-wrapper">
          <div>
            <Reveal3D>
              <p className="contact-copy">
                I'm currently open to new opportunities — whether it's a full-time role, contract position, or collaborative project. If you have something in mind or just want to say hello, feel free to reach out.
              </p>
            </Reveal3D>
            <div className="contact-links-col">
              {[
                { href: "mailto:venkateshkolakatla94@gmail.com", label: "venkateshkolakatla94@gmail.com", icon: <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg> },
                { href: "tel:+919182483997", label: "+91 9182483997", icon: <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg> },
                { href: "https://linkedin.com/in/k-venkatesh-b3b499235", label: "linkedin.com/in/k-venkatesh-b3b499235", target: "_blank", icon: <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg> },
                { href: "https://github.com/venki11555", label: "github.com/venki11555", target: "_blank", icon: <svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg> },
              ].map(({ href, label, icon, target }, i) => (
                <Reveal3D key={href} delay={i * 0.1}>
                  <a href={href} target={target} rel={target ? "noreferrer" : undefined} className="contact-link-row">
                    {icon}
                    {label}
                  </a>
                </Reveal3D>
              ))}
            </div>
          </div>
          
          <Reveal3D delay={0.2}>
            <TiltCard className="contact-panel">
              <div className="avail-banner">
                <span className="avail-banner-dot" />
                Currently Available
              </div>
              <div className="panel-title">Ready to Contribute</div>
              <p className="panel-sub">
                I bring strong frontend skills, full-stack awareness, and a genuine enthusiasm for building products that work well and look great.
              </p>
              <div className="panel-location">
                <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                Tirupati, Andhra Pradesh, India — Open to Remote
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-faint)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Current Focus</div>
              <ul className="current-focus">
                {currentFocus.map(f => (
                  <li key={f} className="focus-item">
                    <span className="focus-dot" />
                    {f}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal3D>
        </div>
      </AnimatedSection>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">&lt;/&gt; Venkatesh</div>
        <div className="footer-copy">© 2026 Kolakatla Venkatesh. Built with React.js</div>
        <div className="footer-links">
          <a href="https://github.com/venki11555" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/k-venkatesh-b3b499235" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:venkateshkolakatla94@gmail.com">Email</a>
        </div>
      </footer>
    </>
  );
}
