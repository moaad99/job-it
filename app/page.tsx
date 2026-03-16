'use client';

import { useState } from 'react';
import { JobSearchFiltersComponent } from '@/components/features/job-search-filters';
import { JobCard } from '@/components/features/job-card';
import { JobCardSkeleton } from '@/components/features/job-card-skeleton';
import { useJobSearch } from '@/hooks/use-jobs';
import type { JobSearchFilters } from '@/types';

export default function HomePage() {
  const [filters, setFilters] = useState<JobSearchFilters>({});
  const { data: jobs, isLoading } = useJobSearch(filters);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Find Your Dream Tech Job</h1>
        <p className="text-muted-foreground">
          Search thousands of IT jobs. Filter by technology, location, salary,
          and more.
        </p>
      </div>

      <JobSearchFiltersComponent filters={filters} onFiltersChange={setFilters} />

      <div>
        <p className="text-sm text-muted-foreground mb-4">
          {jobs ? `${jobs.length} jobs found` : 'Searching...'}
        </p>
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <JobCardSkeleton key={i} />
            ))}
          </div>
        ) : jobs && jobs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobs.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-lg border border-dashed">
            <p className="text-muted-foreground">
              No jobs found. Try adjusting your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
