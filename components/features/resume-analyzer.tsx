'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Loader2, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { analyzeResume } from '@/services/resume-service';
import { JobCard } from './job-card';
import { toast } from 'sonner';

export function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<Awaited<
    ReturnType<typeof analyzeResume>
  > | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      if (f.type !== 'application/pdf' && !f.name.endsWith('.txt')) {
        toast.error('Please upload a PDF or TXT file');
        return;
      }
      setFile(f);
      setAnalysis(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      toast.error('Please select a file first');
      return;
    }
    setLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeResume(file);
      setAnalysis(result);
      toast.success('Resume analyzed successfully!');
    } catch {
      toast.error('Failed to analyze resume');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) {
      setFile(f);
      setAnalysis(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => e.preventDefault();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Resume Analyzer
        </h1>
        <p className="text-muted-foreground">
          Upload your resume to detect skills, find matching jobs, and get
          recommendations.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Resume</CardTitle>
          <p className="text-sm text-muted-foreground">
            PDF or TXT format. We analyze skills and match you with relevant
            jobs.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => inputRef.current?.click()}
            className="border-2 border-dashed rounded-lg p-12 text-center cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors"
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.txt"
              onChange={handleFileChange}
              className="hidden"
            />
            {file ? (
              <div className="flex flex-col items-center gap-2">
                <FileText className="h-12 w-12 text-primary" />
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-12 w-12 text-muted-foreground" />
                <p className="font-medium">Drop your resume here or click to browse</p>
                <p className="text-sm text-muted-foreground">
                  PDF or TXT, max 5MB
                </p>
              </div>
            )}
          </div>
          <Button onClick={handleAnalyze} disabled={!file || loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Analyzing...
              </>
            ) : (
              'Analyze Resume'
            )}
          </Button>
        </CardContent>
      </Card>

      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Match Score:
                </span>
                <Badge variant="default" className="text-lg">
                  {analysis.matchScore}%
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">Skills Detected</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.skills.map((s) => (
                    <Badge key={s} variant="secondary">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
              {analysis.recommendedSkills.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Recommended to Learn</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.recommendedSkills.map((s) => (
                      <Badge key={s} variant="outline" className="border-primary/50">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div>
            <h3 className="font-semibold text-lg mb-4">Matching Jobs</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {analysis.matchingJobs.map((job, i) => (
                <JobCard key={job.id} job={job} index={i} />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
