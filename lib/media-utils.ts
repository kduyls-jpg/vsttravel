/**
 * Media utilities for image compression and video validation
 */

const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB
const MAX_VIDEO_DURATION = 30; // 30 seconds

/**
 * Compress image if larger than 2MB
 */
export async function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        // Calculate new dimensions if file is too large
        if (file.size > MAX_IMAGE_SIZE) {
          const ratio = Math.sqrt(MAX_IMAGE_SIZE / file.size);
          width = Math.floor(width * ratio);
          height = Math.floor(height * ratio);
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }
        
        ctx.drawImage(img, 0, 0, width, height);
        
        // Convert to base64 with quality adjustment
        const quality = file.size > MAX_IMAGE_SIZE ? 0.7 : 0.9;
        const base64 = canvas.toDataURL('image/jpeg', quality);
        resolve(base64);
      };
      
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Validate video duration (max 30s)
 */
export async function validateVideo(file: File): Promise<{ valid: boolean; duration?: number; url?: string }> {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    
    video.onloadedmetadata = () => {
      window.URL.revokeObjectURL(video.src);
      const duration = Math.floor(video.duration);
      
      if (duration <= MAX_VIDEO_DURATION) {
        // Convert to base64 for storage
        const reader = new FileReader();
        reader.onload = (e) => {
          resolve({
            valid: true,
            duration,
            url: e.target?.result as string,
          });
        };
        reader.readAsDataURL(file);
      } else {
        resolve({
          valid: false,
          duration,
        });
      }
    };
    
    video.onerror = () => {
      // If we can't read metadata, allow it but mark as unknown duration
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          valid: true,
          duration: 0, // Unknown
          url: e.target?.result as string,
        });
      };
      reader.readAsDataURL(file);
    };
    
    video.src = URL.createObjectURL(file);
  });
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Format video duration for display
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  
  if (mins > 0) {
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  return `${secs}s`;
}

