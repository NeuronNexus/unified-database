import { getActiveWorkers } from '@/lib/data';
import { assessWorkerRisk } from '@/ai/flows/police-risk-assessment';
import type { Worker } from '@/lib/types';
import type { AssessWorkerRiskOutput } from '@/ai/flows/police-risk-assessment';
import PoliceDashboardClient from '@/components/police/police-dashboard-client';

export type WorkerWithRisk = Worker & { 
    risk: AssessWorkerRiskOutput;
    location: { lat: number; lng: number };
};

export default async function PoliceDashboard() {
  const activeWorkers = getActiveWorkers();

  const workersWithRisk: WorkerWithRisk[] = await Promise.all(
    activeWorkers.map(async (worker) => {
      const risk = await assessWorkerRisk({
        workerId: worker.id,
        company: worker.company,
        shiftStatus: worker.shiftStatus,
        location: { latitude: 34.0522 + (Math.random() - 0.5) * 0.1, longitude: -118.2437 + (Math.random() - 0.5) * 0.1 },
        historicalRiskData: "Previous risk scores: 25, 30, 22.",
      });

      // Add mock location data
      const location = {
          lat: 34.0522 + (Math.random() - 0.5) * 0.1,
          lng: -118.2437 + (Math.random() - 0.5) * 0.1,
      };
      
      return { ...worker, risk, location };
    })
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">On-Shift Worker Overview</h1>
      <PoliceDashboardClient workers={workersWithRisk} />
    </div>
  );
}
