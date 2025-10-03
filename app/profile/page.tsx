"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, Users, ShieldCheck, Upload, Plus, Trash2, CheckCircle, Edit } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { getExtendedUser, updateExtendedUserFields, type ExtendedUser } from "@/lib/user-extensions";
import { formatCurrency } from "@/lib/utils";
import { getFromStorage, STORAGE_KEYS } from "@/lib/storage";
import type { FamilyMember, KYC, Order } from "@/lib/types";
import KycBatchReader from "@/components/profile/KycBatchReader";
import { AvatarUploader } from "@/components/profile/AvatarUploader";
import { PortraitUploader } from "@/components/profile/PortraitUploader";
import { AppHeader } from "@/components/layout/AppHeader";
import { normalizeDateDDMMYYYY, calculateAge, type CCCDBatchResult } from "@/lib/cccd";

export default function ProfilePage() {
  const router = useRouter();
  const { user: authUser, updateUserProfile } = useAuth();
  const [user, setUser] = useState<ExtendedUser | null>(null);
  const [activeTab, setActiveTab] = useState("info");

  // Family members
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [newMember, setNewMember] = useState<Partial<FamilyMember> & { dateOfBirth?: string; idNumber?: string }>({});
  const [showAddMember, setShowAddMember] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [editingMember, setEditingMember] = useState<Partial<FamilyMember> & { dateOfBirth?: string; idNumber?: string }>({});

  // KYC
  const [kycData, setKycData] = useState<Partial<KYC> & { idNumber?: string; fullName?: string; dateOfBirth?: string; address?: string }>({});
  const [kycImage, setKycImage] = useState<string>("");

  // Profile edit
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!authUser) {
      router.push("/login");
      return;
    }

    const extUser = getExtendedUser(authUser.id);
    if (extUser) {
      setUser(extUser);
      setFamilyMembers(extUser.familyMembers || []);
      setKycData(extUser.kyc || {});
      setFullName(extUser.fullName || "");
      setPhone(extUser.phone || "");
      setEmail(extUser.email || "");
    }
  }, [authUser, router]);

  const calculateSpentTotal = () => {
    if (!authUser) return 0;
    const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
    const userOrders = orders.filter(
      (o) => o.userId === authUser.id && (o.status === "Completed" || o.status === "Processing")
    );
    return userOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  };

  const handleUpdateProfile = () => {
    if (!authUser) return;

    updateUserProfile({ fullName, phone, email });
    updateExtendedUserFields(authUser.id, { fullName, phone, email });
    alert("Cập nhật thông tin thành công!");
  };

  const handleAddFamilyMember = () => {
    if (!authUser || !newMember.fullName || !newMember.relationship) {
      alert("Vui lòng điền đầy đủ thông tin");
      return;
    }

    const member: FamilyMember = {
      id: Date.now().toString(),
      fullName: newMember.fullName,
      relationship: newMember.relationship,
      birthDate: newMember.dateOfBirth || "",
      idCard: newMember.idNumber,
      address: (newMember as any).address,
      birthplace: (newMember as any).birthplace,
      issueDate: (newMember as any).issueDate,
      portrait: (newMember as any).portrait,
      cccdFront: (newMember as any).cccdFront,
      cccdBack: (newMember as any).cccdBack,
    } as any;

    const updated = [...familyMembers, member];
    setFamilyMembers(updated);
    updateExtendedUserFields(authUser.id, { familyMembers: updated });
    setNewMember({});
    setShowAddMember(false);
    alert("Thêm thành viên thành công!");
  };

  const handleRemoveFamilyMember = (id: string) => {
    if (!authUser) return;
    const updated = familyMembers.filter((m) => m.id !== id);
    setFamilyMembers(updated);
    updateExtendedUserFields(authUser.id, { familyMembers: updated });
  };

  const handleEditMember = (member: FamilyMember) => {
    setEditingMemberId(member.id);
    setEditingMember({
      fullName: member.fullName,
      relationship: member.relationship,
      dateOfBirth: member.birthDate,
      idNumber: member.idCard,
      address: (member as any).address,
      birthplace: (member as any).birthplace,
      issueDate: (member as any).issueDate,
      portrait: (member as any).portrait,
      cccdFront: (member as any).cccdFront,
      cccdBack: (member as any).cccdBack,
    } as any);
  };

  const handleSaveEdit = () => {
    if (!authUser || !editingMemberId) return;
    if (!editingMember.fullName || !editingMember.relationship) {
      alert("Vui lòng nhập đầy đủ họ tên và quan hệ");
      return;
    }

    const updated = familyMembers.map((m) =>
      m.id === editingMemberId
        ? {
            ...m,
            fullName: editingMember.fullName!,
            relationship: editingMember.relationship!,
            birthDate: editingMember.dateOfBirth || "",
            idCard: editingMember.idNumber,
            address: (editingMember as any).address,
            birthplace: (editingMember as any).birthplace,
            issueDate: (editingMember as any).issueDate,
            portrait: (editingMember as any).portrait,
            cccdFront: (editingMember as any).cccdFront,
            cccdBack: (editingMember as any).cccdBack,
          }
        : m
    );

    setFamilyMembers(updated);
    updateExtendedUserFields(authUser.id, { familyMembers: updated });
    setEditingMemberId(null);
    setEditingMember({});
    alert("Cập nhật thành công!");
  };

  const handleCancelEdit = () => {
    setEditingMemberId(null);
    setEditingMember({});
  };

  const handleKYCImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setKycImage(dataUrl);
      // TODO: Decode QR from image using jsqr/zxing (lazy load)
      alert("Ảnh đã tải lên. Tính năng đọc QR sẽ được bổ sung sau.");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitKYC = () => {
    if (!authUser || !kycData.idNumber) {
      alert("Vui lòng điền đầy đủ thông tin CCCD");
      return;
    }

    const kyc: KYC = {
      idCard: kycData.idNumber,
      issueDate: kycData.issueDate || "",
      issuePlace: kycData.issuePlace || "",
      verified: true,
      verifiedAt: new Date(),
    };

    updateExtendedUserFields(authUser.id, { kyc, verified: true });
    setKycData({ ...kycData, ...kyc });
    alert("Xác thực KYC thành công!");
  };

  const handleAvatarUpload = (imageData: string) => {
    if (!authUser) return;
    updateExtendedUserFields(authUser.id, { avatar: imageData });
    setUser({ ...user!, avatar: imageData });
    alert("Cập nhật ảnh đại diện thành công!");
  };

  const handleMemberPortraitUpload = (memberId: string, imageData: string) => {
    if (!authUser) return;
    const updated = familyMembers.map((m) =>
      m.id === memberId ? { ...m, portrait: imageData } : m
    );
    setFamilyMembers(updated);
    updateExtendedUserFields(authUser.id, { familyMembers: updated });
    alert("Cập nhật ảnh chân dung thành công!");
  };

  const handleAddBatchToFamily = (results: CCCDBatchResult[]) => {
    if (!authUser) return;

    const existingCCCDs = new Set(familyMembers.map((m) => m.idCard).filter(Boolean));
    const newMembers: FamilyMember[] = [];

    results.forEach((result) => {
      if (!result.ok || !result.cccd || !result.fullName) return;

      // Skip duplicates
      if (existingCCCDs.has(result.cccd)) return;

      const birthDate = normalizeDateDDMMYYYY(result.dob || "");
      const age = calculateAge(result.dob || "");

      newMembers.push({
        id: Date.now().toString() + Math.random(),
        fullName: result.fullName,
        relationship: age < 18 ? "Con" : "Người thân",
        birthDate,
        idCard: result.cccd,
      });
    });

    if (newMembers.length === 0) {
      alert("Không có thành viên mới để thêm (có thể đã tồn tại)");
      return;
    }

    const updated = [...familyMembers, ...newMembers];
    setFamilyMembers(updated);
    updateExtendedUserFields(authUser.id, { familyMembers: updated });
    alert(`Đã thêm ${newMembers.length} thành viên vào danh sách gia đình!`);
  };

  if (!authUser || !user) {
    return null;
  }

  const spentTotal = calculateSpentTotal();

  return (
    <>
      <AppHeader />
      <div className="container py-6 max-w-4xl">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={authUser.avatar} />
              <AvatarFallback>{authUser.username[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">{authUser.username}</h2>
                {user.verified && (
                  <Badge variant="default" className="gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Đã xác thực
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground">{authUser.email}</p>
              <p className="text-sm mt-2">
                <span className="font-semibold">Tổng chi tiêu:</span>{" "}
                <span className="text-primary font-bold">{formatCurrency(spentTotal)}</span>
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="info">
                <User className="h-4 w-4 mr-2" />
                Thông tin
              </TabsTrigger>
              <TabsTrigger value="family">
                <Users className="h-4 w-4 mr-2" />
                Gia đình
              </TabsTrigger>
              <TabsTrigger value="kyc">
                <ShieldCheck className="h-4 w-4 mr-2" />
                KYC
              </TabsTrigger>
            </TabsList>

            {/* Info Tab */}
            <TabsContent value="info" className="space-y-4">
              {/* Avatar Upload */}
              <AvatarUploader
                currentAvatar={user.avatar}
                userName={authUser.fullName || authUser.username}
                onUpload={handleAvatarUpload}
              />

              <div className="space-y-4">
                <div>
                  <Label>Họ và tên</Label>
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Nguyễn Văn A" />
                </div>
                <div>
                  <Label>Số điện thoại</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0901234567" />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
                </div>
                <Button onClick={handleUpdateProfile} className="w-full">
                  Cập nhật thông tin
                </Button>
              </div>
            </TabsContent>

            {/* Family Tab */}
            <TabsContent value="family" className="space-y-4">
              {/* Hướng dẫn chụp chân dung */}
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    Hướng dẫn chụp ảnh chân dung
                  </h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Chụp ảnh rõ mặt, không đeo kính/trang sức</li>
                    <li>• Tóc gọn gàng, không che mặt</li>
                    <li>• Ngồi đối diện camera, dựa lưng vào tường</li>
                    <li>• Ánh sáng đầy đủ, nền trơn màu</li>
                    <li>• Kích thước tối đa: 5MB</li>
                  </ul>
                </CardContent>
              </Card>

              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Thành viên gia đình</h3>
                <Button size="sm" onClick={() => setShowAddMember(!showAddMember)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm
                </Button>
              </div>

              {showAddMember && (
                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <div>
                      <Label>Họ và tên *</Label>
                      <Input
                        value={newMember.fullName || ""}
                        onChange={(e) => setNewMember({ ...newMember, fullName: e.target.value })}
                        placeholder="Nguyễn Văn B"
                      />
                    </div>
                    <div>
                      <Label>Quan hệ *</Label>
                      <select
                        value={newMember.relationship || ""}
                        onChange={(e) => setNewMember({ ...newMember, relationship: e.target.value })}
                        className="w-full h-10 px-3 rounded-md border border-input bg-background"
                      >
                        <option value="">Chọn quan hệ</option>
                        <option value="Vợ/Chồng">Vợ/Chồng</option>
                        <option value="Con">Con</option>
                        <option value="Bố/Mẹ">Bố/Mẹ</option>
                        <option value="Anh/Chị/Em">Anh/Chị/Em</option>
                      </select>
                    </div>
                    <div>
                      <Label>Ngày sinh</Label>
                      <Input
                        type="date"
                        value={newMember.dateOfBirth || ""}
                        onChange={(e) => setNewMember({ ...newMember, dateOfBirth: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>CCCD/CMND</Label>
                      <Input
                        value={newMember.idNumber || ""}
                        onChange={(e) => setNewMember({ ...newMember, idNumber: e.target.value })}
                        placeholder="001234567890"
                      />
                    </div>
                    <div>
                      <Label>Địa chỉ</Label>
                      <Input
                        value={(newMember as any).address || ""}
                        onChange={(e) => setNewMember({ ...newMember, address: e.target.value } as any)}
                        placeholder="123 Đường ABC, Quận 1, TP.HCM"
                      />
                    </div>
                    <div>
                      <Label>Nơi sinh</Label>
                      <Input
                        value={(newMember as any).birthplace || ""}
                        onChange={(e) => setNewMember({ ...newMember, birthplace: e.target.value } as any)}
                        placeholder="TP.HCM"
                      />
                    </div>
                    <div>
                      <Label>Ngày cấp CCCD</Label>
                      <Input
                        type="date"
                        value={(newMember as any).issueDate || ""}
                        onChange={(e) => setNewMember({ ...newMember, issueDate: e.target.value } as any)}
                      />
                    </div>

                    {/* Upload 3 ảnh */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                      <PortraitUploader
                        label="Ảnh chân dung"
                        currentImage={(newMember as any).portrait}
                        onUpload={(img) => setNewMember({ ...newMember, portrait: img } as any)}
                        onRemove={() => setNewMember({ ...newMember, portrait: undefined } as any)}
                        required
                        autoWhiteBackground
                      />
                      <PortraitUploader
                        label="CCCD mặt trước"
                        currentImage={(newMember as any).cccdFront}
                        onUpload={(img) => setNewMember({ ...newMember, cccdFront: img } as any)}
                        onRemove={() => setNewMember({ ...newMember, cccdFront: undefined } as any)}
                      />
                      <PortraitUploader
                        label="CCCD mặt sau"
                        currentImage={(newMember as any).cccdBack}
                        onUpload={(img) => setNewMember({ ...newMember, cccdBack: img } as any)}
                        onRemove={() => setNewMember({ ...newMember, cccdBack: undefined } as any)}
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={handleAddFamilyMember} className="flex-1">
                        Thêm
                      </Button>
                      <Button variant="outline" onClick={() => setShowAddMember(false)} className="flex-1">
                        Hủy
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="space-y-2">
                {familyMembers.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">Chưa có thành viên nào</p>
                ) : (
                  familyMembers.map((member) => (
                    <Card key={member.id}>
                      <CardContent className="p-4">
                        {editingMemberId === member.id ? (
                          // Edit mode
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="text-sm font-medium">Họ tên</label>
                                <Input
                                  value={editingMember.fullName || ""}
                                  onChange={(e) => setEditingMember({ ...editingMember, fullName: e.target.value })}
                                  placeholder="Họ tên"
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium">Quan hệ</label>
                                <Input
                                  value={editingMember.relationship || ""}
                                  onChange={(e) => setEditingMember({ ...editingMember, relationship: e.target.value })}
                                  placeholder="Quan hệ"
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium">Ngày sinh</label>
                                <Input
                                  type="date"
                                  value={editingMember.dateOfBirth || ""}
                                  onChange={(e) => setEditingMember({ ...editingMember, dateOfBirth: e.target.value })}
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium">Số CCCD</label>
                                <Input
                                  value={editingMember.idNumber || ""}
                                  onChange={(e) => setEditingMember({ ...editingMember, idNumber: e.target.value })}
                                  placeholder="Số CCCD"
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium">Địa chỉ</label>
                                <Input
                                  value={(editingMember as any).address || ""}
                                  onChange={(e) => setEditingMember({ ...editingMember, address: e.target.value } as any)}
                                  placeholder="Địa chỉ"
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium">Nơi sinh</label>
                                <Input
                                  value={(editingMember as any).birthplace || ""}
                                  onChange={(e) => setEditingMember({ ...editingMember, birthplace: e.target.value } as any)}
                                  placeholder="Nơi sinh"
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium">Ngày cấp CCCD</label>
                                <Input
                                  type="date"
                                  value={(editingMember as any).issueDate || ""}
                                  onChange={(e) => setEditingMember({ ...editingMember, issueDate: e.target.value } as any)}
                                />
                              </div>
                            </div>

                            {/* Upload 3 ảnh */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                              <PortraitUploader
                                label="Ảnh chân dung"
                                currentImage={(editingMember as any).portrait}
                                onUpload={(img) => setEditingMember({ ...editingMember, portrait: img } as any)}
                                onRemove={() => setEditingMember({ ...editingMember, portrait: undefined } as any)}
                                required
                                autoWhiteBackground
                              />
                              <PortraitUploader
                                label="CCCD mặt trước"
                                currentImage={(editingMember as any).cccdFront}
                                onUpload={(img) => setEditingMember({ ...editingMember, cccdFront: img } as any)}
                                onRemove={() => setEditingMember({ ...editingMember, cccdFront: undefined } as any)}
                              />
                              <PortraitUploader
                                label="CCCD mặt sau"
                                currentImage={(editingMember as any).cccdBack}
                                onUpload={(img) => setEditingMember({ ...editingMember, cccdBack: img } as any)}
                                onRemove={() => setEditingMember({ ...editingMember, cccdBack: undefined } as any)}
                              />
                            </div>

                            <div className="flex gap-2 justify-end">
                              <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                                Hủy
                              </Button>
                              <Button size="sm" onClick={handleSaveEdit}>
                                Lưu
                              </Button>
                            </div>
                          </div>
                        ) : (
                          // View mode
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold">{member.fullName}</p>
                              <p className="text-sm text-muted-foreground">{member.relationship}</p>
                              {member.birthDate && (
                                <p className="text-xs text-muted-foreground">Sinh: {member.birthDate}</p>
                              )}
                              {member.idCard && (
                                <p className="text-xs text-muted-foreground">CCCD: {member.idCard}</p>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button variant="ghost" size="sm" onClick={() => handleEditMember(member)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleRemoveFamilyMember(member.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>

            {/* KYC Tab */}
            <TabsContent value="kyc" className="space-y-4">
              {user.verified && kycData.verified ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 mx-auto text-green-600 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Tài khoản đã xác thực</h3>
                  <p className="text-muted-foreground">
                    Xác thực lúc: {kycData.verifiedAt && new Date(kycData.verifiedAt).toLocaleString("vi-VN")}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-4">Nhập thông tin thủ công</h4>
                    <div className="space-y-4">
                      <div>
                        <Label>Số CCCD *</Label>
                        <Input
                          value={kycData.idNumber || ""}
                          onChange={(e) => setKycData({ ...kycData, idNumber: e.target.value })}
                          placeholder="001234567890"
                        />
                      </div>
                      <div>
                        <Label>Họ và tên *</Label>
                        <Input
                          value={kycData.fullName || ""}
                          onChange={(e) => setKycData({ ...kycData, fullName: e.target.value })}
                          placeholder="NGUYỄN VĂN A"
                        />
                      </div>
                      <div>
                        <Label>Ngày sinh</Label>
                        <Input
                          type="date"
                          value={kycData.dateOfBirth || ""}
                          onChange={(e) => setKycData({ ...kycData, dateOfBirth: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Địa chỉ</Label>
                        <Input
                          value={kycData.address || ""}
                          onChange={(e) => setKycData({ ...kycData, address: e.target.value })}
                          placeholder="123 Đường ABC, Quận 1, TP.HCM"
                        />
                      </div>
                      <Button onClick={handleSubmitKYC} className="w-full">
                        Xác thực tài khoản
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Batch KYC Reader */}
              <div className="border-t pt-4">
                <KycBatchReader onAddToFamily={handleAddBatchToFamily} />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
    </>
  );
}

