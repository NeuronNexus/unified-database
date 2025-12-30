import Link from "next/link";
import { getPendingShifts, supervisors } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronRight, Clock } from "lucide-react";
import { MapPlaceholder } from "@/components/map";

export default function SupervisorDashboard() {
  const supervisor = supervisors[0];
  const pendingShifts = getPendingShifts(supervisor.id);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">Supervisor Dashboard</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Pending Shift Approvals</CardTitle>
            <CardDescription>Review and approve incoming shift requests from your team.</CardDescription>
          </CardHeader>
          <CardContent>
            {pendingShifts.length > 0 ? (
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Worker</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pendingShifts.map((shift) => (
                        <TableRow key={shift.id}>
                            <TableCell className="font-medium flex items-center gap-2">
                                <Avatar>
                                    <AvatarImage src={shift.workerAvatar} alt={shift.workerName}/>
                                    <AvatarFallback>{shift.workerName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                {shift.workerName}
                            </TableCell>
                            <TableCell className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground"/>
                                {shift.durationHours} hours
                            </TableCell>
                            <TableCell className="text-right">
                                <Button asChild size="sm">
                                    <Link href={`/supervisor/approve/${shift.workerId}`}>
                                        Review <ChevronRight className="h-4 w-4 ml-1"/>
                                    </Link>
                                </Button>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            ) : (
                <div className="text-center py-8 text-muted-foreground">
                    <p>No pending approvals at this time.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <MapPlaceholder />
      </div>
    </div>
  );
}
