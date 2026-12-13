export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  type: string;
  highlights: string[];
  stack?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'worexa',
    company: 'Worexa Technologies',
    role: 'Senior Web & Application Developer',
    period: 'Mar 2026 – Dec 2026',
    location: 'Bengaluru, India',
    type: 'Full-Time',
    highlights: [
      'Led end-to-end development of web and application products, converting business requirements into technical plans, user interfaces, backend services, and production releases.',
      'Designed and implemented React.js frontends and Node.js/Express REST APIs, including PostgreSQL data models, JWT authentication, and role-based access controls.',
      'Delivered five business applications across matrimony, school management, forensic analytics, personal safety, and HR document automation.',
      'Built workflows such as profile registration, role-specific dashboards, data visualisation, automated PDF generation, and email delivery.',
      'Managed VPS deployments using Nginx, PM2, and SSL; supported release coordination, maintenance, and client handover.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Nginx', 'PM2'],
  },
  {
    id: 'infiny',
    company: 'Infiny Global Pvt. Ltd.',
    role: 'Frontend Developer',
    period: 'Feb 2025 – Jan 2026',
    type: 'Full-Time',
    highlights: [
      'Developed reusable frontend components for banking-oriented applications with emphasis on consistent layouts, responsive behaviour, and usability.',
      'Integrated data-driven UIs with backend APIs and collaborated with backend developers on application workflows.',
      'Refined existing screens and shared UI patterns to improve consistency across customer-facing modules.',
    ],
    stack: ['React.js', 'JavaScript', 'REST APIs', 'Responsive UI'],
  },
  {
    id: 'besant',
    company: 'Besant Technologies',
    role: 'Full Stack Developer Intern',
    period: '2024',
    type: 'Internship',
    highlights: [
      'Built practice full-stack apps using React.js and Django, including REST API development and integration; responsive interfaces with Bootstrap.',
    ],
    stack: ['React.js', 'Django', 'Bootstrap', 'REST API'],
  },
  {
    id: 'sunsquare',
    company: 'Sun Square Technologies',
    role: 'AI Intern',
    period: '2023',
    type: 'Internship',
    highlights: [
      'Python ML workflows: preprocessing, feature engineering, model training, evaluation, and hyperparameter tuning on business datasets.',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn'],
  },
];
