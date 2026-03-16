'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Job } from '@/types';

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const jobIcon = L.divIcon({
  className: 'custom-marker',
  html: `<div style="background: hsl(var(--primary)); width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

function MapController({
  userLocation,
}: {
  userLocation: { lat: number; lng: number } | null;
}) {
  const map = useMap();
  useEffect(() => {
    if (userLocation) {
      map.setView([userLocation.lat, userLocation.lng], 10);
    }
  }, [map, userLocation]);
  return null;
}

interface JobWithDistance extends Job {
  distance?: number;
}

interface JobMapViewProps {
  jobs: JobWithDistance[];
  userLocation: { lat: number; lng: number } | null;
}

export function JobMapView({ jobs, userLocation }: JobMapViewProps) {
  const jobsWithCoords = jobs.filter((j) => j.coordinates);
  const center = userLocation ?? { lat: 37.7749, lng: -122.4194 };

  return (
    <div className="w-full h-[400px] rounded-lg overflow-hidden border">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={8}
        className="h-full w-full"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController userLocation={userLocation} />
        {userLocation && (
          <Marker
            position={[userLocation.lat, userLocation.lng]}
            icon={defaultIcon}
          >
            <Popup>Your Location</Popup>
          </Marker>
        )}
        {jobsWithCoords.map((job) => (
          <Marker
            key={job.id}
            position={[job.coordinates!.lat, job.coordinates!.lng]}
            icon={jobIcon}
          >
            <Popup>
              <div className="min-w-[200px]">
                <p className="font-semibold">{job.title}</p>
                <p className="text-sm text-gray-600">{job.company.name}</p>
                <p className="text-sm">{job.location}</p>
                {job.distance != null && (
                  <p className="text-xs text-primary mt-1">
                    {job.distance.toFixed(1)} km away
                  </p>
                )}
                <a
                  href={`/jobs/${job.id}`}
                  className="text-sm text-primary hover:underline mt-2 block"
                >
                  View Job →
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
