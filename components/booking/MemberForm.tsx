"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X } from "lucide-react";
import { getMemberType, type BookingMember } from "@/lib/booking-types";

interface MemberFormProps {
  open: boolean;
  onClose: () => void;
  onAdd: (member: BookingMember) => void;
  editMember?: BookingMember;
}

export default function MemberForm({ open, onClose, onAdd, editMember }: MemberFormProps) {
  const [fullName, setFullName] = useState(editMember?.fullName || "");
  const [dateOfBirth, setDateOfBirth] = useState(editMember?.dateOfBirth || "");
  const [relationship, setRelationship] = useState(editMember?.relationship || "");
  const [idNumber, setIdNumber] = useState(editMember?.idNumber || "");
  const [type, setType] = useState<"adult" | "child">(editMember?.type || "adult");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      alert("Vui lòng nhập họ tên");
      return;
    }

    const member: BookingMember = {
      id: editMember?.id || Date.now().toString() + Math.random(),
      fullName: fullName.trim(),
      dateOfBirth: dateOfBirth || undefined,
      relationship: relationship || undefined,
      idNumber: idNumber || undefined,
      type: dateOfBirth ? getMemberType(dateOfBirth) : type,
    };

    onAdd(member);
    handleClose();
  };

  const handleClose = () => {
    setFullName("");
    setDateOfBirth("");
    setRelationship("");
    setIdNumber("");
    setType("adult");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editMember ? "Sửa thành viên" : "Thêm thành viên"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="fullName">Họ và tên *</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nguyễn Văn A"
              required
            />
          </div>

          <div>
            <Label htmlFor="dateOfBirth">Ngày sinh</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Loại thành viên sẽ tự động xác định dựa trên ngày sinh (dưới 12 tuổi = trẻ em)
            </p>
          </div>

          <div>
            <Label htmlFor="relationship">Quan hệ</Label>
            <Select value={relationship} onValueChange={setRelationship}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn quan hệ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Bản thân">Bản thân</SelectItem>
                <SelectItem value="Vợ/Chồng">Vợ/Chồng</SelectItem>
                <SelectItem value="Con">Con</SelectItem>
                <SelectItem value="Cha/Mẹ">Cha/Mẹ</SelectItem>
                <SelectItem value="Anh/Chị/Em">Anh/Chị/Em</SelectItem>
                <SelectItem value="Bạn bè">Bạn bè</SelectItem>
                <SelectItem value="Khác">Khác</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="idNumber">CCCD/CMND (tùy chọn)</Label>
            <Input
              id="idNumber"
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              placeholder="001234567890"
            />
          </div>

          {!dateOfBirth && (
            <div>
              <Label htmlFor="type">Loại</Label>
              <Select value={type} onValueChange={(v) => setType(v as "adult" | "child")}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="adult">Người lớn</SelectItem>
                  <SelectItem value="child">Trẻ em</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex gap-2">
            <Button type="submit" className="flex-1">
              <Plus className="h-4 w-4 mr-2" />
              {editMember ? "Cập nhật" : "Thêm"}
            </Button>
            <Button type="button" variant="outline" onClick={handleClose}>
              <X className="h-4 w-4 mr-2" />
              Hủy
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

