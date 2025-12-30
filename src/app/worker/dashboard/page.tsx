import Link from "next/link";
import { findWorkerById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PlayCircle, AlertTriangle, CheckCircle } from "lucide-react";

export default function WorkerDashboard() {
  const worker = findWorkerById("worker-john-smith");

  if (!worker) {
    return <div>Worker not found</div>;
  }

  const getStatusInfo = () => {
    switch (worker.shiftStatus) {
      case "on-shift":
        return {
          variant: "default",
          text: "On Shift",
          icon: <CheckCircle className="h-4 w-4 text-green-500" />,
          message: "You are currently on an active shift.",
        };
      case "off-shift":
        return {
          variant: "secondary",
          text: "Off Shift",
          icon: null,
          message: "You are not currently on a shift. Start one when you're ready.",
        };
      case "pending":
        return {
          variant: "destructive",
          text: "Pending Approval",
          icon: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
          message: "Your shift request is awaiting supervisor approval.",
        };
      default:
        return { variant: "secondary", text: "Unknown", icon: null, message: "" };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div>
                <h1 className="text-3xl font-bold font-headline">Welcome, {worker.name}!</h1>
                <p className="text-muted-foreground">Here's your shift overview.</p>
            </div>
            <Link href="/worker/start-shift">
                <Button size="lg">
                    <PlayCircle className="mr-2 h-5 w-5" />
                    Start New Shift
                </Button>
            </Link>
        </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Current Status</CardTitle>
          <CardDescription>Your real-time shift information.</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertTitle className="flex items-center gap-2">
              {statusInfo.icon}
              <span>You are currently:</span>
              <Badge variant={statusInfo.variant} className="text-lg px-3 py-1">{statusInfo.text}</Badge>
            </AlertTitle>
            <AlertDescription>
              {statusInfo.message}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}
