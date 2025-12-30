import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";

type WorkerLocation = {
    id: string;
    name: string;
    lat: number;
    lng: number;
}

const workerLocations: WorkerLocation[] = [
    { id: '1', name: 'Jane Doe', lat: 34.0522, lng: -118.2437 },
    { id: '2', name: 'Bob Johnson', lat: 34.055, lng: -118.25 },
]

export function MapPlaceholder() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Worker Locations</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-96 w-full rounded-lg overflow-hidden bg-muted">
            <Image
              src="https://picsum.photos/seed/mapbg/1200/800"
              alt="Map background"
              fill
              className="object-cover opacity-50"
              data-ai-hint="city map"
            />
          <div className="absolute inset-0">
            {workerLocations.map((worker, index) => (
              <div 
                key={worker.id} 
                className="absolute" 
                style={{ top: `${20 + index * 30}%`, left: `${30 + index * 20}%` }}
              >
                <div className="relative group">
                    <MapPin className="h-10 w-10 text-primary drop-shadow-lg" />
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-1 text-sm font-semibold text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">
                        {worker.name}
                    </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
