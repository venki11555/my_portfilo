export type StackLayerId = 'interface' | 'api' | 'data' | 'deploy';

export interface StackLayer {
  id: StackLayerId;
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  tech: string[];
  projectIds: string[];
}

export const stackLayers: StackLayer[] = [
  {
    id: 'interface',
    index: '01',
    title: 'Interface',
    eyebrow: 'Browser & phone screens',
    description:
      'Responsive web and mobile interfaces crafted for clarity, speed, and consistent workflows across desktop, Android, and iOS.',
    tech: ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'React Native'],
    projectIds: ['my-dear-partner', 'appuge', 'c-trace', 'volpehub', 'hr-offer-letter', 'musicverse', '3d-wedding'],
  },
  {
    id: 'api',
    index: '02',
    title: 'API',
    eyebrow: 'Routing nodes',
    description:
      'REST services with JWT authentication, role-based access control, clean contracts for mobile clients, and thorough Postman diagnostics.',
    tech: ['Node.js', 'Express.js', 'Django REST', 'Postman'],
    projectIds: ['my-dear-partner', 'appuge', 'c-trace', 'volpehub', 'hr-offer-letter'],
  },
  {
    id: 'data',
    index: '03',
    title: 'Data',
    eyebrow: 'Table blocks',
    description:
      'Relational schema design in PostgreSQL and Python-based data preprocessing, analysis, and machine learning workflows.',
    tech: ['PostgreSQL', 'SQL', 'Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    projectIds: ['my-dear-partner', 'volpehub', 'c-trace', 'appuge'],
  },
  {
    id: 'deploy',
    index: '04',
    title: 'Deploy',
    eyebrow: 'Server rack',
    description:
      'Production VPS operations with Nginx reverse proxies, PM2 process management, SSL maintenance, and versioned Git releases.',
    tech: ['Nginx', 'PM2', 'VPS', 'Git', 'GitHub'],
    projectIds: ['volpehub', 'my-dear-partner', 'hr-offer-letter'],
  },
];
