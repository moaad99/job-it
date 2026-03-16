export type JobType = 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance';
export type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'lead' | 'executive';
export type WorkMode = 'remote' | 'onsite' | 'hybrid';

export interface Company {
  id: string;
  name: string;
  logo?: string;
  industry: string;
  size: string;
  description: string;
  website?: string;
  location: string;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  location: string;
  coordinates?: { lat: number; lng: number };
  workMode: WorkMode;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  salaryMin?: number;
  salaryMax?: number;
  salaryPeriod: 'hourly' | 'monthly' | 'yearly';
  description: string;
  requirements: string[];
  skills: string[];
  benefits: string[];
  postedAt: string;
  applicants?: number;
}

export interface JobSearchFilters {
  query?: string;
  title?: string;
  company?: string;
  technology?: string;
  location?: string;
  workMode?: WorkMode;
  jobType?: JobType;
  experienceLevel?: ExperienceLevel;
  salaryMin?: number;
  salaryMax?: number;
}

export interface SalaryEstimate {
  jobTitle: string;
  experienceLevel: ExperienceLevel;
  location: string;
  average: number;
  low: number;
  high: number;
  period: 'yearly';
  breakdown: { level: string; min: number; max: number }[];
}

export interface ResumeAnalysis {
  skills: string[];
  matchingJobs: Job[];
  recommendedSkills: string[];
  matchScore: number;
}

export interface JobMarketInsight {
  technology: string;
  demand: number;
  avgSalary: number;
  growth: number;
  jobCount: number;
}
