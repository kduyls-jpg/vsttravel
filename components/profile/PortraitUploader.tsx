"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X } from "lucide-react";
import Image from "next/image";

interface PortraitUploaderProps {
  label: string;
  currentImage?: string;
  onUpload: (imageData: string) => void;
  onRemove?: () => void;
  required?: boolean;
  autoWhiteBackground?: boolean;
}

export function PortraitUploader({
  label,
  currentImage,
  onUpload,
  onRemove,
  required = false,
  autoWhiteBackground = false,
}: PortraitUploaderProps) {
  const [preview, setPreview] = useState<string | undefined>(currentImage);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Vui lòng chọn file ảnh");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Kích thước ảnh tối đa 5MB");
      return;
    }

    // Read image
    const reader = new FileReader();
    reader.onload = async (event) => {
      const imageData = event.target?.result as string;

      let processedImage = imageData;

      // Auto white background for portrait
      if (autoWhiteBackground) {
        processedImage = await applyWhiteBackground(imageData);
      }

      setPreview(processedImage);
      onUpload(processedImage);
    };
    reader.readAsDataURL(file);
  };

  const applyWhiteBackground = (imageData: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(imageData);
          return;
        }

        // Set canvas size (4:5 portrait ratio)
        const targetWidth = 800;
        const targetHeight = 1000;
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        // Fill white background
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, targetWidth, targetHeight);

        // Calculate scaling to fit image
        const scale = Math.max(targetWidth / img.width, targetHeight / img.height);
        const scaledWidth = img.width * scale;
        const scaledHeight = img.height * scale;

        // Center the image
        const x = (targetWidth - scaledWidth) / 2;
        const y = (targetHeight - scaledHeight) / 2;

        // Draw image
        ctx.drawImage(img, x, y, scaledWidth, scaledHeight);

        // Apply slight sharpening (simulate)
        ctx.filter = "contrast(1.05) brightness(1.02)";
        ctx.drawImage(canvas, 0, 0);

        resolve(canvas.toDataURL("image/jpeg", 0.9));
      };
      img.src = imageData;
    });
  };

  const handleRemove = () => {
    setPreview(undefined);
    if (onRemove) onRemove();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {preview ? (
        <div className="relative border rounded-lg overflow-hidden bg-muted">
          <div className="relative w-full h-48">
            <Image
              src={preview}
              alt={label}
              fill
              className="object-contain"
            />
          </div>
          <Button
            variant="destructive"
            size="sm"
            className="absolute top-2 right-2"
            onClick={handleRemove}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div
          className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Click để tải ảnh lên
          </p>
          {autoWhiteBackground && (
            <p className="text-xs text-muted-foreground mt-1">
              (Tự động làm nền trắng)
            </p>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}

