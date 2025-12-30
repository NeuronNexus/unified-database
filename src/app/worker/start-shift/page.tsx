"use client";
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { QrCode, Clock, Send } from "lucide-react";

export default function StartShiftPage() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [duration, setDuration] = useState(8);
    const { toast } = useToast();

    const handleScan = () => {
        // In a real app, this would open a camera to scan a QR code.
        // Here, we just open the duration dialog.
        setIsDialogOpen(true);
    };

    const handleRequestApproval = () => {
        setIsDialogOpen(false);
        // In a real app, this would send a request to the supervisor.
        toast({
            title: "Shift Request Sent",
            description: `Your request for a ${duration}-hour shift has been sent for approval.`,
        });
    };

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">Start a New Shift</h1>
        <Card className="max-w-md mx-auto text-center">
            <CardHeader>
                <CardTitle>Scan Supervisor's QR Code</CardTitle>
                <CardDescription>To begin your shift, you need to scan the QR code provided by your supervisor.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="p-8 bg-muted rounded-lg">
                    <QrCode className="h-32 w-32 text-muted-foreground"/>
                </div>
                <Button size="lg" onClick={handleScan}>
                    <QrCode className="mr-2 h-5 w-5"/>
                    Simulate QR Code Scan
                </Button>
            </CardContent>
        </Card>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Set Shift Duration</DialogTitle>
                    <DialogDescription>
                        Declare the total duration of your upcoming shift in hours.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="duration" className="text-right">
                            <Clock className="inline-block h-5 w-5 mr-1" />
                            Hours
                        </Label>
                        <Input
                            id="duration"
                            type="number"
                            value={duration}
                            onChange={(e) => setDuration(Number(e.target.value))}
                            className="col-span-3"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleRequestApproval} className="w-full">
                        <Send className="mr-2 h-4 w-4"/>
                        Request Approval
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
  );
}
