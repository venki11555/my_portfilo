export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  provider: string;
  badge?: string;
}

export const educationList: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'JNTU Anantapur',
    period: '2020 – 2024',
    score: 'CGPA 7.8 / 10',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (MPC)',
    institution: 'NRI Junior College, Tirupati',
    period: '2019 – 2020',
  },
  {
    id: 'school',
    degree: 'Secondary Schooling',
    institution: 'Sri Chaitanya Children Academy',
    period: '2018',
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'fastapi',
    title: 'FastAPI',
    provider: 'NPTEL',
    badge: '100th Percentile',
  },
  {
    id: 'drf',
    title: 'Django REST Framework',
    provider: 'NPTEL',
    badge: '98th Percentile',
  },
  {
    id: 'django',
    title: 'Django',
    provider: 'NPTEL',
    badge: '95th Percentile',
  },
  {
    id: 'numerical-reasoning',
    title: 'Numerical Reasoning',
    provider: 'NPTEL',
    badge: '92nd Percentile',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    provider: 'NPTEL',
  },
  {
    id: 'python-ds',
    title: 'Python for Data Science',
    provider: 'NPTEL',
  },
];
