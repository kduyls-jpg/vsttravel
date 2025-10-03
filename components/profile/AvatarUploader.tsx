"use client";

import { useState, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Camera } from "lucide-react";

interface AvatarUploaderProps {
  currentAvatar?: string;
  userName: string;
  onUpload: (imageData: string) => void;
}

export function AvatarUploader({ currentAvatar, userName, onUpload }: AvatarUploaderProps) {
  const [preview, setPreview] = useState<string | undefined>(currentAvatar);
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

    // Read and crop image
    const reader = new FileReader();
    reader.onload = async (event) => {
      const imageData = event.target?.result as string;
      
      // Simple crop to 1:1 aspect ratio (center crop)
      const croppedImage = await cropToSquare(imageData);
      
      setPreview(croppedImage);
      onUpload(croppedImage);
    };
    reader.readAsDataURL(file);
  };

  const cropToSquare = (imageData: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const size = Math.min(img.width, img.height);
        canvas.width = 400; // Output size
        canvas.height = 400;
        
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(imageData);
          return;
        }

        // Center crop
        const sx = (img.width - size) / 2;
        const sy = (img.height - size) / 2;
        
        ctx.drawImage(img, sx, sy, size, size, 0, 0, 400, 400);
        resolve(canvas.toDataURL("image/jpeg", 0.9));
      };
      img.src = imageData;
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col items-center gap-4">
          <Avatar className="h-32 w-32">
            <AvatarImage src={preview} alt={userName} />
            <AvatarFallback className="text-4xl">{userName.charAt(0)}</AvatarFallback>
          </Avatar>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
            className="w-full max-w-xs"
          >
            <Camera className="h-4 w-4 mr-2" />
            Đổi ảnh đại diện
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

