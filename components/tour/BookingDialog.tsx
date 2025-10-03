"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, UserPlus, FileText, QrCode, Check, Database } from "lucide-react";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/lib/auth-store";
import { formatCurrency } from "@/lib/utils";
import { calculateTotalPrice, formatPriceBreakdown } from "@/lib/price";
import { getMemberType, type BookingMember } from "@/lib/booking-types";
import { getExtendedUser } from "@/lib/user-extensions";
import { setToStorage, getFromStorage, STORAGE_KEYS } from "@/lib/storage";
import type { Order, OrderMember } from "@/lib/types";

import MemberForm from "../booking/MemberForm";
import { MemberList } from "../booking/MemberList";
import CSVImport from "../booking/CSVImport";
import QRScanner from "../booking/QRScanner";
import { normalizeDateDDMMYYYY, calculateAge, getMemberTypeFromAge, type CCCDBatchResult } from "@/lib/cccd";

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tour: {
    slug: string;
    title: string;
    price: number;
    departureDates: string[];
  };
}

export function BookingDialog({ open, onOpenChange, tour }: BookingDialogProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  // Members management
  const [members, setMembers] = useState<BookingMember[]>([]);
  const [memberFormOpen, setMemberFormOpen] = useState(false);
  const [csvImportOpen, setCSVImportOpen] = useState(false);
  const [qrScannerOpen, setQRScannerOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<BookingMember | undefined>();
  const [kycBatchAvailable, setKycBatchAvailable] = useState(false);

  // Contact info
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [departureDate, setDepartureDate] = useState("");

  // Load user info
  useEffect(() => {
    if (user) {
      setContactName(user.fullName || "");
      setContactPhone(user.phone || "");
      setContactEmail(user.email || "");
    }
  }, [user]);

  // Check KYC batch availability
  useEffect(() => {
    if (typeof window !== "undefined") {
      const batch = sessionStorage.getItem("vst_kyc_batch");
      setKycBatchAvailable(!!batch);
    }
  }, [open]);

  // Calculate price
  const priceBreakdown = calculateTotalPrice(members, tour.price, 0.3);

  // Handlers
  const handleAddMember = (member: BookingMember) => {
    if (editingMember) {
      setMembers(members.map((m) => (m.id === member.id ? member : m)));
      setEditingMember(undefined);
    } else {
      setMembers([...members, member]);
    }
  };

  const handleEditMember = (member: BookingMember) => {
    setEditingMember(member);
    setMemberFormOpen(true);
  };

  const handleRemoveMember = (memberId: string) => {
    setMembers(members.filter((m) => m.id !== memberId));
  };

  const handleImportCSV = (importedMembers: BookingMember[]) => {
    setMembers([...members, ...importedMembers]);
  };

  const handleQRScan = (scannedData: Partial<BookingMember>) => {
    const member: BookingMember = {
      id: Date.now().toString() + Math.random(),
      fullName: scannedData.fullName || "",
      dateOfBirth: scannedData.dateOfBirth,
      idNumber: scannedData.idNumber,
      type: scannedData.type || "adult",
      age: scannedData.age,
    };
    setMembers([...members, member]);
  };

  const handleImportKycBatch = () => {
    if (typeof window === "undefined") return;

    const batchData = sessionStorage.getItem("vst_kyc_batch");
    if (!batchData) {
      alert("Không tìm thấy dữ liệu KYC batch");
      return;
    }

    try {
      const results: CCCDBatchResult[] = JSON.parse(batchData);
      const successResults = results.filter((r) => r.ok && r.fullName && r.cccd);

      if (successResults.length === 0) {
        alert("Không có dữ liệu hợp lệ để import");
        return;
      }

      const newMembers: BookingMember[] = successResults.map((result) => {
        const birthDate = normalizeDateDDMMYYYY(result.dob || "");
        const age = calculateAge(result.dob || "");
        const type = getMemberTypeFromAge(age);

        return {
          id: Date.now().toString() + Math.random(),
          fullName: result.fullName!,
          dateOfBirth: birthDate,
          idNumber: result.cccd,
          type,
          age,
        };
      });

      setMembers([...members, ...newMembers]);
      alert(`Đã import ${newMembers.length} thành viên từ KYC batch`);
    } catch (error) {
      alert("Lỗi khi đọc dữ liệu KYC batch");
    }
  };

  const handleAddSelf = (checked: boolean) => {
    if (checked && user) {
      const extUser = getExtendedUser(user.id);
      const selfMember: BookingMember = {
        id: "self-" + user.id,
        fullName: user.fullName || "",
        dateOfBirth: extUser?.birthDate,
        relationship: "Bản thân",
        type: extUser?.birthDate ? getMemberType(extUser.birthDate) : "adult",
      };
      setMembers([...members, selfMember]);
    } else {
      setMembers(members.filter((m) => !m.id.startsWith("self-")));
    }
  };

  const handleAddFamilyMember = (familyMember: any, checked: boolean) => {
    if (checked) {
      const member: BookingMember = {
        id: "family-" + familyMember.id,
        fullName: familyMember.fullName,
        dateOfBirth: familyMember.birthDate,
        relationship: familyMember.relationship,
        idNumber: familyMember.idCard,
        type: familyMember.birthDate ? getMemberType(familyMember.birthDate) : "adult",
      };
      setMembers([...members, member]);
    } else {
      setMembers(members.filter((m) => m.id !== "family-" + familyMember.id));
    }
  };

  const handleSubmit = () => {
    if (!isAuthenticated) {
      onOpenChange(false);
      router.push("/login");
      return;
    }

    if (members.length === 0) {
      alert("Vui lòng thêm ít nhất 1 thành viên");
      return;
    }

    if (!departureDate) {
      alert("Vui lòng chọn ngày khởi hành");
      return;
    }

    if (!contactName || !contactPhone || !contactEmail) {
      alert("Vui lòng điền đầy đủ thông tin liên hệ");
      return;
    }

    // Create order
    const order: Order = {
      id: "ORD" + Date.now(),
      userId: user!.id,
      type: "tour",
      title: tour.title,
      details: {
        tourSlug: tour.slug,
        fullName: contactName,
        email: contactEmail,
        phone: contactPhone,
        adults: priceBreakdown.adults,
        children: priceBreakdown.children,
        departureDate,
      },
      members: members.map((m) => ({
        id: m.id,
        fullName: m.fullName,
        dateOfBirth: m.dateOfBirth,
        relationship: m.relationship,
        idNumber: m.idNumber,
        type: m.type,
        age: m.age,
      })),
      totalAmount: priceBreakdown.total,
      status: "PendingPayment",
      createdAt: new Date(),
      updatedAt: new Date(),
      history: [
        {
          timestamp: new Date(),
          action: "Đơn hàng được tạo",
          note: `${members.length} thành viên, khởi hành ${new Date(departureDate).toLocaleDateString("vi-VN")}`,
        },
      ],
    };

    // Save to localStorage
    const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
    orders.push(order);
    setToStorage(STORAGE_KEYS.ORDERS, orders);

    onOpenChange(false);
    router.push(`/orders/${order.id}`);
  };

  const extUser = user ? getExtendedUser(user.id) : null;
  const familyMembers = extUser?.familyMembers || [];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Đặt tour: {tour.title}</DialogTitle>
            <DialogDescription>
              Thêm thành viên đi tour và điền thông tin liên hệ
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Quick Add Section */}
            <div className="space-y-4">
              <h3 className="font-semibold">Thêm nhanh</h3>

              {/* Add Self */}
              {user && (
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="add-self"
                    onCheckedChange={handleAddSelf}
                    checked={members.some((m) => m.id.startsWith("self-"))}
                  />
                  <Label htmlFor="add-self" className="cursor-pointer">
                    Thêm tôi vào danh sách ({user.fullName})
                  </Label>
                </div>
              )}

              {/* Add Family Members */}
              {familyMembers.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Thành viên gia đình:</p>
                  {familyMembers.map((fm) => (
                    <div key={fm.id} className="flex items-center gap-2">
                      <Checkbox
                        id={`family-${fm.id}`}
                        onCheckedChange={(checked) => handleAddFamilyMember(fm, checked as boolean)}
                        checked={members.some((m) => m.id === `family-${fm.id}`)}
                      />
                      <Label htmlFor={`family-${fm.id}`} className="cursor-pointer">
                        {fm.fullName} ({fm.relationship})
                      </Label>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Separator />

            {/* Add Member Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEditingMember(undefined);
                  setMemberFormOpen(true);
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Thêm thành viên
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => setCSVImportOpen(true)}
              >
                <FileText className="h-4 w-4 mr-2" />
                Nhập CSV
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => setQRScannerOpen(true)}
              >
                <QrCode className="h-4 w-4 mr-2" />
                Quét QR CCCD
              </Button>

              {kycBatchAvailable && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleImportKycBatch}
                >
                  <Database className="h-4 w-4 mr-2" />
                  Nhập từ KYC batch
                </Button>
              )}
            </div>

            <Separator />

            {/* Members List */}
            <div>
              <h3 className="font-semibold mb-4">Danh sách thành viên</h3>
              <MemberList
                members={members}
                onEdit={handleEditMember}
                onRemove={handleRemoveMember}
              />
            </div>

            <Separator />

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="font-semibold">Thông tin liên hệ</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contactName">Họ tên *</Label>
                  <Input
                    id="contactName"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                  />
                </div>

                <div>
                  <Label htmlFor="contactPhone">Số điện thoại *</Label>
                  <Input
                    id="contactPhone"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="0912345678"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="contactEmail">Email *</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="email@example.com"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Departure Date */}
            <div>
              <Label htmlFor="departureDate">Ngày khởi hành *</Label>
              <select
                id="departureDate"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full border rounded-md p-2"
              >
                <option value="">Chọn ngày khởi hành</option>
                {tour.departureDates.map((date) => (
                  <option key={date} value={date}>
                    {new Date(date).toLocaleDateString("vi-VN", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </option>
                ))}
              </select>
            </div>

            <Separator />

            {/* Price Summary */}
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <h3 className="font-semibold">Tổng chi phí</h3>

              {priceBreakdown.adults > 0 && (
                <div className="flex justify-between text-sm">
                  <span>{priceBreakdown.adults} người lớn × {formatCurrency(priceBreakdown.adultPrice)}</span>
                  <span>{formatCurrency(priceBreakdown.adults * priceBreakdown.adultPrice)}</span>
                </div>
              )}

              {priceBreakdown.children > 0 && (
                <div className="flex justify-between text-sm">
                  <span>{priceBreakdown.children} trẻ em × {formatCurrency(priceBreakdown.childPrice)}</span>
                  <span>{formatCurrency(priceBreakdown.children * priceBreakdown.childPrice)}</span>
                </div>
              )}

              {priceBreakdown.discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Giảm giá trẻ em</span>
                  <span>-{formatCurrency(priceBreakdown.discount)}</span>
                </div>
              )}

              <Separator />

              <div className="flex justify-between font-bold text-lg">
                <span>Tổng cộng</span>
                <span className="text-primary">{formatCurrency(priceBreakdown.total)}</span>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-2">
              <Button
                type="button"
                onClick={handleSubmit}
                className="flex-1"
                size="lg"
                disabled={members.length === 0}
              >
                <Check className="h-5 w-5 mr-2" />
                Xác nhận đặt tour
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Hủy
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialogs */}
      <MemberForm
        open={memberFormOpen}
        onClose={() => {
          setMemberFormOpen(false);
          setEditingMember(undefined);
        }}
        onAdd={handleAddMember}
        editMember={editingMember}
      />

      <CSVImport
        open={csvImportOpen}
        onClose={() => setCSVImportOpen(false)}
        onImport={handleImportCSV}
      />

      <QRScanner
        open={qrScannerOpen}
        onClose={() => setQRScannerOpen(false)}
        onScan={handleQRScan}
      />
    </>
  );
}

