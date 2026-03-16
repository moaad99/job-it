import type { Job, JobSearchFilters, SalaryEstimate, ExperienceLevel } from '@/types';
import { MOCK_JOBS } from '@/data/mock-jobs';
import { calculateDistance } from '@/lib/utils';

const SALARY_MULTIPLIERS: Record<ExperienceLevel, { min: number; max: number }> = {
  entry: { min: 0.6, max: 0.85 },
  mid: { min: 0.85, max: 1.15 },
  senior: { min: 1.15, max: 1.5 },
  lead: { min: 1.4, max: 1.8 },
  executive: { min: 1.8, max: 2.5 },
};

const BASE_SALARIES: Record<string, number> = {
  'Senior React Developer': 145000,
  'Full Stack Engineer': 135000,
  'Frontend Developer': 125000,
  'Backend Engineer': 130000,
  'DevOps Engineer': 140000,
  'Data Engineer': 135000,
  'Machine Learning Engineer': 165000,
  'Product Manager': 140000,
  'UX Engineer': 120000,
  'Software Architect': 160000,
  'Mobile Developer': 130000,
  'Cloud Engineer': 145000,
  'Security Engineer': 150000,
  'QA Engineer': 95000,
  'Technical Lead': 155000,
};

const LOCATION_MULTIPLIERS: Record<string, number> = {
  'San Francisco, CA': 1.25,
  'New York, NY': 1.2,
  'Seattle, WA': 1.15,
  'Boston, MA': 1.12,
  'Los Angeles, CA': 1.1,
  'Austin, TX': 1.0,
  'Chicago, IL': 1.0,
  'Denver, CO': 1.02,
  'Miami, FL': 0.95,
  'Portland, OR': 1.05,
};

export async function searchJobs(filters: JobSearchFilters): Promise<Job[]> {
  await new Promise((r) => setTimeout(r, 300));

  let results = [...MOCK_JOBS];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.company.name.toLowerCase().includes(q) ||
        j.skills.some((s) => s.toLowerCase().includes(q)) ||
        j.location.toLowerCase().includes(q)
    );
  }

  if (filters.title) {
    const t = filters.title.toLowerCase();
    results = results.filter((j) => j.title.toLowerCase().includes(t));
  }

  if (filters.company) {
    const c = filters.company.toLowerCase();
    results = results.filter((j) => j.company.name.toLowerCase().includes(c));
  }

  if (filters.technology) {
    const tech = filters.technology.toLowerCase();
    results = results.filter((j) =>
      j.skills.some((s) => s.toLowerCase().includes(tech))
    );
  }

  if (filters.location) {
    const loc = filters.location.toLowerCase();
    results = results.filter((j) => j.location.toLowerCase().includes(loc));
  }

  if (filters.workMode) {
    results = results.filter((j) => j.workMode === filters.workMode);
  }

  if (filters.jobType) {
    results = results.filter((j) => j.jobType === filters.jobType);
  }

  if (filters.experienceLevel) {
    results = results.filter((j) => j.experienceLevel === filters.experienceLevel);
  }

  if (filters.salaryMin) {
    results = results.filter((j) => (j.salaryMax ?? 0) >= filters.salaryMin!);
  }

  if (filters.salaryMax) {
    results = results.filter((j) => (j.salaryMin ?? Infinity) <= filters.salaryMax!);
  }

  return results;
}

export async function getJobById(id: string): Promise<Job | null> {
  await new Promise((r) => setTimeout(r, 150));
  return MOCK_JOBS.find((j) => j.id === id) ?? null;
}

export async function getSimilarJobs(job: Job, limit = 5): Promise<Job[]> {
  await new Promise((r) => setTimeout(r, 200));
  const sharedSkills = new Set(job.skills);
  const scored = MOCK_JOBS.filter((j) => j.id !== job.id).map((j) => {
    const match = j.skills.filter((s) => sharedSkills.has(s)).length;
    return { job: j, score: match };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.job);
}

export async function getJobsNearLocation(
  lat: number,
  lng: number,
  radiusKm = 100
): Promise<(Job & { distance: number })[]> {
  await new Promise((r) => setTimeout(r, 300));
  const withDistance = MOCK_JOBS.filter((j) => j.coordinates).map((j) => ({
    ...j,
    distance: calculateDistance(
      lat,
      lng,
      j.coordinates!.lat,
      j.coordinates!.lng
    ),
  }));
  return withDistance
    .filter((j) => j.distance <= radiusKm)
    .sort((a, b) => a.distance - b.distance);
}

export async function estimateSalary(
  jobTitle: string,
  experienceLevel: ExperienceLevel,
  location: string
): Promise<SalaryEstimate> {
  await new Promise((r) => setTimeout(r, 500));

  const baseSalary =
    BASE_SALARIES[jobTitle] ||
    Object.values(BASE_SALARIES)[
      Math.floor(Math.random() * Object.keys(BASE_SALARIES).length)
    ];
  const locMult = LOCATION_MULTIPLIERS[location] ?? 1.0;
  const expMult = SALARY_MULTIPLIERS[experienceLevel];

  const avg = Math.round(baseSalary * locMult * ((expMult.min + expMult.max) / 2));
  const low = Math.round(baseSalary * locMult * expMult.min);
  const high = Math.round(baseSalary * locMult * expMult.max);

  const breakdown = (
    ['entry', 'mid', 'senior', 'lead', 'executive'] as ExperienceLevel[]
  ).map((level) => {
    const m = SALARY_MULTIPLIERS[level];
    return {
      level: level.charAt(0).toUpperCase() + level.slice(1),
      min: Math.round(baseSalary * locMult * m.min),
      max: Math.round(baseSalary * locMult * m.max),
    };
  });

  return {
    jobTitle,
    experienceLevel,
    location,
    average: avg,
    low,
    high,
    period: 'yearly',
    breakdown,
  };
}
