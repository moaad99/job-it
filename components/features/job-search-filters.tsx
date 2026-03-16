'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type { JobSearchFilters, WorkMode, JobType, ExperienceLevel } from '@/types';

interface JobSearchFiltersProps {
  filters: JobSearchFilters;
  onFiltersChange: (f: JobSearchFilters) => void;
}

const WORK_MODES: { value: WorkMode; label: string }[] = [
  { value: 'remote', label: 'Remote' },
  { value: 'onsite', label: 'On-site' },
  { value: 'hybrid', label: 'Hybrid' },
];

const JOB_TYPES: { value: JobType; label: string }[] = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
];

const EXPERIENCE_LEVELS: { value: ExperienceLevel; label: string }[] = [
  { value: 'entry', label: 'Entry' },
  { value: 'mid', label: 'Mid' },
  { value: 'senior', label: 'Senior' },
  { value: 'lead', label: 'Lead' },
];

export function JobSearchFiltersComponent({
  filters,
  onFiltersChange,
}: JobSearchFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const update = (partial: Partial<JobSearchFilters>) => {
    onFiltersChange({ ...filters, ...partial });
  };

  const clearAll = () => {
    onFiltersChange({});
  };

  const hasFilters =
    filters.workMode ||
    filters.jobType ||
    filters.experienceLevel ||
    filters.salaryMin ||
    filters.salaryMax ||
    filters.location ||
    filters.technology;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by title, company, or technology..."
            value={filters.query ?? ''}
            onChange={(e) => update({ query: e.target.value || undefined })}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Location"
            value={filters.location ?? ''}
            onChange={(e) => update({ location: e.target.value || undefined })}
            className="w-40"
          />
          <Button
            variant={showAdvanced ? 'secondary' : 'outline'}
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      {showAdvanced && (
        <div className="flex flex-wrap gap-4 p-4 rounded-lg border bg-muted/30">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1">
                Work Mode
              </label>
              <Select
                value={filters.workMode ?? ''}
                onChange={(e) =>
                  update({
                    workMode: (e.target.value || undefined) as WorkMode | undefined,
                  })
                }
              >
                <option value="">Any</option>
                {WORK_MODES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1">
                Job Type
              </label>
              <Select
                value={filters.jobType ?? ''}
                onChange={(e) =>
                  update({
                    jobType: (e.target.value || undefined) as JobType | undefined,
                  })
                }
              >
                <option value="">Any</option>
                {JOB_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1">
                Experience
              </label>
              <Select
                value={filters.experienceLevel ?? ''}
                onChange={(e) =>
                  update({
                    experienceLevel: (e.target.value as ExperienceLevel) || undefined,
                  })
                }
              >
                <option value="">Any</option>
                {EXPERIENCE_LEVELS.map((e) => (
                  <option key={e.value} value={e.value}>
                    {e.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1">
                Min Salary ($)
              </label>
              <Input
                type="number"
                placeholder="e.g. 80000"
                value={filters.salaryMin ?? ''}
                onChange={(e) =>
                  update({
                    salaryMin: e.target.value ? parseInt(e.target.value, 10) : undefined,
                  })
                }
                className="w-28"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1">
                Max Salary ($)
              </label>
              <Input
                type="number"
                placeholder="e.g. 200000"
                value={filters.salaryMax ?? ''}
                onChange={(e) =>
                  update({
                    salaryMax: e.target.value ? parseInt(e.target.value, 10) : undefined,
                  })
                }
                className="w-28"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1">
                Technology
              </label>
              <Input
                placeholder="e.g. React"
                value={filters.technology ?? ''}
                onChange={(e) =>
                  update({ technology: e.target.value || undefined })
                }
                className="w-32"
              />
            </div>
          </div>
          {hasFilters && (
            <div className="flex items-end">
              <Button variant="ghost" size="sm" onClick={clearAll}>
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            </div>
          )}
        </div>
      )}

      {hasFilters && (
        <div className="flex flex-wrap gap-2">
          {filters.workMode && (
            <Badge variant="secondary">
              {filters.workMode}
              <button
                onClick={() => update({ workMode: undefined })}
                className="ml-1 hover:bg-muted rounded"
              >
                ×
              </button>
            </Badge>
          )}
          {filters.jobType && (
            <Badge variant="secondary">
              {filters.jobType}
              <button
                onClick={() => update({ jobType: undefined })}
                className="ml-1 hover:bg-muted rounded"
              >
                ×
              </button>
            </Badge>
          )}
          {filters.experienceLevel && (
            <Badge variant="secondary">
              {filters.experienceLevel}
              <button
                onClick={() => update({ experienceLevel: undefined })}
                className="ml-1 hover:bg-muted rounded"
              >
                ×
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
