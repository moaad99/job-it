import type { Job, ResumeAnalysis } from '@/types';
import { MOCK_JOBS } from '@/data/mock-jobs';

const COMMON_SKILLS = [
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Python',
  'HTML',
  'CSS',
  'Git',
  'SQL',
  'REST API',
  'Agile',
  'Problem Solving',
  'Communication',
  'Teamwork',
  'Leadership',
  'AWS',
  'Docker',
  'MongoDB',
  'PostgreSQL',
  'GraphQL',
];

export async function analyzeResume(file: File): Promise<ResumeAnalysis> {
  await new Promise((r) => setTimeout(r, 1500));

  let text = '';
  try {
    text = await file.text();
  } catch {
    text = file.name.replace(/[^a-zA-Z0-9]/g, ' ').toLowerCase();
  }
  const lower = text.toLowerCase();

  const detectedSkills = COMMON_SKILLS.filter((skill) =>
    lower.includes(skill.toLowerCase())
  );

  const skills =
    detectedSkills.length >= 3
      ? detectedSkills
      : [
          ...detectedSkills,
          ...COMMON_SKILLS.filter((s) => !detectedSkills.includes(s))
            .sort(() => Math.random() - 0.5)
            .slice(0, 5 - detectedSkills.length),
        ];

  const matchingJobs: Job[] = MOCK_JOBS.filter((j) =>
    j.skills.some((s) =>
      skills.some((sk) => sk.toLowerCase().includes(s.toLowerCase()))
    )
  )
    .sort((a, b) => {
      const scoreA = a.skills.filter((s) =>
        skills.some((sk) => sk.toLowerCase().includes(s.toLowerCase()))
      ).length;
      const scoreB = b.skills.filter((s) =>
        skills.some((sk) => sk.toLowerCase().includes(s.toLowerCase()))
      ).length;
      return scoreB - scoreA;
    })
    .slice(0, 5);

  const allJobSkills = new Set(
    matchingJobs.flatMap((j) => j.skills)
  );
  const recommendedSkills = Array.from(allJobSkills).filter(
    (s) => !skills.some((sk) => sk.toLowerCase().includes(s.toLowerCase()))
  ).slice(0, 5);

  const matchScore = Math.min(
    95,
    40 + matchingJobs.length * 8 + skills.length * 2
  );

  return {
    skills,
    matchingJobs,
    recommendedSkills,
    matchScore,
  };
}
