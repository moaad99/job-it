import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { JobSearchFilters } from '@/types';
import {
  searchJobs,
  getJobById,
  getSimilarJobs,
  getJobsNearLocation,
  estimateSalary,
} from '@/services/job-service';
import type { Job, ExperienceLevel } from '@/types';

export function useJobSearch(filters: JobSearchFilters) {
  return useQuery({
    queryKey: ['jobs', 'search', filters],
    queryFn: () => searchJobs(filters),
  });
}

export function useJob(id: string | null) {
  return useQuery({
    queryKey: ['job', id],
    queryFn: () => getJobById(id!),
    enabled: !!id,
  });
}

export function useSimilarJobs(job: Job | null) {
  return useQuery({
    queryKey: ['similar', job?.id],
    queryFn: () => getSimilarJobs(job!),
    enabled: !!job,
  });
}

export function useJobsNearLocation(lat: number | null, lng: number | null) {
  return useQuery({
    queryKey: ['jobs', 'nearby', lat, lng],
    queryFn: () => getJobsNearLocation(lat!, lng!),
    enabled: lat != null && lng != null,
  });
}

export function useSalaryEstimate(
  jobTitle: string,
  experienceLevel: ExperienceLevel,
  location: string,
  enabled: boolean
) {
  return useQuery({
    queryKey: ['salary', jobTitle, experienceLevel, location],
    queryFn: () => estimateSalary(jobTitle, experienceLevel, location),
    enabled: enabled && !!jobTitle && !!location,
  });
}
