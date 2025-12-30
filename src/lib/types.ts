export type Worker = {
  id: string;
  name: string;
  uuid: string;
  company: string;
  avatarUrl: string;
  shiftStatus: 'on-shift' | 'off-shift' | 'pending';
};

export type Supervisor = {
  id: string;
  name: string;
  uuid: string;
  avatarUrl: string;
  referencePhotoUrl: string;
};

export type Police = {
  id: string;
  name: string;
  uuid: string;
  avatarUrl: string;
};

export type Shift = {
  id: string;
  workerId: string;
  supervisorId: string;
  startTime: Date | null;
  endTime: Date | null;
  durationHours: number;
  status: 'pending' | 'approved' | 'denied' | 'completed';
};

export type UserRole = 'worker' | 'supervisor' | 'police';
