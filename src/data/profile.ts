export interface SocialLink {
  label: string;
  href: string;
  type: 'github' | 'linkedin' | 'email';
  isPlaceholder?: boolean;
}

export interface StatItem {
  value: string;
  label: string;
}

export const profile = {
  name: 'Kolakatla Venkatesh',
  shortName: 'Venkatesh',
  initials: 'KV',
  location: 'Bengaluru, Karnataka, India',
  shortLocation: 'Bengaluru, Karnataka',
  email: 'venkateshkolakatla94@gmail.com',
  phone: '+91 9182483997',
  resumeUrl: './resume.pdf',
  roles: [
    'Full Stack Developer',
    'React & Node.js Engineer',
    'Web & Application Developer',
  ],
  tagline:
    'I turn business requirements into fast, scalable web products — from React interfaces to PostgreSQL-backed APIs and production deployment.',
  stats: [
    { value: '2+ Years', label: 'Experience' },
    { value: '5+ Apps', label: 'Production Delivered' },
    { value: 'Full-Stack', label: 'End-to-End Ownership' },
  ] as StatItem[],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/venki11555',
      type: 'github',
    },
    {
      label: 'LinkedIn',
      // Placeholder: update with your exact LinkedIn profile URL
      href: 'https://www.linkedin.com/in/kolakatla-venkatesh',
      type: 'linkedin',
      isPlaceholder: true,
    },
    {
      label: 'Email',
      href: 'mailto:venkateshkolakatla94@gmail.com',
      type: 'email',
    },
  ] as SocialLink[],
  about: {
    paragraphs: [
      'Software Engineer with 2+ years of experience developing and delivering web applications and business platforms across full-stack and frontend environments. Hands-on with React.js, JavaScript, TypeScript, Node.js, Express.js, PostgreSQL, REST API integration, authentication, and production deployment.',
      'At Worexa Technologies, I led end-to-end delivery of multiple client and product applications — including a matrimony platform, school ERP, analytics dashboard, and HR document workflow — taking ownership from requirement breakdown and schema design to VPS release.',
    ],
    coreStrengths: [
      'Full-stack feature delivery',
      'Frontend engineering',
      'REST API integration',
      'Database design',
      'Application architecture',
      'Production deployment',
      'Cross-functional collaboration',
      'Technical problem solving',
    ],
  },
};

export const navSections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
