import { findWorkerById } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, XCircle, Building, User, Fingerprint } from "lucide-react";
import Link from 'next/link';
import { VeriShiftLogo } from '@/components/icons';

export default function VerifyWorkerPage({ params }: { params: { workerId: string } }) {
  const worker = findWorkerById(params.workerId);

  const getStatusInfo = () => {
    if (!worker) return { variant: "destructive", text: "Not Found", icon: <XCircle className="text-destructive" /> };

    switch (worker.shiftStatus) {
      case "on-shift":
        return { variant: "default", text: "On Shift", icon: <CheckCircle className="text-green-500" /> };
      case "off-shift":
        return { variant: "secondary", text: "Off Shift", icon: <XCircle className="text-muted-foreground" /> };
      case "pending":
        return { variant: "destructive", text: "Pending Approval", icon: <AlertTriangle className="text-yellow-500" /> };
      default:
        return { variant: "outline", text: "Unknown", icon: <AlertTriangle /> };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <VeriShiftLogo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline">VeriShift</span>
        </Link>
      </div>
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Fingerprint className="h-12 w-12 text-primary" />
            </div>
          <CardTitle className="text-3xl font-bold font-headline">Worker Verification</CardTitle>
          <CardDescription>This information is provided for public verification.</CardDescription>
        </CardHeader>
        <CardContent>
          {worker ? (
            <div className="space-y-6">
                <div className="flex flex-col items-center gap-4">
                    <Avatar className="h-32 w-32 border-4 border-primary">
                        <AvatarImage src={worker.avatarUrl} alt={worker.name} />
                        <AvatarFallback className="text-5xl">{worker.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                        <h2 className="text-2xl font-bold">{worker.name}</h2>
                        <p className="text-muted-foreground">{worker.id}</p>
                    </div>
                </div>

                <div className="space-y-2 rounded-lg border p-4">
                    <p className="flex items-center gap-3 text-lg"><User className="h-5 w-5 text-muted-foreground" />Name: <span className="font-semibold">{worker.name}</span></p>
                    <p className="flex items-center gap-3 text-lg"><Building className="h-5 w-5 text-muted-foreground" />Company: <span className="font-semibold">{worker.company}</span></p>
                </div>

                <div className="rounded-lg bg-muted p-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">SHIFT STATUS</p>
                    <div className="flex justify-center items-center gap-2 mt-2">
                        {statusInfo.icon}
                        <Badge variant={statusInfo.variant} className="text-lg px-4 py-1">{statusInfo.text}</Badge>
                    </div>
                </div>

            </div>
          ) : (
            <div className="text-center py-10">
              <XCircle className="mx-auto h-12 w-12 text-destructive" />
              <h3 className="mt-2 text-xl font-semibold">Worker Not Found</h3>
              <p className="mt-1 text-muted-foreground">The worker ID "{params.workerId}" does not match our records.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
