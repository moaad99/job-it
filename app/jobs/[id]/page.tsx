'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Building2,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  DollarSign,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useJob, useSimilarJobs } from '@/hooks/use-jobs';
import { useAppStore } from '@/store/use-app-store';
import { formatSalary, formatDate } from '@/lib/utils';
import { JobCard } from '@/components/features/job-card';
import { JobCardSkeleton } from '@/components/features/job-card-skeleton';
import { toast } from 'sonner';

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: job, isLoading } = useJob(id);
  const { data: similarJobs } = useSimilarJobs(job ?? null);
  const isSaved = useAppStore((s) => s.isSaved(id));
  const isApplied = useAppStore((s) => s.isApplied(id));
  const toggleSaved = useAppStore((s) => s.toggleSavedJob);
  const toggleApplied = useAppStore((s) => s.toggleAppliedJob);

  const handleApply = () => {
    toggleApplied(id);
    toast.success('Application recorded! In production, this would redirect to the company.');
  };

  if (isLoading || !job) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-muted animate-pulse rounded" />
        <JobCardSkeleton />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex items-start justify-between gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold">{job.title}</h1>
                  <p className="text-muted-foreground flex items-center gap-1 mt-1">
                    <Building2 className="h-4 w-4" />
                    {job.company.name}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleSaved(job.id)}
                >
                  {isSaved ? (
                    <BookmarkCheck className="h-5 w-5 text-primary fill-primary" />
                  ) : (
                    <Bookmark className="h-5 w-5" />
                  )}
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                <Badge variant="secondary">{job.workMode}</Badge>
                <Badge variant="outline">{job.jobType}</Badge>
                <Badge variant="outline">{job.experienceLevel}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  {formatSalary(job.salaryMin, job.salaryMax)}
                </span>
                <span className="text-muted-foreground">
                  Posted {formatDate(job.postedAt)}
                </span>
                {job.applicants != null && (
                  <span className="text-muted-foreground">
                    {job.applicants} applicants
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground whitespace-pre-line">
                  {job.description}
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Requirements</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {job.requirements.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <Badge key={s} variant="secondary">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>

              {job.benefits.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Benefits</h3>
                  <div className="flex flex-wrap gap-2">
                    {job.benefits.map((b) => (
                      <Badge key={b} variant="outline">
                        {b}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h3 className="font-semibold">Company</h3>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-medium">{job.company.name}</p>
              <p className="text-sm text-muted-foreground">
                {job.company.industry} · {job.company.size}
              </p>
              <p className="text-sm text-muted-foreground">
                {job.company.description}
              </p>
              {job.company.website && (
                <a
                  href={job.company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  Visit website
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Button className="w-full" size="lg" onClick={handleApply}>
              {isApplied ? 'Applied ✓' : 'Apply Now'}
            </Button>
            <Link href="/" className="block">
              <Button variant="outline" className="w-full">
                Search More Jobs
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {similarJobs && similarJobs.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Similar Jobs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {similarJobs.map((j, i) => (
              <JobCard key={j.id} job={j} index={i} />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
