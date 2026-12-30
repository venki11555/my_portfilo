export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
}

export const experienceRoles: ExperienceRole[] = [
  {
    id: 'worexa',
    role: 'Senior Web & Application Developer',
    company: 'Worexa Technologies',
    period: 'Mar 2026 – Dec 2026',
    location: 'Bengaluru, India',
    highlights: [
      'Led end-to-end product development, turning business requirements into technical plans, user interfaces, backend services and production releases.',
      'Delivered five business applications across matrimony, school management, forensic analytics, personal safety and HR document automation.',
      'Delivered My Dear Partner and VolpeHub as web, Android and iOS applications.',
      'Built React.js frontends and Node.js/Express REST APIs with PostgreSQL, JWT authentication and role-based access control.',
      'Developed role-specific dashboards, data visualisation, automated PDF generation and email workflows.',
      'Managed client handover, production troubleshooting, Postman API testing, VPS servers, Nginx configuration, PM2 processes, and SSL certificates with Certbot.',
    ],
  },
  {
    id: 'infiny',
    role: 'Frontend Developer',
    company: 'Infiny Global Pvt Ltd',
    period: 'Feb 2025 – Jan 2026',
    highlights: [
      'Developed reusable frontend components for banking-oriented applications, focusing on consistent layouts, responsive behaviour and usability.',
      'Integrated data-driven interfaces with backend APIs and collaborated with backend developers on application workflows.',
      'Refined existing screens and shared UI patterns to improve consistency across customer-facing modules.',
    ],
  },
  {
    id: 'besant',
    role: 'Full Stack Developer Intern',
    company: 'Besant Technologies',
    period: '2024',
    highlights: [
      'Developed practice full-stack applications using React.js and Django, including REST API development and integration.',
      'Created responsive interfaces with Bootstrap and connected frontend forms and views to backend logic.',
    ],
  },
  {
    id: 'sun-square',
    role: 'AI Intern',
    company: 'Sun Square Technologies',
    period: '2023',
    highlights: [
      'Worked with Python ML workflows involving dataset preprocessing, feature engineering, model training and evaluation.',
      'Applied hyperparameter tuning and evaluated model performance on business datasets.',
    ],
  },
];
