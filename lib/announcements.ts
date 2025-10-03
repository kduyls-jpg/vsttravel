/**
 * Announcements system - System-wide notifications
 */

import { getFromStorage, setToStorage } from "./storage";

export interface Announcement {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  priority: "low" | "medium" | "high";
}

const ANNOUNCEMENTS_KEY = "vst_announcements";

/**
 * Get all announcements
 */
export function getAnnouncements(): Announcement[] {
  if (typeof window === "undefined") return [];
  return getFromStorage(ANNOUNCEMENTS_KEY, []);
}

/**
 * Add new announcement
 */
export function addAnnouncement(announcement: Omit<Announcement, "id" | "createdAt">): Announcement {
  const newAnnouncement: Announcement = {
    ...announcement,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };

  const announcements = getAnnouncements();
  announcements.unshift(newAnnouncement);
  setToStorage(ANNOUNCEMENTS_KEY, announcements);

  return newAnnouncement;
}

/**
 * Get unread announcements for user
 */
export function getUnreadAnnouncements(userId: string): Announcement[] {
  const announcements = getAnnouncements();
  const readIds = getReadAnnouncementIds(userId);
  
  return announcements.filter((a) => !readIds.includes(a.id));
}

/**
 * Get read announcement IDs for user
 */
export function getReadAnnouncementIds(userId: string): string[] {
  if (typeof window === "undefined") return [];

  const users: any[] = getFromStorage("vst_users", []);
  const user = users.find((u: any) => u.id === userId);

  return user?.announcementsRead || [];
}

/**
 * Mark announcement as read for user
 */
export function markAnnouncementAsRead(userId: string, announcementId: string) {
  if (typeof window === "undefined") return;

  const users: any[] = getFromStorage("vst_users", []);
  const userIndex = users.findIndex((u: any) => u.id === userId);
  
  if (userIndex >= 0) {
    if (!users[userIndex].announcementsRead) {
      users[userIndex].announcementsRead = [];
    }
    
    if (!users[userIndex].announcementsRead.includes(announcementId)) {
      users[userIndex].announcementsRead.push(announcementId);
      setToStorage("vst_users", users);
    }
  }
}

/**
 * Mark all announcements as read for user
 */
export function markAllAnnouncementsAsRead(userId: string) {
  if (typeof window === "undefined") return;

  const announcements = getAnnouncements();
  const users: any[] = getFromStorage("vst_users", []);
  const userIndex = users.findIndex((u: any) => u.id === userId);
  
  if (userIndex >= 0) {
    users[userIndex].announcementsRead = announcements.map((a) => a.id);
    setToStorage("vst_users", users);
  }
}

/**
 * Create demo announcements (for testing)
 */
export function createDemoAnnouncements() {
  const existing = getAnnouncements();
  if (existing.length > 0) return; // Already have announcements

  addAnnouncement({
    title: "Chào mừng đến với VST Travel!",
    message: "Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi. Chúng tôi cam kết mang đến trải nghiệm du lịch tốt nhất cho bạn và gia đình.",
    priority: "high",
  });

  addAnnouncement({
    title: "Khuyến mãi mùa hè 2025",
    message: "Giảm giá 20% cho tất cả tour nội địa trong tháng 11. Đặt ngay để nhận ưu đãi!",
    priority: "medium",
  });
}

