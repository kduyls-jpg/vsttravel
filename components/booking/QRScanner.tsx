"use client";

import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Camera, X } from "lucide-react";
import { parseQRCCCD, type BookingMember } from "@/lib/booking-types";

interface QRScannerProps {
  open: boolean;
  onClose: () => void;
  onScan: (member: Partial<BookingMember>) => void;
}

export default function QRScanner({ open, onClose, onScan }: QRScannerProps) {
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (open && scanning) {
      startCamera();
    }

    return () => {
      stopCamera();
    };
  }, [open, scanning]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }

      setError(null);
    } catch (err) {
      console.error("Camera error:", err);
      setError("Không thể truy cập camera. Vui lòng kiểm tra quyền truy cập.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const handleCapture = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    ctx.drawImage(videoRef.current, 0, 0);

    // In a real implementation, you would use a QR code library like jsQR here
    // For now, we'll simulate with a mock
    const mockQRData = "123456789|NGUYEN VAN A|1990-01-15|Nam|Ha Noi|2020-01-01";
    const parsed = parseQRCCCD(mockQRData);

    if (parsed) {
      onScan(parsed);
      handleClose();
    } else {
      setError("Không thể đọc mã QR. Vui lòng thử lại.");
    }
  };

  const handleClose = () => {
    stopCamera();
    setScanning(false);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Quét QR CCCD</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {!scanning ? (
            <div className="text-center py-8">
              <Camera className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">
                Đặt mã QR trên CCCD vào khung hình để quét
              </p>
              <Button onClick={() => setScanning(true)}>
                <Camera className="h-4 w-4 mr-2" />
                Bắt đầu quét
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {error ? (
                <div className="bg-destructive/10 text-destructive p-4 rounded-lg">
                  {error}
                </div>
              ) : (
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 border-4 border-primary/50 m-8 rounded-lg" />
                </div>
              )}

              <div className="flex gap-2">
                <Button onClick={handleCapture} className="flex-1">
                  Chụp & Quét
                </Button>
                <Button variant="outline" onClick={handleClose}>
                  <X className="h-4 w-4 mr-2" />
                  Hủy
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                Lưu ý: Tính năng này yêu cầu quyền truy cập camera
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

