import type { JobMarketInsight } from '@/types';
import { MOCK_JOBS } from '@/data/mock-jobs';

const TECHNOLOGIES = [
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
];

export async function getJobMarketInsights(): Promise<JobMarketInsight[]> {
  await new Promise((r) => setTimeout(r, 400));

  const techStats = TECHNOLOGIES.map((tech) => {
    const jobsWithTech = MOCK_JOBS.filter((j) =>
      j.skills.some((s) => s.toLowerCase().includes(tech.toLowerCase()))
    );
    const salaries = jobsWithTech
      .filter((j) => j.salaryMin && j.salaryMax)
      .map((j) => ((j.salaryMin ?? 0) + (j.salaryMax ?? 0)) / 2);
    const avgSalary =
      salaries.length > 0
        ? Math.round(salaries.reduce((a, b) => a + b, 0) / salaries.length)
        : 120000;

    return {
      technology: tech,
      demand: Math.min(100, jobsWithTech.length * 3 + Math.floor(Math.random() * 20)),
      avgSalary,
      growth: 5 + Math.floor(Math.random() * 25),
      jobCount: jobsWithTech.length,
    };
  });

  return techStats.sort((a, b) => b.demand - a.demand);
}

export async function getTopHiringCompanies(): Promise<
  { name: string; jobCount: number; avgSalary: number }[]
> {
  await new Promise((r) => setTimeout(r, 200));

  const byCompany = new Map<string, { count: number; salaries: number[] }>();
  for (const job of MOCK_JOBS) {
    const existing = byCompany.get(job.company.name) ?? {
      count: 0,
      salaries: [],
    };
    existing.count++;
    if (job.salaryMin && job.salaryMax) {
      existing.salaries.push((job.salaryMin + job.salaryMax) / 2);
    }
    byCompany.set(job.company.name, existing);
  }

  return Array.from(byCompany.entries())
    .map(([name, data]) => ({
      name,
      jobCount: data.count,
      avgSalary:
        data.salaries.length > 0
          ? Math.round(
              data.salaries.reduce((a, b) => a + b, 0) / data.salaries.length
            )
          : 0,
    }))
    .sort((a, b) => b.jobCount - a.jobCount)
    .slice(0, 10);
}
