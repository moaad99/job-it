'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Building2, Bookmark, BookmarkCheck } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/use-app-store';
import { formatSalary, formatDate } from '@/lib/utils';
import type { Job } from '@/types';

interface JobCardProps {
  job: Job;
  index?: number;
  showDistance?: number;
}

export function JobCard({ job, index = 0, showDistance }: JobCardProps) {
  const isSaved = useAppStore((s) => s.isSaved(job.id));
  const toggleSaved = useAppStore((s) => s.toggleSavedJob);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/jobs/${job.id}`}>
        <Card className="group h-full transition-all hover:shadow-md hover:border-primary/30 cursor-pointer overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
                  {job.title}
                </h3>
                <p className="text-muted-foreground text-sm flex items-center gap-1 mt-0.5">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  {job.company.name}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0"
                onClick={(e) => {
                  e.preventDefault();
                  toggleSaved(job.id);
                }}
              >
                {isSaved ? (
                  <BookmarkCheck className="h-4 w-4 text-primary fill-primary" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{job.workMode}</Badge>
              <Badge variant="outline">{job.jobType}</Badge>
              <Badge variant="outline">{job.experienceLevel}</Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {job.location}
              {showDistance != null && (
                <span className="text-primary font-medium">
                  · {showDistance.toFixed(1)} km away
                </span>
              )}
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="font-medium text-primary">
                {formatSalary(job.salaryMin, job.salaryMax)}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatDate(job.postedAt)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {job.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2 py-0.5 rounded-md bg-muted"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
