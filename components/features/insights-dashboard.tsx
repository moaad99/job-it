'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Building2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  getJobMarketInsights,
  getTopHiringCompanies,
} from '@/services/insights-service';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = [
  'hsl(var(--primary))',
  'hsl(217, 91%, 60%)',
  'hsl(142, 71%, 45%)',
  'hsl(47, 96%, 53%)',
  'hsl(280, 67%, 58%)',
  'hsl(0, 84%, 60%)',
];

export function InsightsDashboard() {
  const { data: insights, isLoading } = useQuery({
    queryKey: ['insights'],
    queryFn: getJobMarketInsights,
  });

  const { data: companies, isLoading: companiesLoading } = useQuery({
    queryKey: ['top-companies'],
    queryFn: getTopHiringCompanies,
  });

  const topTech = insights?.slice(0, 8) ?? [];
  const pieData = insights?.slice(0, 6).map((i, idx) => ({
    name: i.technology,
    value: i.demand,
    fill: COLORS[idx % COLORS.length],
  })) ?? [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold">Job Market Insights</h1>
        <p className="text-muted-foreground">
          Technology demand, salary trends, and top hiring companies
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          [...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))
        ) : (
          <>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-sm">Top Tech</span>
                </div>
                <p className="text-2xl font-bold mt-1">
                  {insights?.[0]?.technology ?? '-'}
                </p>
                <p className="text-xs text-muted-foreground">
                  Most in-demand
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm">Avg Salary</span>
                </div>
                <p className="text-2xl font-bold mt-1">
                  $
                  {insights?.[0]?.avgSalary
                    ? `${(insights[0].avgSalary / 1000).toFixed(0)}k`
                    : '-'}
                </p>
                <p className="text-xs text-muted-foreground">
                  For {insights?.[0]?.technology}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm">Growth</span>
                </div>
                <p className="text-2xl font-bold mt-1 text-emerald-600">
                  +{insights?.[0]?.growth ?? 0}%
                </p>
                <p className="text-xs text-muted-foreground">
                  YoY job growth
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  <span className="text-sm">Total Jobs</span>
                </div>
                <p className="text-2xl font-bold mt-1">
                  {insights?.reduce((a, b) => a + b.jobCount, 0) ?? 0}
                </p>
                <p className="text-xs text-muted-foreground">
                  In database
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Technology Demand</CardTitle>
            <p className="text-sm text-muted-foreground">
              Most demanded technologies in the job market
            </p>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-80 w-full" />
            ) : (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={topTech}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis type="number" domain={[0, 100]} tick={{ fill: 'currentColor' }} />
                    <YAxis
                      type="category"
                      dataKey="technology"
                      width={70}
                      tick={{ fill: 'currentColor', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                      }}
                    />
                    <Bar dataKey="demand" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demand Distribution</CardTitle>
            <p className="text-sm text-muted-foreground">
              Share of job market by technology
            </p>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-80 w-full" />
            ) : (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      nameKey="name"
                      label={({ name, percent }) =>
                        `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                      }
                    >
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={pieData[i].fill} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [`${Number(value ?? 0)}%`, 'Demand']}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Hiring Companies</CardTitle>
          <p className="text-sm text-muted-foreground">
            Companies with the most open positions
          </p>
        </CardHeader>
        <CardContent>
          {companiesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {companies?.map((c, i) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground font-mono w-6">
                      {i + 1}
                    </span>
                    <span className="font-medium">{c.name}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-sm text-muted-foreground">
                      {c.jobCount} jobs
                    </span>
                    <span className="font-medium text-primary">
                      ${(c.avgSalary / 1000).toFixed(0)}k avg
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
