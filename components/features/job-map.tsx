'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useGeolocation } from '@/hooks/use-geolocation';
import { useJobsNearLocation } from '@/hooks/use-jobs';
import { JobCard } from './job-card';

const MapComponent = dynamic(
  () => import('@/components/features/job-map-view').then((m) => m.JobMapView),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[400px] bg-muted rounded-lg flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    ),
  }
);

export function JobMap() {
  const { lat, lng, error, loading, requestLocation } = useGeolocation();
  const { data: nearbyJobs, isLoading } = useJobsNearLocation(lat, lng);
  const [useLocation, setUseLocation] = useState(false);

  useEffect(() => {
    if (lat && lng) setUseLocation(true);
  }, [lat, lng]);

  return (
    <div className="space-y-6">
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold text-lg">Jobs Near You</h2>
            <p className="text-sm text-muted-foreground">
              {useLocation && lat && lng
                ? 'Showing jobs within 100km of your location'
                : 'Enable location to find jobs near you'}
            </p>
          </div>
          <Button
            onClick={requestLocation}
            disabled={loading}
            variant={useLocation ? 'outline' : 'default'}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <MapPin className="h-4 w-4 mr-2" />
            )}
            {useLocation ? 'Update Location' : 'Use My Location'}
          </Button>
        </div>
        {error && (
          <p className="text-sm text-destructive mt-2">{error}</p>
        )}
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MapComponent
            jobs={nearbyJobs ?? []}
            userLocation={lat && lng ? { lat, lng } : null}
          />
        </div>
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          <h3 className="font-semibold">Nearby Jobs</h3>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-40 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : nearbyJobs && nearbyJobs.length > 0 ? (
            nearbyJobs.slice(0, 10).map((job, i) => (
              <JobCard
                key={job.id}
                job={job}
                index={i}
                showDistance={job.distance}
              />
            ))
          ) : (
            <p className="text-muted-foreground text-sm">
              {useLocation
                ? 'No jobs found within 100km. Try expanding your search.'
                : 'Enable location to see nearby jobs.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
