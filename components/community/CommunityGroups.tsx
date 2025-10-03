"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Users, Plus, MessageCircle } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import type { CommunityGroup } from "@/lib/types";

const GROUPS_KEY = "vst_community_groups";

function getGroups(): CommunityGroup[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(GROUPS_KEY);
  if (!data) {
    // Initialize with demo groups
    const demoGroups: CommunityGroup[] = [
      {
        id: "1",
        name: "Du lịch Châu Á",
        description: "Nhóm chia sẻ kinh nghiệm du lịch các nước Châu Á",
        avatar: "https://images.unsplash.com/photo-1528127269322-539801943592?w=100&h=100&fit=crop",
        memberCount: 1234,
        members: ["1", "2"],
        createdBy: "1",
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Phượt Việt Nam",
        description: "Cộng đồng phượt thủ Việt Nam",
        avatar: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=100&h=100&fit=crop",
        memberCount: 856,
        members: ["1"],
        createdBy: "2",
        createdAt: new Date(),
      },
    ];
    localStorage.setItem(GROUPS_KEY, JSON.stringify(demoGroups));
    return demoGroups;
  }
  return JSON.parse(data);
}

function saveGroups(groups: CommunityGroup[]) {
  localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
}

interface CommunityGroupsProps {
  onGroupSelect?: (group: CommunityGroup) => void;
}

export function CommunityGroups({ onGroupSelect }: CommunityGroupsProps) {
  const { user } = useAuth();
  const [groups, setGroups] = useState<CommunityGroup[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newGroup, setNewGroup] = useState({
    name: "",
    description: "",
    avatar: "",
  });

  useEffect(() => {
    setGroups(getGroups());
  }, []);

  const handleCreateGroup = () => {
    if (!newGroup.name.trim() || !user) return;

    const group: CommunityGroup = {
      id: Date.now().toString(),
      name: newGroup.name,
      description: newGroup.description,
      avatar: newGroup.avatar || `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000)}?w=100&h=100&fit=crop`,
      memberCount: 1,
      members: [user.id],
      createdBy: user.id,
      createdAt: new Date(),
    };

    const updatedGroups = [...groups, group];
    setGroups(updatedGroups);
    saveGroups(updatedGroups);

    setNewGroup({ name: "", description: "", avatar: "" });
    setIsCreateDialogOpen(false);
  };

  const handleJoinGroup = (groupId: string) => {
    if (!user) return;

    const updatedGroups = groups.map((group) => {
      if (group.id === groupId) {
        if (group.members.includes(user.id)) {
          // Leave group
          return {
            ...group,
            members: group.members.filter((id) => id !== user.id),
            memberCount: group.memberCount - 1,
          };
        } else {
          // Join group
          return {
            ...group,
            members: [...group.members, user.id],
            memberCount: group.memberCount + 1,
          };
        }
      }
      return group;
    });

    setGroups(updatedGroups);
    saveGroups(updatedGroups);
  };

  const isUserInGroup = (group: CommunityGroup) => {
    return user ? group.members.includes(user.id) : false;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users className="h-5 w-5 text-primary" />
            Nhóm cộng đồng
          </CardTitle>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline">
                <Plus className="h-4 w-4 mr-1" />
                Tạo
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Tạo nhóm cộng đồng</DialogTitle>
                <DialogDescription>
                  Tạo nhóm mới để kết nối với những người có cùng sở thích du lịch
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="group-name">Tên nhóm</Label>
                  <Input
                    id="group-name"
                    placeholder="Ví dụ: Du lịch Châu Âu"
                    value={newGroup.name}
                    onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="group-description">Mô tả</Label>
                  <Textarea
                    id="group-description"
                    placeholder="Mô tả về nhóm..."
                    value={newGroup.description}
                    onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="group-avatar">URL ảnh đại diện (tùy chọn)</Label>
                  <Input
                    id="group-avatar"
                    placeholder="https://..."
                    value={newGroup.avatar}
                    onChange={(e) => setNewGroup({ ...newGroup, avatar: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Hủy
                </Button>
                <Button onClick={handleCreateGroup} disabled={!newGroup.name.trim()}>
                  Tạo nhóm
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {groups.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Chưa có nhóm nào. Hãy tạo nhóm đầu tiên!
          </p>
        ) : (
          groups.map((group) => (
            <div
              key={group.id}
              className="flex items-start gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors"
            >
              <img
                src={group.avatar}
                alt={group.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm truncate">{group.name}</h4>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {group.description}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {group.memberCount} thành viên
                </p>
                <div className="flex gap-2 mt-2">
                  <Button
                    size="sm"
                    variant={isUserInGroup(group) ? "secondary" : "default"}
                    onClick={() => handleJoinGroup(group.id)}
                    className="h-7 text-xs"
                  >
                    {isUserInGroup(group) ? "Đã tham gia" : "Tham gia"}
                  </Button>
                  {isUserInGroup(group) && onGroupSelect && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onGroupSelect(group)}
                      className="h-7 text-xs"
                    >
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Chat
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

