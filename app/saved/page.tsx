'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { Bookmark, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JobCard } from '@/components/features/job-card';
import { useAppStore } from '@/store/use-app-store';
import { MOCK_JOBS } from '@/data/mock-jobs';

export default function SavedJobsPage() {
  const savedJobIds = useAppStore((s) => s.savedJobIds);
  const savedJobs = useMemo(
    () => MOCK_JOBS.filter((j) => savedJobIds.includes(j.id)),
    [savedJobIds]
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bookmark className="h-6 w-6" />
            Saved Jobs
          </h1>
          <p className="text-muted-foreground">
            {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        <Link href="/">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
        </Link>
      </div>

      {savedJobs.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedJobs.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 rounded-lg border border-dashed">
          <Bookmark className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-2">
            No saved jobs yet
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Browse jobs and click the bookmark icon to save them here.
          </p>
          <Link href="/">
            <Button>Browse Jobs</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
