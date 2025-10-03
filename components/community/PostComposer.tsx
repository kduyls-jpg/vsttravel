"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Image, Video, X, Hash, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { compressImage, validateVideo, formatDuration } from "@/lib/media-utils";
import type { Post, PostType } from "@/lib/types";

interface PostComposerProps {
  onPostCreated: (post: Post) => void;
}

export function PostComposer({ onPostCreated }: PostComposerProps) {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [postType, setPostType] = useState<PostType>("text");
  const [images, setImages] = useState<string[]>([]);
  const [video, setVideo] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setPostType("image");
    setVideo(null); // Clear video if switching to images

    try {
      const newImages: string[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const compressed = await compressImage(file);
        newImages.push(compressed);
      }

      setImages([...images, ...newImages]);
    } catch (error) {
      console.error("Failed to upload images:", error);
      alert("Không thể tải ảnh lên. Vui lòng thử lại.");
    } finally {
      setUploading(false);
      if (e.target) e.target.value = "";
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setPostType("video");
    setImages([]); // Clear images if switching to video

    try {
      const result = await validateVideo(file);

      if (!result.valid && result.duration && result.duration > 30) {
        alert(`Video quá dài (${result.duration}s). Vui lòng chọn video ≤30s.`);
        setUploading(false);
        if (e.target) e.target.value = "";
        return;
      }

      if (result.url) {
        setVideo(result.url);
        setVideoDuration(result.duration || 0);
      }
    } catch (error) {
      console.error("Failed to upload video:", error);
      alert("Không thể tải video lên. Vui lòng thử lại.");
    } finally {
      setUploading(false);
      if (e.target) e.target.value = "";
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    if (images.length === 1) {
      setPostType("text");
    }
  };

  const removeVideo = () => {
    setVideo(null);
    setVideoDuration(0);
    setPostType("text");
  };

  const extractHashtags = (text: string): string[] => {
    const hashtagRegex = /#[\w\u00C0-\u1EF9]+/g;
    const matches = text.match(hashtagRegex);
    return matches ? matches.map((tag) => tag.substring(1)) : [];
  };

  const handlePost = () => {
    if (!content.trim() && images.length === 0 && !video) return;
    if (!user) return;

    const extractedHashtags = extractHashtags(content);

    const newPost: Post = {
      id: Date.now().toString(),
      type: postType,
      userId: user.id,
      userName: user.username,
      userAvatar: user.avatar || `https://ui-avatars.com/api/?name=${user.username}&background=random`,
      content: content,
      hashtags: extractedHashtags,
      images: images,
      video: video || undefined,
      videoDuration: videoDuration || undefined,
      likes: 0,
      likedBy: [],
      comments: [],
      createdAt: new Date(),
    };

    onPostCreated(newPost);

    // Reset form
    setContent("");
    setImages([]);
    setVideo(null);
    setVideoDuration(0);
    setPostType("text");
    setHashtags([]);
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Textarea */}
          <Textarea
            placeholder="Bạn đang nghĩ gì về chuyến đi của mình? (Dùng #hashtag để tag)"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="resize-none"
          />

          {/* Image Preview Grid - Masonry style */}
          {images.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{images.length} ảnh</Badge>
                {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
              </div>
              <div className={`grid gap-2 ${
                images.length === 1 ? 'grid-cols-1' :
                images.length === 2 ? 'grid-cols-2' :
                'grid-cols-3'
              }`}>
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Video Preview */}
          {video && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Video</Badge>
                {videoDuration > 0 && (
                  <Badge variant="outline">{formatDuration(videoDuration)}</Badge>
                )}
                {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
              </div>
              <div className="relative">
                <video
                  src={video}
                  controls
                  className="w-full max-h-64 rounded-lg"
                />
                <button
                  onClick={removeVideo}
                  className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* Image Upload */}
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => imageInputRef.current?.click()}
                disabled={!!video || uploading}
              >
                <Image className="h-4 w-4 mr-2" />
                Ảnh {images.length > 0 && `(${images.length})`}
              </Button>

              {/* Video Upload */}
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                className="hidden"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => videoInputRef.current?.click()}
                disabled={!!video || images.length > 0 || uploading}
              >
                <Video className="h-4 w-4 mr-2" />
                Video {video && "≤30s"}
              </Button>

              <Button type="button" variant="ghost" size="sm" disabled>
                <Hash className="h-4 w-4 mr-2" />
                Hashtag
              </Button>
            </div>

            <Button
              onClick={handlePost}
              disabled={(!content.trim() && images.length === 0 && !video) || uploading}
            >
              {uploading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Đang tải...
                </>
              ) : (
                "Đăng bài"
              )}
            </Button>
          </div>

          {/* Info Text */}
          <p className="text-xs text-muted-foreground">
            Ảnh: không giới hạn (tự động nén {'>'}2MB). Video: tối đa 1 video ≤30s. Dùng #hashtag để tag nội dung.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

