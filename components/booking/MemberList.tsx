"use client";

import { Edit, Trash2, User, Baby } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BookingMember } from "@/lib/booking-types";

interface MemberListProps {
  members: BookingMember[];
  onEdit: (member: BookingMember) => void;
  onRemove: (memberId: string) => void;
}

export function MemberList({ members, onEdit, onRemove }: MemberListProps) {
  if (members.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <User className="h-12 w-12 mx-auto mb-2 opacity-50" />
        <p>Chưa có thành viên nào</p>
        <p className="text-sm">Vui lòng thêm thành viên đi tour</p>
      </div>
    );
  }

  const adults = members.filter((m) => m.type === "adult").length;
  const children = members.filter((m) => m.type === "child").length;

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="flex items-center gap-4 text-sm">
        <Badge variant="secondary" className="flex items-center gap-1">
          <User className="h-3 w-3" />
          {adults} người lớn
        </Badge>
        {children > 0 && (
          <Badge variant="secondary" className="flex items-center gap-1">
            <Baby className="h-3 w-3" />
            {children} trẻ em
          </Badge>
        )}
        <span className="text-muted-foreground">
          Tổng: {members.length} người
        </span>
      </div>

      {/* Members List */}
      <div className="space-y-2">
        {members.map((member) => (
          <Card key={member.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${member.type === "adult" ? "bg-blue-100" : "bg-green-100"}`}>
                    {member.type === "adult" ? (
                      <User className="h-4 w-4 text-blue-600" />
                    ) : (
                      <Baby className="h-4 w-4 text-green-600" />
                    )}
                  </div>

                  <div>
                    <p className="font-semibold">{member.fullName}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {member.relationship && <span>{member.relationship}</span>}
                      {member.dateOfBirth && (
                        <>
                          <span>•</span>
                          <span>{new Date(member.dateOfBirth).toLocaleDateString("vi-VN")}</span>
                        </>
                      )}
                      {member.age !== undefined && (
                        <>
                          <span>•</span>
                          <span>{member.age} tuổi</span>
                        </>
                      )}
                    </div>
                    {member.idNumber && (
                      <p className="text-xs text-muted-foreground mt-1">
                        CCCD: {member.idNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(member)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemove(member.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

