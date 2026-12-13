# Kolakatla Venkatesh — Personal Portfolio

A modern, dark-first personal portfolio website built with **Vite**, **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and a lazy-loaded **Three.js** hero accent.

## Features
- **Dark-first theme with in-memory light-mode toggle** (respects `prefers-color-scheme` on initial load).
- **Sticky translucent navbar** with `IntersectionObserver` active-section highlighting and mobile drawer.
- **Lazy-loaded Three.js hero accent** that degrades gracefully on mobile viewports and when `prefers-reduced-motion` is enabled.
- **Filterable Projects showcase** (`All`, `Full-Stack`, `Frontend`, `Data & ML`) with subtle hover tilt cards, mock-UI thumbnails, and an accessible detail modal.
- **Data-driven architecture**: all copy, skills, experience, projects, education, and certifications live in `/src/data/*.ts`.
- **SEO & Accessibility**: semantic HTML5 landmarks, skip-to-content link, Open Graph / Twitter meta tags, JSON-LD `Person` schema, and keyboard-accessible modals/controls.

---

## Local Setup

> **Note (Windows PowerShell):** If `npm` is blocked by execution policy, use `npm.cmd` instead.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Type-check and build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Editing Content

All portfolio content is stored in typed TypeScript files under `src/data/`:
- `src/data/profile.ts` — Name, roles, tagline, stats, social links, About bio, Core Strengths, and Contact details.
- `src/data/skills.ts` — Skill categories and tag chips.
- `src/data/experience.ts` — Timeline roles, dates, highlights, and tech stacks.
- `src/data/projects.ts` — Featured and additional projects, categories, live URLs, and mock-UI types.
- `src/data/education.ts` — Degrees and NPTEL certifications.

### Adding Your Resume
Place your PDF resume at `public/resume.pdf` (the Hero "Download Resume" button links to `/resume.pdf`).

### Adding Project Screenshots
1. Save your screenshot in `public/projects/`, e.g. `public/projects/volpehub.png`.
2. Open `src/data/projects.ts` and add `imageUrl: '/projects/volpehub.png'` (or `./projects/volpehub.png` if deploying to a subpath) to the project entry.
3. The built-in mock-UI thumbnail will automatically be replaced by your image.

### PHP Contact Form Backend (Gmail SMTP)
The contact form in `src/components/Contact.tsx` submits to `/api/contact.php` (`public/api/contact.php`), which sends emails directly to your Gmail inbox via TLS SMTP (`smtp.gmail.com:587`) using a Gmail App Password — no Composer packages required.

1. **Configuration**: `public/api/config.php` (gitignored) holds `smtp_user`, `smtp_pass` (your 16-char Gmail App Password), and `to_email`. Use `public/api/config.example.php` as a template on new servers, or set `SMTP_USER` / `SMTP_PASS` / `MAIL_TO` environment variables.
2. **Local Testing**: Run a local PHP server alongside Vite (`vite.config.ts` proxies `/api` to `localhost:8000`):
   ```bash
   php -S localhost:8000 -t public
   ```
3. **Production (VPS / cPanel / Nginx + PHP-FPM)**: Deploy the `dist/` folder (which includes `dist/api/contact.php`) and ensure PHP (`openssl` extension enabled) executes `.php` files under `/api/`. Keep `config.php` private and never commit it to Git.

---

## Deployment

### Vercel
A `vercel.json` config is included.
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite** (`npm run build`, output directory `dist`). Deploy.

### Netlify
A `netlify.toml` config is included.
1. Push this repository to GitHub.
2. Create a new site from Git in [Netlify](https://app.netlify.com/).
3. Build command: `npm run build`, publish directory: `dist`. Deploy.

### GitHub Pages
`vite.config.ts` reads `VITE_BASE_PATH` (default `/`).
- For a **user/organization site** (`https://<username>.github.io/`), build with the default base `/`:
  ```bash
  npm run build
  ```
- For a **project site** (`https://<username>.github.io/<repo-name>/`), set `VITE_BASE_PATH`:
  ```bash
  VITE_BASE_PATH=/my_portfilo/ npm run build
  ```
  (On Windows PowerShell: `$env:VITE_BASE_PATH="/my_portfilo/"; npm.cmd run build`)

You can then deploy the `dist/` folder using GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`) or `gh-pages`.
