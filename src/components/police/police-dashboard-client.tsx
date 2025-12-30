"use client";

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Globe } from 'lucide-react';
import type { WorkerWithRisk } from '@/app/police/dashboard/page';

// Dynamically import the map component to avoid SSR issues with Leaflet
const WorkerMap = dynamic(() => import('@/components/police/worker-map'), { 
    ssr: false,
    loading: () => <MapSkeleton />
});

function MapSkeleton() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Globe />
                    Live Worker Map
                </CardTitle>
                <CardDescription>Loading map and worker locations...</CardDescription>
            </CardHeader>
            <CardContent>
                <Skeleton className="h-[500px] w-full" />
            </CardContent>
        </Card>
    );
}

interface PoliceDashboardClientProps {
    workers: WorkerWithRisk[];
}

export default function PoliceDashboardClient({ workers }: PoliceDashboardClientProps) {
  return (
    <Suspense fallback={<MapSkeleton />}>
      {workers.length > 0 ? (
        <WorkerMap workers={workers} />
      ) : (
        <Card>
          <CardHeader>
              <CardTitle>Live Worker Map</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center text-center py-24">
              <Alert className='max-w-md'>
                  <AlertTitle>No Active Workers</AlertTitle>
                  <AlertDescription>There are currently no workers on an active shift to display on the map.</AlertDescription>
              </Alert>
          </CardContent>
        </Card>
      )}
    </Suspense>
  );
}
