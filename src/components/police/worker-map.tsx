"use client";

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import L from 'leaflet';
import 'leaflet.markercluster';

import type { Worker } from '@/lib/types';
import type { AssessWorkerRiskOutput } from '@/ai/flows/police-risk-assessment';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Globe, User, Building } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';

// Fix for default icon path issue with Webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});


type WorkerWithRisk = Worker & { 
    risk: AssessWorkerRiskOutput;
    location: { lat: number; lng: number };
};

interface WorkerMapProps {
  workers: WorkerWithRisk[];
}

const getRiskColor = (riskLevel: string) => {
    switch (riskLevel.toLowerCase()) {
        case 'high': return 'red';
        case 'medium': return 'orange';
        case 'low': return 'green';
        default: return 'gray';
    }
}

export default function WorkerMap({ workers }: WorkerMapProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<L.Map | null>(null);

    useEffect(() => {
        if (mapRef.current && !mapInstance.current) {
            const mapCenter: L.LatLngTuple = workers.length > 0 
                ? [workers[0].location.lat, workers[0].location.lng] 
                : [34.0522, -118.2437]; // Default to LA if no workers

            const map = L.map(mapRef.current).setView(mapCenter, 12);
            mapInstance.current = map;

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);

            const markers = L.markerClusterGroup();

            workers.forEach((worker) => {
                const markerIcon = L.divIcon({
                    html: `<span style="background-color: ${getRiskColor(worker.risk.riskLevel)}; width: 1rem; height: 1rem; display: block; border-radius: 50%;"></span>`,
                    className: 'bg-transparent border-0',
                    iconSize: [16, 16],
                });

                const popupContent = `
                    <div class="w-64">
                      <div class="flex items-center gap-3 mb-3">
                          <img src="${worker.avatarUrl}" alt="${worker.name}" class="h-10 w-10 rounded-full" />
                          <div>
                            <h3 class="font-bold">${worker.name}</h3>
                            <p class="text-xs text-gray-500">${worker.id}</p>
                          </div>
                      </div>
                      <div class="space-y-1 text-sm">
                        <p><b>Company:</b> ${worker.company}</p>
                        <div class="flex items-center gap-2 pt-2">
                            <span class="font-semibold">Risk:</span>
                            <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold
                                ${worker.risk.riskLevel.toLowerCase() === 'high' ? 'border-transparent bg-destructive text-destructive-foreground' : 
                                  worker.risk.riskLevel.toLowerCase() === 'medium' ? 'border-transparent bg-secondary text-secondary-foreground' : 
                                  'border-transparent bg-primary text-primary-foreground'}">
                                ${worker.risk.riskLevel} (${worker.risk.riskScore})
                            </span>
                        </div>
                      </div>
                    </div>
                `;

                const marker = L.marker([worker.location.lat, worker.location.lng], { icon: markerIcon });
                marker.bindPopup(popupContent);
                markers.addLayer(marker);
            });

            map.addLayer(markers);
        }

        return () => {
            if (mapInstance.current) {
                mapInstance.current.remove();
                mapInstance.current = null;
            }
        };
    }, [workers]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Globe />
                    Live Worker Map
                </CardTitle>
                <CardDescription>{workers.length} worker(s) currently on shift in this region.</CardDescription>
            </CardHeader>
            <CardContent>
                <div ref={mapRef} className="h-[500px] w-full rounded-lg overflow-hidden"></div>
            </CardContent>
        </Card>
    );
}