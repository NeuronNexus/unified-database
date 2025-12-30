"use client";

import { useState, useRef, useEffect, FC } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Camera, CheckCircle, XCircle, RefreshCw, QrCode } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function VerifyWorkerPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<'idle' | 'capturing' | 'verifying' | 'error'>('idle');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    if (hasCameraPermission === false) {
       toast({
        variant: "destructive",
        title: "Camera Permission Denied",
        description: "Please enable camera permissions in your browser settings.",
      });
      return;
    }

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 } });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
      setStatus('capturing');
      setHasCameraPermission(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      toast({
        variant: "destructive",
        title: "Camera Error",
        description: "Could not access the camera. Please check permissions.",
      });
      setHasCameraPermission(false);
      setStatus('error');
    }
  };

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        stream.getTracks().forEach(track => track.stop());
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
      }
    };

    getCameraPermission();
  }, []);


  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    setStream(null);
    setStatus('idle');
  };
  
  const reset = () => {
    setStatus('idle');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Verify Worker Identity</h1>
      <Card>
        <CardHeader>
          <CardTitle>Camera Verification</CardTitle>
          <CardDescription>Scan a worker's QR code or verify their identity using the live camera feed.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border-2 border-dashed p-6 flex flex-col items-center justify-center min-h-[400px] gap-4">
            {status === 'idle' && (
              <>
                 {hasCameraPermission === false && (
                    <Alert variant="destructive" className="mb-4">
                      <AlertTitle>Camera Access Required</AlertTitle>
                      <AlertDescription>
                        Please grant camera permissions in your browser to use this feature.
                      </AlertDescription>
                    </Alert>
                )}
                <Button size="lg" onClick={startCamera} disabled={hasCameraPermission === false}>
                  <Camera className="mr-2" /> Start Camera
                </Button>
                <p className="text-muted-foreground text-sm">Point the camera at a QR code to verify.</p>
              </>
            )}

            {status === 'capturing' && (
              <div className="w-full flex flex-col items-center gap-4">
                <div className="relative w-full max-w-2xl aspect-video rounded-md overflow-hidden bg-black">
                   <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-contain" />
                   <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <QrCode className="w-24 h-24 text-white/50" />
                   </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="destructive" onClick={stopCamera}>Stop Camera</Button>
                </div>
              </div>
            )}
             {status === 'error' && (
                 <div className="flex flex-col items-center gap-4 text-destructive">
                    <XCircle className="h-16 w-16" />
                    <p className="font-semibold text-lg">Camera Unavailable</p>
                    <p className="text-sm text-center">Could not access the camera. Please ensure it's not in use by another application and that you've granted permission.</p>
                    <Button onClick={reset} variant="outline"><RefreshCw className="mr-2" /> Try Again</Button>
                </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
