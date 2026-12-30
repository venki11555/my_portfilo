import type { StackLayerId } from './layers';

export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  featured: boolean;
  layers: StackLayerId[];
  problem: string;
  built: string[];
  stack: string[];
  liveUrl?: string;
  playStoreUrl?: string;
  repoUrl?: string;
  /** 'synthetic' renders a clean synthetic Leaflet/Chart.js-style visual for C-Trace */
  visualKind: 'screenshot-todo' | 'synthetic-cdr';
  screenshotTodo?: string;
  statusNote?: string;
}

export const projects: ProjectEntry[] = [
  {
    id: 'my-dear-partner',
    index: '01',
    title: 'My Dear Partner',
    subtitle: 'Matrimony platform (Web, Android & iOS)',
    featured: true,
    layers: ['interface', 'api', 'data', 'deploy'],
    problem:
      'Needed an end-to-end matrimony platform supporting structured onboarding, preference-based discovery, and reliable mobile + web access.',
    built: [
      'Led development across the React frontend, Express REST API layer, and PostgreSQL data model.',
      'Implemented registration, profile discovery and filtering, matching workflows, and JWT-based authentication.',
      'Prepared product launch materials, including Terms of Service and Privacy Policy documentation.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT'],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.mydearpartner&pcampaignid=web_share',
    visualKind: 'screenshot-todo',
    screenshotTodo: 'TODO: Add My Dear Partner screenshot to public/projects/my-dear-partner.png',
    statusNote: 'Live on Google Play',
  },
  {
    id: 'appuge',
    index: '02',
    title: 'Appuge',
    subtitle: 'Childcare & pediatric care platform (Family, Nanny & Doctor apps)',
    featured: true,
    layers: ['interface', 'api', 'data'],
    problem:
      'Coordinating families, nannies, and pediatric doctors required separate role-specific apps backed by one shared, consistent API.',
    built: [
      'Contributing to a multi-application platform for families, nannies, and doctors backed by a shared Django REST API.',
      'Structured shared API contracts and role boundaries across the three client workflows.',
    ],
    stack: ['Django REST Framework', 'Python', 'REST APIs', 'Mobile Apps'],
    visualKind: 'screenshot-todo',
    screenshotTodo: 'TODO: Add Appuge screenshot & links to public/projects/appuge.png',
    statusNote: 'TODO: Add live / repo URL',
  },
  {
    id: 'c-trace',
    index: '03',
    title: 'C-Trace',
    subtitle: 'Call record analysis dashboard (Synthetic data only)',
    featured: true,
    layers: ['interface', 'api', 'data'],
    problem:
      'Structured call-detail records are difficult to inspect in raw tables; teams needed fast geospatial and frequency views.',
    built: [
      'Built an analytics dashboard using map-based (Leaflet) and chart-based (Chart.js) visualisations to present structured call-record data.',
      'All previews shown here use synthetic sample data only — no real records.',
    ],
    stack: ['React.js', 'Node.js', 'Leaflet', 'Chart.js'],
    visualKind: 'synthetic-cdr',
    statusNote: 'Shown with synthetic data only',
  },
  {
    id: 'volpehub',
    index: '04',
    title: 'VolpeHub',
    subtitle: 'School ERP and LMS',
    featured: false,
    layers: ['interface', 'api', 'data', 'deploy'],
    problem:
      'Schools needed unified administrative and academic workflows for staff, students, and administrators.',
    built: [
      'Led development of a school management platform across web, Android, and iOS.',
      'Designed data-driven dashboards and PostgreSQL structures, and supported production deployment with Nginx and PM2.',
    ],
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'Nginx', 'PM2'],
    liveUrl: 'https://httpsvolpehub.com/',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=in.volpehub&pcampaignid=web_share',
    visualKind: 'screenshot-todo',
  },
  {
    id: 'hr-offer-letter',
    index: '05',
    title: 'HR Offer-Letter System',
    subtitle: 'PDF generation, email delivery, employee management, JWT login',
    featured: false,
    layers: ['interface', 'api', 'deploy'],
    problem: 'Manual offer-letter creation and emailing slowed down HR operations.',
    built: [
      'Developed an HR workflow for managing offer letters, including authenticated JWT access, employee management, automated PDF generation, and email delivery.',
    ],
    stack: ['React.js', 'Node.js', 'JWT', 'PDF Generation'],
    visualKind: 'screenshot-todo',
  },
  {
    id: 'musicverse',
    index: '06',
    title: 'MusicVerse',
    subtitle: 'Music streaming web app',
    featured: false,
    layers: ['interface'],
    problem: 'A web application for browsing and streaming music in the browser.',
    built: [
      'Built the MusicVerse music streaming web app. (TODO: Confirm full tech stack and add repository/demo link.)',
    ],
    stack: ['TODO: Confirm stack'],
    visualKind: 'screenshot-todo',
  },
  {
    id: '3d-wedding',
    index: '07',
    title: '3D Wedding Invitation',
    subtitle: 'Three.js & parallax experience',
    featured: false,
    layers: ['interface'],
    problem: 'An interactive digital invitation designed to feel memorable across desktop and mobile.',
    built: ['Built a 3D wedding invitation website using Three.js and scroll-driven parallax.'],
    stack: ['Three.js', 'Parallax', 'CSS3'],
    visualKind: 'screenshot-todo',
  },
  {
    id: 'suraksha-builders',
    index: '08',
    title: 'Suraksha Builders & Developers',
    subtitle: 'Responsive real-estate website',
    featured: false,
    layers: ['interface'],
    problem: 'Showcase residential projects, floor plans, and inquiry workflows on mobile and desktop.',
    built: ['Built a responsive real-estate website for Suraksha Builders and Developers.'],
    stack: ['React.js', 'Tailwind CSS', 'Responsive UI'],
    visualKind: 'screenshot-todo',
  },
  {
    id: 'karnataka-suman-tv',
    index: '09',
    title: 'Karnataka Suman TV Platform',
    subtitle: 'Media browsing web platform',
    featured: false,
    layers: ['interface'],
    problem: 'Organize regional video categories and featured streams for quick discovery.',
    built: ['Built a media-focused browsing interface structured for regional video discovery.'],
    stack: ['React.js', 'JavaScript', 'Responsive UI'],
    visualKind: 'screenshot-todo',
  },
  {
    id: 'used-car-price',
    index: '10',
    title: 'Used Car Price Prediction',
    subtitle: 'Supervised ML regression pipeline',
    featured: false,
    layers: ['data'],
    problem: 'Estimate used vehicle resale prices from historical vehicle attributes.',
    built: [
      'Built a Python & scikit-learn regression pipeline with preprocessing and evaluation (reported model accuracy of 85% from resume).',
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    visualKind: 'screenshot-todo',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const compactProjects = projects.filter((p) => !p.featured);
