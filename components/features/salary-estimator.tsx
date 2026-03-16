'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { useSalaryEstimate } from '@/hooks/use-jobs';
import type { ExperienceLevel } from '@/types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const JOB_TITLES = [
  'Senior React Developer',
  'Full Stack Engineer',
  'Frontend Developer',
  'Backend Engineer',
  'DevOps Engineer',
  'Data Engineer',
  'Machine Learning Engineer',
  'Product Manager',
  'Software Architect',
  'Cloud Engineer',
];

const LOCATIONS = [
  'San Francisco, CA',
  'New York, NY',
  'Seattle, WA',
  'Austin, TX',
  'Boston, MA',
  'Los Angeles, CA',
  'Chicago, IL',
  'Denver, CO',
];

export function SalaryEstimator() {
  const [jobTitle, setJobTitle] = useState('Senior React Developer');
  const [experienceLevel, setExperienceLevel] =
    useState<ExperienceLevel>('mid');
  const [location, setLocation] = useState('San Francisco, CA');
  const [submitted, setSubmitted] = useState(false);

  const { data, isLoading } = useSalaryEstimate(
    jobTitle,
    experienceLevel,
    location,
    submitted
  );

  const handleEstimate = () => {
    setSubmitted(true);
  };

  const chartData = data?.breakdown ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            AI Salary Estimator
          </CardTitle>
          <p className="text-muted-foreground text-sm">
            Get an estimated salary range based on job title, experience, and
            location.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">
                Job Title
              </label>
              <Select
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              >
                {JOB_TITLES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">
                Experience Level
              </label>
              <Select
                value={experienceLevel}
                onChange={(e) =>
                  setExperienceLevel(e.target.value as ExperienceLevel)
                }
              >
                <option value="entry">Entry</option>
                <option value="mid">Mid</option>
                <option value="senior">Senior</option>
                <option value="lead">Lead</option>
                <option value="executive">Executive</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">
                Location
              </label>
              <Select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                {LOCATIONS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <Button onClick={handleEstimate} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Estimating...
              </>
            ) : (
              'Estimate Salary'
            )}
          </Button>
        </CardContent>
      </Card>

      {data && submitted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Salary Range</CardTitle>
              <div className="flex flex-wrap gap-6 pt-2">
                <div>
                  <p className="text-sm text-muted-foreground">Average</p>
                  <p className="text-2xl font-bold text-primary">
                    ${(data.average / 1000).toFixed(0)}k
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Low</p>
                  <p className="text-xl font-semibold">
                    ${(data.low / 1000).toFixed(0)}k
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">High</p>
                  <p className="text-xl font-semibold">
                    ${(data.high / 1000).toFixed(0)}k
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Salary by Experience Level</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="level"
                      className="text-xs"
                      tick={{ fill: 'currentColor' }}
                    />
                    <YAxis
                      className="text-xs"
                      tick={{ fill: 'currentColor' }}
                      tickFormatter={(v) => `$${v / 1000}k`}
                    />
                    <Tooltip
                      formatter={(value) => [`$${Number(value ?? 0).toLocaleString()}`, 'Salary']}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                      }}
                    />
                    <Bar dataKey="min" fill="hsl(var(--muted-foreground) / 0.6)" name="Min" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="max" fill="hsl(var(--primary))" name="Max" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
