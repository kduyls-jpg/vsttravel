"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, CheckCircle, MessageSquare } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { getFromStorage, setToStorage, STORAGE_KEYS } from "@/lib/storage";
import { formatCurrency } from "@/lib/utils";
import type { Order, Ticket } from "@/lib/types";
import dynamic from "next/dynamic";

// Lazy load QR component
const QRPaymentDialog = dynamic(() => import("@/components/orders/QRPaymentDialog"), {
  ssr: false,
  loading: () => <div className="text-center py-4">Đang tải...</div>,
});

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }

    const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
    const foundOrder = orders.find((o) => o.id === params.id);

    if (!foundOrder) {
      alert("Không tìm thấy đơn hàng");
      router.push("/orders");
      return;
    }

    if (foundOrder.userId !== user.id) {
      alert("Bạn không có quyền xem đơn hàng này");
      router.push("/orders");
      return;
    }

    setOrder(foundOrder);
  }, [user, params.id, router]);

  const handleConfirmPayment = (paymentNote: string, voucherId?: string) => {
    if (!order || !user) return;

    if (!paymentNote.trim()) {
      alert("Vui lòng nhập nội dung chuyển khoản");
      return;
    }

    const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
    const orderIndex = orders.findIndex((o) => o.id === order.id);

    if (orderIndex !== -1) {
      // Apply voucher if selected
      let finalAmount = orders[orderIndex].totalAmount;
      if (voucherId) {
        const extUser = require("@/lib/user-extensions").getExtendedUser(user.id);
        if (extUser && extUser.vouchers) {
          const voucher = extUser.vouchers.find((v: any) => v.id === voucherId);
          if (voucher) {
            finalAmount = Math.max(0, finalAmount - voucher.amount);

            // Mark voucher as used
            const updatedVouchers = extUser.vouchers.map((v: any) =>
              v.id === voucherId ? { ...v, used: true, usedAt: new Date() } : v
            );
            require("@/lib/user-extensions").updateExtendedUserFields(user.id, { vouchers: updatedVouchers });
          }
        }
      }

      orders[orderIndex] = {
        ...orders[orderIndex],
        status: "PendingConfirm",
        paymentNote,
        totalAmount: finalAmount,
        updatedAt: new Date(),
        history: [
          ...orders[orderIndex].history,
          {
            timestamp: new Date(),
            action: "Khách hàng xác nhận đã chuyển khoản",
            note: paymentNote + (voucherId ? ` (Đã áp dụng voucher)` : ""),
          },
        ],
      };

      setToStorage(STORAGE_KEYS.ORDERS, orders);
      setOrder(orders[orderIndex]);

      // Create support ticket with Agent #001
      createSupportTicket(orders[orderIndex]);

      setShowQR(false);
      alert("Đã ghi nhận thanh toán! Chúng tôi sẽ xác nhận trong thời gian sớm nhất.");
    }
  };

  const createSupportTicket = (order: Order) => {
    if (!user) return;

    const ticket: Ticket = {
      id: `TICKET-${Date.now()}`,
      orderId: order.id,
      userId: user.id,
      agentId: "AGENT-001",
      agentName: "Agent #001",
      status: "Open",
      messages: [
        {
          id: `MSG-${Date.now()}`,
          senderId: "AGENT-001",
          senderName: "Agent #001",
          senderAvatar: "https://ui-avatars.com/api/?name=Agent+001&background=0D8ABC&color=fff",
          content: `Xin chào! Tôi là Agent #001. Tôi đã nhận được thông báo thanh toán của bạn cho đơn hàng ${order.id}. Chúng tôi sẽ xác nhận trong vòng 24h. Bạn có câu hỏi gì không?`,
          timestamp: new Date(),
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const tickets = getFromStorage<Ticket[]>(STORAGE_KEYS.TICKETS, []);
    tickets.push(ticket);
    setToStorage(STORAGE_KEYS.TICKETS, tickets);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      PendingPayment: "destructive",
      PendingConfirm: "secondary",
      Processing: "default",
      Completed: "outline",
      Cancelled: "destructive",
    };

    const labels: Record<string, string> = {
      PendingPayment: "Chờ thanh toán",
      PendingConfirm: "Chờ xác nhận",
      Processing: "Đang xử lý",
      Completed: "Hoàn tất",
      Cancelled: "Đã hủy",
    };

    return <Badge variant={variants[status] || "default"}>{labels[status] || status}</Badge>;
  };

  if (!order || !user) {
    return null;
  }

  return (
    <div className="container py-6 max-w-4xl">
      <Button variant="ghost" onClick={() => router.push("/orders")} className="mb-4">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Quay lại
      </Button>

      <div className="grid gap-6">
        {/* Order Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Chi tiết đơn hàng</CardTitle>
              {getStatusBadge(order.status)}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Mã đơn hàng</p>
                <p className="font-semibold">{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Loại</p>
                <p className="font-semibold capitalize">{order.type}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ngày tạo</p>
                <p className="font-semibold">{new Date(order.createdAt).toLocaleString("vi-VN")}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tổng tiền</p>
                <p className="font-bold text-primary text-xl">{formatCurrency(order.totalAmount)}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-2">{order.title}</h3>
              <div className="space-y-2 text-sm">
                {order.type === "flight" && "outboundFlight" in order.details && order.details.outboundFlight && (
                  <>
                    <p>
                      <span className="text-muted-foreground">Chuyến đi:</span>{" "}
                      {order.details.from} → {order.details.to}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Ngày đi:</span> {order.details.departureDate}
                    </p>
                    {order.details.returnDate && (
                      <p>
                        <span className="text-muted-foreground">Ngày về:</span> {order.details.returnDate}
                      </p>
                    )}
                    <p>
                      <span className="text-muted-foreground">Hành khách:</span>{" "}
                      {order.details.passengers.adults} người lớn
                      {order.details.passengers.children > 0 && `, ${order.details.passengers.children} trẻ em`}
                      {order.details.passengers.infants > 0 && `, ${order.details.passengers.infants} em bé`}
                    </p>
                  </>
                )}

                {order.type === "hotel" && "location" in order.details && (
                  <>
                    <p>
                      <span className="text-muted-foreground">Địa điểm:</span> {order.details.location}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Check-in:</span> {order.details.checkIn}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Check-out:</span> {order.details.checkOut}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Loại phòng:</span> {order.details.roomType}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Số đêm:</span> {order.details.nights} đêm
                    </p>
                    <p>
                      <span className="text-muted-foreground">Số phòng:</span> {order.details.rooms}
                    </p>
                  </>
                )}

                {order.type === "tour" && "departureDate" in order.details && (
                  <>
                    <p>
                      <span className="text-muted-foreground">Ngày khởi hành:</span> {order.details.departureDate}
                    </p>
                    {"adults" in order.details && (
                      <p>
                        <span className="text-muted-foreground">Người lớn:</span> {order.details.adults}
                      </p>
                    )}
                    {"children" in order.details && order.details.children > 0 && (
                      <p>
                        <span className="text-muted-foreground">Trẻ em:</span> {order.details.children}
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Members List */}
            {order.members && order.members.length > 0 && (
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Danh sách thành viên</h3>
                <div className="space-y-2">
                  {order.members.map((member, index) => (
                    <div key={member.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{member.fullName}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant={member.type === "adult" ? "default" : "secondary"}>
                            {member.type === "adult" ? "Người lớn" : "Trẻ em"}
                          </Badge>
                          {member.relationship && <span>• {member.relationship}</span>}
                          {member.age !== undefined && <span>• {member.age} tuổi</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-sm text-muted-foreground">
                  Tổng: {order.members.filter((m) => m.type === "adult").length} người lớn,{" "}
                  {order.members.filter((m) => m.type === "child").length} trẻ em
                </div>
              </div>
            )}

            {order.status === "PendingPayment" && (
              <div className="border-t pt-4">
                <Button onClick={() => setShowQR(true)} className="w-full" size="lg">
                  Thanh toán ngay
                </Button>
              </div>
            )}

            {order.status === "PendingConfirm" && (
              <div className="border-t pt-4 bg-blue-50 p-4 rounded-lg">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-900">Đã ghi nhận thanh toán</p>
                    <p className="text-sm text-blue-700 mt-1">
                      Chúng tôi đang xác nhận thanh toán của bạn. Vui lòng chờ trong 24h.
                    </p>
                    {order.paymentNote && (
                      <p className="text-sm text-blue-700 mt-2">
                        <span className="font-semibold">Nội dung CK:</span> {order.paymentNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order History */}
        <Card>
          <CardHeader>
            <CardTitle>Lịch sử đơn hàng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {order.history.map((entry, index) => (
                <div key={index} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <div className="flex-1">
                    <p className="font-semibold">{entry.action}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(entry.timestamp).toLocaleString("vi-VN")}
                    </p>
                    {entry.note && <p className="text-sm mt-1">{entry.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* QR Payment Dialog */}
      {showQR && (
        <QRPaymentDialog
          order={order}
          open={showQR}
          onClose={() => setShowQR(false)}
          onConfirmPayment={handleConfirmPayment}
        />
      )}
    </div>
  );
}

