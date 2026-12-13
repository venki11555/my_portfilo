export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'Data & ML';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  summary: string;
  details: string[];
  tech: string[];
  /**
   * Drop an image into `/public/projects/<name>.png` and set `imageUrl: '/projects/<name>.png'`
   * to replace the built-in mock UI preview card.
   */
  imageUrl?: string;
  /** Live production URL if publicly accessible */
  liveUrl?: string;
  /** Google Play Store URL if published */
  playStoreUrl?: string;
  /** Optional repository URL */
  repoUrl?: string;
  /** Visual accent for the mock UI thumbnail */
  accent: 'indigo' | 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose';
  /** Mock UI layout hint for placeholder preview */
  mockType: 'matrimony' | 'erp' | 'analytics' | 'hr' | 'care' | '3d' | 'realestate' | 'media' | 'ml';
  statusNote?: string;
}

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'Frontend',
  'Data & ML',
];

export const projects: ProjectItem[] = [
  {
    id: 'my-dear-partner',
    title: 'My Dear Partner',
    subtitle: 'Matrimony Platform',
    category: 'Full-Stack',
    featured: true,
    summary:
      'End-to-end matrimony web platform featuring structured profile registration, multi-criteria discovery & filtering, matching workflows, and JWT authentication.',
    details: [
      'Built multi-step profile onboarding and verification flows backed by normalized PostgreSQL schemas.',
      'Implemented preference-based profile filtering, match suggestions, and role-based JWT authentication.',
      'Prepared production launch documentation including Terms of Service and Privacy Policy pages.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT'],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.mydearpartner&pcampaignid=web_share',
    accent: 'rose',
    mockType: 'matrimony',
    statusNote: 'Live on Google Play',
  },
  {
    id: 'volpehub',
    title: 'VolpeHub',
    subtitle: 'School ERP & LMS',
    category: 'Full-Stack',
    featured: true,
    summary:
      'Production school management & learning platform serving staff, students, and administrators with role-specific dashboards and academic workflows.',
    details: [
      'Engineered administrative and academic modules for attendance, scheduling, student records, and role-based access.',
      'Designed PostgreSQL relational models and Express/Node.js APIs for fast, consistent dashboard queries.',
      'Deployed and maintained in production at volpehub.in with Nginx, PM2, and SSL, plus mobile app on Google Play.',
    ],
    tech: ['React.js', 'Node.js', 'PostgreSQL', 'Nginx', 'PM2'],
    liveUrl: 'https://volpehub.in',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=in.volpehub&pcampaignid=web_share',
    accent: 'indigo',
    mockType: 'erp',
  },
  {
    id: 'c-trace',
    title: 'C-Trace',
    subtitle: 'Forensic Call-Record Analysis Dashboard',
    category: 'Full-Stack',
    featured: true,
    summary:
      'Interactive analytics dashboard transforming structured call-detail records into geospatial map plots and visual frequency timelines.',
    details: [
      'Integrated Leaflet maps to plot tower locations, movement corridors, and geographic clusters.',
      'Built Chart.js visualisations for call frequency, peak activity windows, and contact networks.',
      'Streamlined structured record ingestion and filtering via Node.js APIs.',
    ],
    tech: ['React.js', 'Node.js', 'Leaflet', 'Chart.js'],
    accent: 'cyan',
    mockType: 'analytics',
    statusNote: 'Internal / Client Deployment (placeholder)',
  },
  {
    id: 'hr-offer-letter',
    title: 'HR Offer-Letter Management System',
    subtitle: 'Automated Document & Email Workflow',
    category: 'Full-Stack',
    featured: true,
    summary:
      'Authenticated HR portal automating offer-letter generation, branded PDF rendering, and direct candidate email delivery.',
    details: [
      'Implemented JWT-protected HR access for creating, previewing, and issuing offer letters.',
      'Automated structured PDF generation from candidate compensation and role templates.',
      'Added integrated email dispatch with status tracking to replace manual document handling.',
    ],
    tech: ['React.js', 'Node.js', 'JWT', 'PDF Generation'],
    accent: 'emerald',
    mockType: 'hr',
    statusNote: 'Enterprise Workflow (placeholder)',
  },
  {
    id: 'appuge',
    title: 'Appuge',
    subtitle: 'Childcare & Pediatric Care Platform',
    category: 'Full-Stack',
    featured: true,
    summary:
      'Multi-application platform connecting families, nannies, and pediatric doctors on top of a shared Django REST Framework backend.',
    details: [
      'Powered multiple dedicated mobile client apps through unified, versioned Django REST APIs.',
      'Modeled role-specific workflows for parent bookings, caregiver availability, and pediatric consultations.',
      'Ensured clean API contracts and permission boundaries across user roles.',
    ],
    tech: ['Django REST Framework', 'Python', 'REST APIs', 'Mobile Apps'],
    accent: 'violet',
    mockType: 'care',
    statusNote: 'Multi-App Backend (placeholder)',
  },
  // Additional smaller grid projects
  {
    id: '3d-wedding',
    title: '3D Wedding Invitation Website',
    subtitle: 'Interactive Three.js & Parallax Experience',
    category: 'Frontend',
    featured: false,
    summary:
      'Bespoke interactive wedding invitation combining Three.js 3D scenes with smooth scroll-driven parallax storytelling.',
    details: [
      'Crafted lightweight 3D ambient accents and layered parallax sections tuned for mobile and desktop viewports.',
      'Focused on smooth frame rates and celebratory typography.',
    ],
    tech: ['Three.js', 'React', 'Parallax', 'CSS3'],
    accent: 'amber',
    mockType: '3d',
  },
  {
    id: 'suraksha-builders',
    title: 'Suraksha Builders and Developers',
    subtitle: 'Responsive Real-Estate Website',
    category: 'Frontend',
    featured: false,
    summary:
      'Modern, mobile-first real-estate showcase highlighting residential projects, floor plans, and inquiry workflows.',
    details: [
      'Designed clean property listing cards, location highlights, and responsive navigation.',
      'Built for fast static delivery and clear lead capture.',
    ],
    tech: ['React.js', 'Responsive UI', 'Tailwind CSS'],
    accent: 'indigo',
    mockType: 'realestate',
  },
  {
    id: 'karnataka-suman-tv',
    title: 'Karnataka Suman TV Platform',
    subtitle: 'Media-Focused Browsing UI',
    category: 'Frontend',
    featured: false,
    summary:
      'Content-first media browsing interface structured for regional video categories, featured streams, and quick discovery.',
    details: [
      'Built category-driven media grids and responsive playback/detail layouts.',
      'Prioritized fast visual scanning and clean mobile ergonomics.',
    ],
    tech: ['React.js', 'JavaScript', 'Responsive UI'],
    accent: 'rose',
    mockType: 'media',
  },
  {
    id: 'used-car-price-prediction',
    title: 'Used Car Price Prediction',
    subtitle: 'Supervised ML Regression Pipeline',
    category: 'Data & ML',
    featured: false,
    summary:
      'End-to-end machine learning pipeline predicting used vehicle resale prices with 85% reported accuracy.',
    details: [
      'Performed data cleaning, outlier handling, and feature engineering on vehicle attributes.',
      'Trained and evaluated scikit-learn regression models with hyperparameter tuning, achieving 85% reported accuracy.',
    ],
    tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    accent: 'cyan',
    mockType: 'ml',
  },
];
