"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Plane, Hotel as HotelIcon, MapPin, Calendar, Users, Star } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { setToStorage, getFromStorage, STORAGE_KEYS } from "@/lib/storage";
import { formatCurrency } from "@/lib/utils";
import type { Post } from "@/lib/types";

interface AskCommunityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "tour" | "flight" | "hotel";
  payload: any;
}

export function AskCommunityDialog({
  open,
  onOpenChange,
  type,
  payload,
}: AskCommunityDialogProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const generateDefaultContent = () => {
    if (type === "tour") {
      const hashtags = ["Tour", payload.title?.replace(/\s/g, "") || "DuLich"];
      return {
        text: `Mọi người ơi, ai đã đi tour ${payload.title} chưa? Cho mình xin review với ạ! 🌍\n\nGiá: ${formatCurrency(payload.price || 0)}\n\n`,
        hashtags,
      };
    } else if (type === "flight") {
      const route = `${payload.from || ""}-${payload.to || ""}`;
      const hashtags = ["Flight", "VeMayBay", route.replace(/\s/g, "")];
      return {
        text: `Mọi người ơi, ai đã bay chặng ${payload.from} → ${payload.to} chưa? Cho mình xin review với ạ! ✈️\n\nHãng: ${payload.airline || ""}\nGiá: ${formatCurrency(payload.price || 0)}\n\n`,
        hashtags,
      };
    } else if (type === "hotel") {
      const city = payload.location || payload.city || "";
      const hashtags = ["Hotel", "KhachSan", city.replace(/\s/g, "")];
      return {
        text: `Mọi người ơi, ai đã ở ${payload.name} chưa? Cho mình xin review với ạ! 🏨\n\nĐịa điểm: ${city}\nĐánh giá: ${payload.rating || 0}⭐\nGiá: ${formatCurrency(payload.pricePerNight || payload.price || 0)}/đêm\n\n`,
        hashtags,
      };
    }
    return { text: "", hashtags: [] };
  };

  const handleSubmit = () => {
    if (!user) {
      alert("Vui lòng đăng nhập");
      router.push("/login");
      return;
    }

    if (!content.trim()) {
      alert("Vui lòng nhập nội dung");
      return;
    }

    setIsSubmitting(true);

    try {
      const defaultData = generateDefaultContent();
      const finalContent = content.trim() || defaultData.text;

      const post: Post = {
        id: Date.now().toString(),
        type: "text",
        userId: user.id,
        userName: user.fullName || user.username,
        userAvatar: user.avatar || `https://ui-avatars.com/api/?name=${user.username}&background=random`,
        content: finalContent,
        hashtags: defaultData.hashtags,
        images: [],
        likes: 0,
        likedBy: [],
        comments: [],
        createdAt: new Date(),
        // Add payload for reference
        payload: {
          kind: type,
          data: payload,
        },
      } as any;

      const posts: Post[] = getFromStorage(STORAGE_KEYS.POSTS, []);
      posts.unshift(post);
      setToStorage(STORAGE_KEYS.POSTS, posts);

      setIsSubmitting(false);
      onOpenChange(false);

      // Show success toast
      if (typeof window !== "undefined") {
        const event = new CustomEvent("show-toast", {
          detail: { message: "Đã đăng câu hỏi thành công!", type: "success" },
        });
        window.dispatchEvent(event);
      }

      router.push(`/app?highlight=${post.id}`);
    } catch (error) {
      console.error("Error posting to community:", error);
      setIsSubmitting(false);

      // Show error toast
      if (typeof window !== "undefined") {
        const event = new CustomEvent("show-toast", {
          detail: { message: "Có lỗi xảy ra. Vui lòng thử lại!", type: "error" },
        });
        window.dispatchEvent(event);
      }
    }
  };

  const renderServicePreview = () => {
    if (type === "tour") {
      return (
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-4">
              {payload.cover && (
                <img
                  src={payload.cover}
                  alt={payload.title}
                  className="w-24 h-24 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">{payload.title}</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  {payload.duration && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {payload.duration}
                    </div>
                  )}
                  {payload.participants && (
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      {payload.participants} người đã tham gia
                    </div>
                  )}
                  <div className="text-primary font-semibold text-base mt-2">
                    {formatCurrency(payload.price || 0)}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    } else if (type === "flight") {
      return (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                <Plane className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-lg">{payload.from}</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="font-semibold text-lg">{payload.to}</span>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div>Hãng: {payload.airline || "N/A"}</div>
                  {payload.departTime && <div>Giờ bay: {payload.departTime}</div>}
                  <div className="text-primary font-semibold text-base mt-2">
                    {formatCurrency(payload.price || 0)}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    } else if (type === "hotel") {
      return (
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-4">
              {payload.image && (
                <img
                  src={payload.image}
                  alt={payload.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">{payload.name}</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {payload.location || payload.city}
                  </div>
                  {payload.rating && (
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {payload.rating} ({payload.reviews || 0} reviews)
                    </div>
                  )}
                  <div className="text-primary font-semibold text-base mt-2">
                    {formatCurrency(payload.pricePerNight || payload.price || 0)}/đêm
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }
    return null;
  };

  const getTitle = () => {
    if (type === "tour") return "Hỏi cộng đồng về Tour";
    if (type === "flight") return "Hỏi cộng đồng về Chuyến bay";
    if (type === "hotel") return "Hỏi cộng đồng về Khách sạn";
    return "Hỏi cộng đồng";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            {getTitle()}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Service Preview */}
          {renderServicePreview()}

          {/* Content Input */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Nội dung câu hỏi
            </label>
            <Textarea
              placeholder={generateDefaultContent().text}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Hashtags sẽ được tự động thêm: {generateDefaultContent().hashtags.map(h => `#${h}`).join(" ")}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Đang đăng..." : "Đăng bài"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

