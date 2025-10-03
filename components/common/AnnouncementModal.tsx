"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import {
  getUnreadAnnouncements,
  markAnnouncementAsRead,
  type Announcement,
} from "@/lib/announcements";
import { sendSystemMessageToAgent } from "@/components/community/AgentChatWidget";

export function AnnouncementModal() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [currentAnnouncement, setCurrentAnnouncement] = useState<Announcement | null>(null);
  const [unreadAnnouncements, setUnreadAnnouncements] = useState<Announcement[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!user) return;

    // Check for unread announcements
    const unread = getUnreadAnnouncements(user.id);
    
    if (unread.length > 0) {
      setUnreadAnnouncements(unread);
      setCurrentAnnouncement(unread[0]);
      setCurrentIndex(0);
      setOpen(true);

      // Send to agent chat
      unread.forEach((announcement) => {
        sendSystemMessageToAgent(
          `📢 Thông báo: ${announcement.title}\n\n${announcement.message}`
        );
      });
    }
  }, [user]);

  const handleClose = () => {
    if (!user || !currentAnnouncement) return;

    // Mark current as read
    markAnnouncementAsRead(user.id, currentAnnouncement.id);

    // Check if there are more unread
    if (currentIndex < unreadAnnouncements.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setCurrentAnnouncement(unreadAnnouncements[nextIndex]);
    } else {
      setOpen(false);
      setCurrentAnnouncement(null);
    }
  };

  if (!currentAnnouncement) return null;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive";
      case "medium":
        return "default";
      default:
        return "secondary";
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "Quan trọng";
      case "medium":
        return "Trung bình";
      default:
        return "Thông tin";
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Bell className="h-5 w-5 text-primary" />
            <DialogTitle>{currentAnnouncement.title}</DialogTitle>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={getPriorityColor(currentAnnouncement.priority)}>
              {getPriorityLabel(currentAnnouncement.priority)}
            </Badge>
            {unreadAnnouncements.length > 1 && (
              <Badge variant="outline">
                {currentIndex + 1} / {unreadAnnouncements.length}
              </Badge>
            )}
          </div>
        </DialogHeader>

        <DialogDescription className="text-base text-foreground whitespace-pre-wrap">
          {currentAnnouncement.message}
        </DialogDescription>

        <DialogFooter>
          <Button onClick={handleClose} className="w-full">
            {currentIndex < unreadAnnouncements.length - 1 ? "Tiếp theo" : "Đã hiểu"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

