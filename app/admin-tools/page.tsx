"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Gift, Trophy, Users, TrendingUp } from "lucide-react";
import { getFromStorage, setToStorage, STORAGE_KEYS } from "@/lib/storage";
import { updateExtendedUserFields, type ExtendedUser } from "@/lib/user-extensions";
import type { Post, Voucher } from "@/lib/types";

// Interaction points config
const POINTS_CONFIG = {
  post: 3,
  like: 1,
  comment: 2,
};

export default function AdminToolsPage() {
  const [voucherCode, setVoucherCode] = useState("");
  const [voucherValue, setVoucherValue] = useState("");
  const [voucherDescription, setVoucherDescription] = useState("");
  const [topUsers, setTopUsers] = useState<any[]>([]);

  const calculateUserPoints = () => {
    const users = getFromStorage<ExtendedUser[]>(STORAGE_KEYS.USERS, []);
    const posts = getFromStorage<Post[]>(STORAGE_KEYS.POSTS, []);

    const userPoints = users.map((user) => {
      let points = 0;

      // Points from posts
      const userPosts = posts.filter((p) => p.userId === user.id);
      points += userPosts.length * POINTS_CONFIG.post;

      // Points from likes
      posts.forEach((post) => {
        if (post.likedBy.includes(user.id)) {
          points += POINTS_CONFIG.like;
        }
      });

      // Points from comments
      posts.forEach((post) => {
        const userComments = post.comments.filter((c) => c.userId === user.id);
        points += userComments.length * POINTS_CONFIG.comment;
      });

      return {
        ...user,
        interactionPoints: points,
      };
    });

    // Sort by points
    userPoints.sort((a, b) => b.interactionPoints - a.interactionPoints);

    // Update users with points
    userPoints.forEach((user) => {
      updateExtendedUserFields(user.id, { interactionPoints: user.interactionPoints });
    });

    setToStorage(STORAGE_KEYS.USERS, userPoints);
    setTopUsers(userPoints.slice(0, 10));

    alert("Đã tính điểm tương tác cho tất cả users!");
  };

  const giveVoucherToTopUsers = (count: number) => {
    if (!voucherCode || !voucherValue || !voucherDescription) {
      alert("Vui lòng điền đầy đủ thông tin voucher");
      return;
    }

    const users = getFromStorage<ExtendedUser[]>(STORAGE_KEYS.USERS, []);
    const posts = getFromStorage<Post[]>(STORAGE_KEYS.POSTS, []);

    // Calculate points
    const userPoints = users.map((user) => {
      let points = 0;
      const userPosts = posts.filter((p) => p.userId === user.id);
      points += userPosts.length * POINTS_CONFIG.post;
      posts.forEach((post) => {
        if (post.likedBy.includes(user.id)) points += POINTS_CONFIG.like;
        const userComments = post.comments.filter((c) => c.userId === user.id);
        points += userComments.length * POINTS_CONFIG.comment;
      });
      return { ...user, interactionPoints: points };
    });

    userPoints.sort((a, b) => b.interactionPoints - a.interactionPoints);
    const winners = userPoints.slice(0, count);

    // Create voucher
    winners.forEach((user) => {
      const voucher: Voucher = {
        id: `VOUCHER-${Date.now()}-${user.id}`,
        title: voucherCode,
        amount: parseInt(voucherValue),
        reason: voucherDescription,
        expiredAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        used: false,
      };

      const userVouchers = user.vouchers || [];
      userVouchers.push(voucher);
      updateExtendedUserFields(user.id, { vouchers: userVouchers });

      // Post to community
      const post: Post = {
        id: Date.now().toString() + user.id,
        type: "voucher",
        userId: user.id,
        userName: user.username,
        userAvatar: user.avatar || `https://ui-avatars.com/api/?name=${user.username}&background=random`,
        content: `🎉 Chúc mừng! Tôi vừa nhận được voucher ${voucherDescription} trị giá ${parseInt(voucherValue).toLocaleString()}đ từ VST Travel! 🎁\n\nCảm ơn cộng đồng đã ủng hộ! ❤️\n\n#Voucher #VSTTravel #ThanhVien`,
        hashtags: ["Voucher", "VSTTravel", "ThanhVien"],
        images: [],
        likes: 0,
        likedBy: [],
        comments: [],
        createdAt: new Date(),
        voucherId: voucher.id,
      };

      posts.unshift(post);
    });

    setToStorage(STORAGE_KEYS.POSTS, posts);

    alert(`Đã tặng voucher cho top ${count} users và đăng lên cộng đồng!`);
    setVoucherCode("");
    setVoucherValue("");
    setVoucherDescription("");
  };

  return (
    <div className="container py-6 max-w-6xl">
      <h1 className="text-3xl font-bold mb-6">Admin Tools</h1>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Calculate Points */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Tính điểm tương tác
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Cấu hình điểm:</p>
              <div className="flex items-center justify-between">
                <span>Đăng bài:</span>
                <Badge>{POINTS_CONFIG.post} điểm</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Like:</span>
                <Badge>{POINTS_CONFIG.like} điểm</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Comment:</span>
                <Badge>{POINTS_CONFIG.comment} điểm</Badge>
              </div>
            </div>
            <Button onClick={calculateUserPoints} className="w-full">
              <Trophy className="h-4 w-4 mr-2" />
              Tính điểm cho tất cả users
            </Button>
          </CardContent>
        </Card>

        {/* Give Voucher */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="h-5 w-5" />
              Tặng voucher
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Mã voucher</Label>
              <Input
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                placeholder="VSTTRAVEL2024"
              />
            </div>
            <div>
              <Label>Giá trị (VNĐ)</Label>
              <Input
                type="number"
                value={voucherValue}
                onChange={(e) => setVoucherValue(e.target.value)}
                placeholder="500000"
              />
            </div>
            <div>
              <Label>Mô tả</Label>
              <Input
                value={voucherDescription}
                onChange={(e) => setVoucherDescription(e.target.value)}
                placeholder="Giảm 500k cho tour"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={() => giveVoucherToTopUsers(3)} className="flex-1" variant="outline">
                Top 3 tuần
              </Button>
              <Button onClick={() => giveVoucherToTopUsers(10)} className="flex-1">
                Top 10 tháng
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Users */}
      {topUsers.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Top users tương tác
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {topUsers.map((user, index) => (
                <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant={index < 3 ? "default" : "outline"}>#{index + 1}</Badge>
                    <div>
                      <p className="font-semibold">{user.username}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{user.interactionPoints} điểm</p>
                    <p className="text-xs text-muted-foreground">
                      {user.vouchers?.length || 0} voucher
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

