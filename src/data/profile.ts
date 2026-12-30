export const profile = {
  name: 'Venkatesh Kolakatla',
  role: 'Senior Web & Application Developer, Full Stack',
  intro:
    'Full Stack Developer with nearly 2 years of experience building web applications and business platforms with React.js, Node.js and PostgreSQL — combining end-to-end delivery with hands-on VPS deployment, Nginx, PM2, and SSL operations.',
  location: 'Bengaluru, Karnataka, India',
  email: 'venkateshkolakatla94@gmail.com',
  phone: '+91 9182483997',
  github: 'https://github.com/venki11555',
  githubHandle: 'github.com/venki11555',
  linkedin: 'https://www.linkedin.com/in/venkatesh-kolakatla-b0895b400',
  // TODO: Place your resume PDF at public/resume.pdf to enable direct download
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  stats: [
    { label: 'Experience', value: '~2 yrs', note: 'Full Stack & Ops' },
    { label: 'Apps Delivered', value: '5+', note: 'Web, Android & iOS' },
    { label: 'FastAPI Cert', value: '100th', note: 'Percentile' },
    { label: 'DRF Cert', value: '98th', note: 'Percentile' },
  ],
  certificates: [
    { title: 'FastAPI', meta: '100th percentile' },
    { title: 'Django REST Framework', meta: '98th percentile' },
    { title: 'Django', meta: '95th percentile' },
    { title: 'Numerical Reasoning', meta: '92nd percentile' },
    { title: 'Cloud Computing', meta: 'NPTEL' },
    { title: 'Python for Data Science', meta: 'NPTEL' },
  ],
  itSupport: [
    {
      title: 'Client Handling',
      description: 'Managed client handover, onboarding walkthroughs, and coordinated technical issues end to end.',
    },
    {
      title: 'Troubleshooting',
      description: 'Resolved production application issues and used Postman for API testing, diagnostics, and verification.',
    },
    {
      title: 'Deployment',
      description: 'Managed VPS servers, Nginx reverse proxy configuration, PM2 process lifecycles, and release coordination.',
    },
    {
      title: 'SSL & Maintenance',
      description: 'Configured and maintained HTTPS SSL certificates with Certbot alongside ongoing production monitoring.',
    },
  ],
  skillGroups: [
    { label: 'Frontend', items: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'PWA', 'Three.js', 'React Native'] },
    { label: 'Backend & APIs', items: ['Node.js', 'Express.js', 'Django REST Framework', 'FastAPI', 'REST API Design', 'JWT Auth', 'RBAC'] },
    { label: 'Databases & Data', items: ['PostgreSQL', 'SQL', 'Relational Modelling', 'Python', 'Pandas', 'NumPy', 'Scikit-learn'] },
    { label: 'Server & Ops', items: ['VPS Deployment', 'Nginx', 'PM2', 'Certbot SSL', 'Git', 'GitHub', 'Netlify', 'Vercel'] },
    { label: 'IT Support', items: ['Postman API Testing', 'Production Troubleshooting', 'Client Handover', 'Release Coordination', 'Technical Issue Resolution'] },
  ],
  education: [
    {
      degree: 'B.Tech, Computer Science & Engineering',
      institution: 'JNTU Anantapur',
      period: '2020–2024',
      score: 'CGPA 7.8/10',
    },
    {
      degree: 'Intermediate (MPC)',
      institution: 'NRI Junior College, Tirupati',
      period: '2019–2020',
      score: 'Score: 7.8',
    },
  ],
};
