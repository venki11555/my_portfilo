export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: 'Layout' | 'Server' | 'Database' | 'Code2' | 'Wrench' | 'BrainCircuit';
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Accessible, responsive interfaces and interactive web experiences.',
    iconName: 'Layout',
    skills: [
      'React.js',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive UI',
      'PWA',
      'Three.js',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Secure REST services, authentication, and role-based workflows.',
    iconName: 'Server',
    skills: [
      'Node.js',
      'Express.js',
      'Django REST Framework',
      'FastAPI',
      'REST API design & integration',
      'JWT authentication',
      'Role-based access control',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Normalized relational schemas and reliable query structures.',
    iconName: 'Database',
    skills: [
      'PostgreSQL',
      'SQL',
      'Relational data modelling',
      'Schema design',
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming languages across web, backend, and ML.',
    iconName: 'Code2',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java'],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    description: 'Version control, API testing, VPS hosting, and cloud shipping.',
    iconName: 'Wrench',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'Nginx',
      'PM2',
      'Certbot/SSL',
      'VPS deployment',
      'Netlify',
      'Vercel',
    ],
  },
  {
    id: 'data-ml',
    title: 'Data & ML',
    description: 'Data preparation, feature engineering, and model evaluation.',
    iconName: 'BrainCircuit',
    skills: [
      'Pandas',
      'NumPy',
      'scikit-learn',
      'Data preprocessing',
      'Model evaluation',
    ],
  },
];
