"use client";
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { findWorkerById, supervisors } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Building, User, Info, Check, X } from 'lucide-react';
import { CameraVerification } from '@/components/camera-verification';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function ApproveWorkerPage() {
  const router = useRouter();
  const params = useParams();
  const workerId = params.workerId as string;
  
  const worker = findWorkerById(workerId);
  const supervisor = supervisors[0]; // Assuming a single supervisor for this scaffold
  
  const [approvalStatus, setApprovalStatus] = useState<'pending' | 'approved' | 'denied'>('pending');
  const { toast } = useToast();

  const handleVerificationResult = (isMatch: boolean) => {
    if (isMatch) {
      setApprovalStatus('approved');
      toast({ title: "Shift Approved", description: `${worker?.name}'s shift is now active.` });
    } else {
      setApprovalStatus('denied');
      toast({ variant: "destructive", title: "Shift Denied", description: "Face verification failed." });
    }
  };
  
  if (!worker || !supervisor) {
    return <div className="p-8">Worker or Supervisor not found.</div>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">Approve Shift Request</h1>
        <Card>
          <CardHeader>
            <CardTitle>Worker Details</CardTitle>
            <CardDescription>Verify the identity of the worker requesting a shift.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={worker.avatarUrl} alt={worker.name} />
                <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">{worker.name}</h2>
                <p className="text-muted-foreground">{worker.id}</p>
              </div>
            </div>
            <div className="space-y-2 pt-4">
              <p className="flex items-center gap-2"><User className="h-4 w-4 text-muted-foreground" /> Name: <span className="font-medium">{worker.name}</span></p>
              <p className="flex items-center gap-2"><Building className="h-4 w-4 text-muted-foreground" /> Company: <span className="font-medium">{worker.company}</span></p>
              <p className="flex items-center gap-2"><Info className="h-4 w-4 text-muted-foreground" /> Current Status: <Badge variant={worker.shiftStatus === 'pending' ? 'outline' : 'default'} className="capitalize">{worker.shiftStatus}</Badge></p>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Supervisor Verification</h2>
        <CameraVerification 
            referencePhotoUrl={supervisor.referencePhotoUrl} 
            onVerificationComplete={handleVerificationResult}
        />
        {approvalStatus !== 'pending' && (
            <Card className={approvalStatus === 'approved' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}>
                <CardHeader>
                    <CardTitle className={`flex items-center gap-2 ${approvalStatus === 'approved' ? 'text-green-700' : 'text-red-700'}`}>
                        {approvalStatus === 'approved' ? <Check /> : <X />}
                        Shift {approvalStatus === 'approved' ? 'Approved' : 'Denied'}
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <p>
                        The shift request has been {approvalStatus}. You will now be redirected to the dashboard.
                    </p>
                    <Button onClick={() => router.push('/supervisor/dashboard')}>
                        Return to Dashboard
                    </Button>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
