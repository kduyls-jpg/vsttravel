"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Phone, User, Calendar, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth, type User as AuthUser } from "@/lib/auth-store";

interface UserProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: {
    id: string;
    username: string;
    avatar?: string;
    email?: string;
    fullName?: string;
    phone?: string;
    verified?: boolean;
  };
}

export function UserProfileDialog({ open, onOpenChange, user: profileUser }: UserProfileDialogProps) {
  const { user: currentUser, verifyAccount } = useAuth();
  const [isVerifying, setIsVerifying] = useState(false);
  const isOwnProfile = currentUser?.id === profileUser.id;

  const handleVerifyAccount = () => {
    setIsVerifying(true);
    // Simulate verification process
    setTimeout(() => {
      verifyAccount();
      setIsVerifying(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Thông tin khách hàng</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Avatar & Name */}
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <img
                src={profileUser.avatar || `https://ui-avatars.com/api/?name=${profileUser.username}&background=random`}
                alt={profileUser.username}
                className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
              />
              {profileUser.verified && (
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-2 border-background">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
            <h3 className="text-xl font-bold mt-4">{profileUser.fullName || profileUser.username}</h3>
            <p className="text-sm text-muted-foreground">@{profileUser.username}</p>
            {profileUser.verified && (
              <Badge variant="secondary" className="mt-2">
                <ShieldCheck className="h-3 w-3 mr-1" />
                Đã xác thực
              </Badge>
            )}
          </div>

          {/* User Info */}
          <div className="space-y-3">
            {profileUser.email && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium truncate">{profileUser.email}</p>
                </div>
              </div>
            )}

            {profileUser.phone && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">Số điện thoại</p>
                  <p className="text-sm font-medium">{profileUser.phone}</p>
                </div>
              </div>
            )}

            {!profileUser.email && !profileUser.phone && (
              <div className="text-center py-4 text-sm text-muted-foreground">
                Chưa cập nhật thông tin liên hệ
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">
                {(currentUser as AuthUser)?.bookings?.length || 0}
              </p>
              <p className="text-xs text-muted-foreground">Tour đã đặt</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">12</p>
              <p className="text-xs text-muted-foreground">Bài viết</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">45</p>
              <p className="text-xs text-muted-foreground">Bình luận</p>
            </div>
          </div>

          {/* Verify Button (only for own profile) */}
          {isOwnProfile && !profileUser.verified && (
            <div className="pt-4 border-t">
              <Button
                onClick={handleVerifyAccount}
                disabled={isVerifying}
                className="w-full"
                variant="default"
              >
                {isVerifying ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                    Đang xác thực...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="mr-2 h-4 w-4" />
                    Xác thực tài khoản
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Xác thực tài khoản để tăng độ tin cậy và nhận ưu đãi đặc biệt
              </p>
            </div>
          )}

          {/* Member Since */}
          <div className="text-center text-xs text-muted-foreground pt-4 border-t">
            <Calendar className="h-3 w-3 inline mr-1" />
            Thành viên từ tháng 10/2025
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

