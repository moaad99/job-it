import type { Job, Company, WorkMode, JobType, ExperienceLevel } from '@/types';

const companies: Company[] = [
  {
    id: 'c1',
    name: 'TechCorp Inc',
    industry: 'Software',
    size: '1000-5000',
    description: 'Leading enterprise software company',
    location: 'San Francisco, CA',
    website: 'https://techcorp.com',
  },
  {
    id: 'c2',
    name: 'StartupXYZ',
    industry: 'Fintech',
    size: '50-200',
    description: 'Innovative fintech startup',
    location: 'New York, NY',
    website: 'https://startupxyz.com',
  },
  {
    id: 'c3',
    name: 'CloudNine',
    industry: 'Cloud Computing',
    size: '500-1000',
    description: 'Cloud infrastructure provider',
    location: 'Seattle, WA',
    website: 'https://cloudnine.io',
  },
  {
    id: 'c4',
    name: 'DataFlow',
    industry: 'Data Analytics',
    size: '200-500',
    description: 'AI and data analytics platform',
    location: 'Austin, TX',
    website: 'https://dataflow.ai',
  },
  {
    id: 'c5',
    name: 'DevStudio',
    industry: 'Software',
    size: '10-50',
    description: 'Creative software agency',
    location: 'Los Angeles, CA',
    website: 'https://devstudio.io',
  },
  {
    id: 'c6',
    name: 'SecureNet',
    industry: 'Cybersecurity',
    size: '500-1000',
    description: 'Enterprise security solutions',
    location: 'Boston, MA',
    website: 'https://securenet.com',
  },
  {
    id: 'c7',
    name: 'MobileFirst',
    industry: 'Mobile',
    size: '100-500',
    description: 'Mobile app development',
    location: 'Chicago, IL',
    website: 'https://mobilefirst.co',
  },
  {
    id: 'c8',
    name: 'AI Ventures',
    industry: 'Artificial Intelligence',
    size: '50-200',
    description: 'AI research and products',
    location: 'San Francisco, CA',
    website: 'https://aiventures.com',
  },
];

const technologies = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'Angular',
  'Vue.js',
  'AWS',
  'Kubernetes',
  'GraphQL',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'Go',
  'Java',
  'Rust',
];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomItems<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function randomSalary(min: number, max: number): { min: number; max: number } {
  const base = Math.floor(Math.random() * (max - min + 1)) + min;
  const range = Math.floor(base * 0.2);
  return {
    min: Math.max(min, base - range),
    max: Math.min(max, base + range),
  };
}

const cityCoords: Record<string, { lat: number; lng: number }> = {
  'San Francisco, CA': { lat: 37.7749, lng: -122.4194 },
  'New York, NY': { lat: 40.7128, lng: -74.006 },
  'Seattle, WA': { lat: 47.6062, lng: -122.3321 },
  'Austin, TX': { lat: 30.2672, lng: -97.7431 },
  'Los Angeles, CA': { lat: 34.0522, lng: -118.2437 },
  'Boston, MA': { lat: 42.3601, lng: -71.0589 },
  'Chicago, IL': { lat: 41.8781, lng: -87.6298 },
  'Denver, CO': { lat: 39.7392, lng: -104.9903 },
  'Miami, FL': { lat: 25.7617, lng: -80.1918 },
  'Portland, OR': { lat: 45.5152, lng: -122.6784 },
};

const jobTitles = [
  'Senior React Developer',
  'Full Stack Engineer',
  'Frontend Developer',
  'Backend Engineer',
  'DevOps Engineer',
  'Data Engineer',
  'Machine Learning Engineer',
  'Product Manager',
  'UX Engineer',
  'Software Architect',
  'Mobile Developer',
  'Cloud Engineer',
  'Security Engineer',
  'QA Engineer',
  'Technical Lead',
];

function generateJobs(): Job[] {
  const jobs: Job[] = [];
  const workModes: WorkMode[] = ['remote', 'onsite', 'hybrid'];
  const jobTypes: JobType[] = ['full-time', 'contract', 'part-time'];
  const experienceLevels: ExperienceLevel[] = ['entry', 'mid', 'senior', 'lead'];

  for (let i = 0; i < 80; i++) {
    const company = randomItem(companies);
    const location = company.location;
    const coords = cityCoords[location] || {
      lat: 37 + Math.random() * 10,
      lng: -122 + Math.random() * 20,
    };

    const salaryRange = randomSalary(80000, 250000);
    const skills = randomItems(technologies, 4 + Math.floor(Math.random() * 4));

    jobs.push({
      id: `job-${i + 1}`,
      title: randomItem(jobTitles),
      company,
      location,
      coordinates: coords,
      workMode: randomItem(workModes),
      jobType: randomItem(jobTypes),
      experienceLevel: randomItem(experienceLevels),
      salaryMin: salaryRange.min,
      salaryMax: salaryRange.max,
      salaryPeriod: 'yearly',
      description: `We are looking for a talented professional to join our team. You will work on cutting-edge projects and collaborate with a diverse team of engineers.`,
      requirements: [
        'Bachelor\'s degree in Computer Science or related field',
        'Strong problem-solving skills',
        'Excellent communication abilities',
        'Team player with leadership potential',
      ],
      skills,
      benefits: [
        'Health insurance',
        '401(k) matching',
        'Remote work options',
        'Learning budget',
        'Flexible hours',
      ],
      postedAt: new Date(
        Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
      ).toISOString(),
      applicants: Math.floor(Math.random() * 150),
    });
  }

  return jobs;
}

export const MOCK_JOBS = generateJobs();
