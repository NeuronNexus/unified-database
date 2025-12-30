import type { Worker, Supervisor, Police, Shift } from './types';

export const workers: Worker[] = [
  {
    id: 'worker-john-smith',
    name: 'John Smith',
    uuid: 'worker123',
    company: 'SecureCorp',
    avatarUrl: 'https://picsum.photos/seed/worker1/128/128',
    shiftStatus: 'off-shift',
  },
  {
    id: 'worker-jane-doe',
    name: 'Jane Doe',
    uuid: 'worker456',
    company: 'SecureCorp',
    avatarUrl: 'https://picsum.photos/seed/worker2/128/128',
    shiftStatus: 'on-shift',
  },
  {
    id: 'worker-bob-johnson',
    name: 'Bob Johnson',
    uuid: 'worker789',
    company: 'Guardian Services',
    avatarUrl: 'https://picsum.photos/seed/worker3/128/128',
    shiftStatus: 'pending',
  },
];

export const supervisors: Supervisor[] = [
  {
    id: 'supervisor-alice-williams',
    name: 'Alice Williams',
    uuid: 'supervisor123',
    avatarUrl: 'https://picsum.photos/seed/supervisor1/128/128',
    referencePhotoUrl: 'https://picsum.photos/seed/supervisor/400/400',
  },
];

export const police: Police[] = [
  {
    id: 'police-officer-davis',
    name: 'Officer Davis',
    uuid: 'police123',
    avatarUrl: 'https://picsum.photos/seed/police1/128/128',
  },
];

export const shifts: Shift[] = [
  {
    id: 'shift-1',
    workerId: 'worker-jane-doe',
    supervisorId: 'supervisor-alice-williams',
    startTime: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    endTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
    durationHours: 8,
    status: 'approved',
  },
  {
    id: 'shift-2',
    workerId: 'worker-bob-johnson',
    supervisorId: 'supervisor-alice-williams',
    startTime: null,
    endTime: null,
    durationHours: 12,
    status: 'pending',
  },
];

export const findWorkerById = (id: string) => workers.find(w => w.id === id);
export const findSupervisorById = (id: string) => supervisors.find(s => s.id === id);
export const findPoliceById = (id: string) => police.find(p => p.id === id);

export const getPendingShifts = (supervisorId: string) => {
    const pending = shifts.filter(s => s.supervisorId === supervisorId && s.status === 'pending');
    return pending.map(shift => {
        const worker = findWorkerById(shift.workerId);
        return {
            ...shift,
            workerName: worker?.name || 'Unknown Worker',
            workerAvatar: worker?.avatarUrl
        }
    })
};

export const getActiveWorkers = () => {
    return workers.filter(w => w.shiftStatus === 'on-shift');
}