"use client";

import { useState, useRef, useEffect, type FC } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Camera, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { verifyFace, type VerifyFaceOutput } from '@/ai/flows/supervisor-face-verification';

interface CameraVerificationProps {
  referencePhotoUrl: string;
  onVerificationComplete: (isMatch: boolean) => void;
}

type VerificationStatus = 'idle' | 'capturing' | 'verifying' | 'success' | 'failed' | 'error';

export const CameraVerification: FC<CameraVerificationProps> = ({ referencePhotoUrl, onVerificationComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<VerificationStatus>('idle');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      // Cleanup stream on component unmount
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);
  
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { width: 400, height: 400 } });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
      setStatus('capturing');
    } catch (err) {
      console.error("Error accessing camera:", err);
      toast({
        variant: "destructive",
        title: "Camera Error",
        description: "Could not access the camera. Please check permissions.",
      });
      setStatus('error');
    }
  };

  const captureAndVerify = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setStatus('verifying');

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    context?.drawImage(video, 0, 0, canvas.width, canvas.height);

    const livePhotoDataUri = canvas.toDataURL('image/jpeg');

    stream?.getTracks().forEach(track => track.stop());
    setStream(null);
    
    try {
      const result: VerifyFaceOutput = await verifyFace({
        livePhotoDataUri,
        referencePhotoDataUri: referencePhotoUrl,
      });

      if (result.isMatch) {
        setStatus('success');
        onVerificationComplete(true);
      } else {
        setStatus('failed');
        onVerificationComplete(false);
      }
    } catch (error) {
        console.error("Verification failed", error);
        toast({ variant: "destructive", title: "AI Error", description: "Face verification process failed." });
        setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
  };

  const renderContent = () => {
    switch (status) {
      case 'idle':
        return <Button onClick={startCamera}><Camera className="mr-2" /> Verify with Face ID</Button>;
      case 'capturing':
        return (
          <div className="flex flex-col items-center gap-4">
            <video ref={videoRef} autoPlay playsInline muted className="rounded-lg w-full max-w-sm aspect-square object-cover" />
            <Button onClick={captureAndVerify}>Capture and Verify</Button>
          </div>
        );
      case 'verifying':
        return (
          <div className="flex flex-col items-center gap-4 text-primary">
            <Loader2 className="h-16 w-16 animate-spin" />
            <p className="font-semibold">Verifying face...</p>
          </div>
        );
      case 'success':
        return (
          <div className="flex flex-col items-center gap-4 text-green-600">
            <CheckCircle className="h-16 w-16" />
            <p className="font-semibold text-lg">Verification Successful!</p>
          </div>
        );
      case 'failed':
      case 'error':
        return (
          <div className="flex flex-col items-center gap-4 text-destructive">
            <XCircle className="h-16 w-16" />
            <p className="font-semibold text-lg">Verification Failed</p>
            <p className="text-sm">{status === 'failed' ? 'The face did not match.' : 'An error occurred.'}</p>
            <Button onClick={reset} variant="outline"><RefreshCw className="mr-2" /> Try Again</Button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg min-h-[300px]">
      {renderContent()}
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};
