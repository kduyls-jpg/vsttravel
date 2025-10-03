"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingBag, Plane, Hotel as HotelIcon, MapPin, Calendar, Eye, Tag, Gift } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { getFromStorage, STORAGE_KEYS } from "@/lib/storage";
import { getExtendedUser } from "@/lib/user-extensions";
import { formatCurrency } from "@/lib/utils";
import type { Order, Voucher } from "@/lib/types";
import { AppHeader } from "@/components/layout/AppHeader";

export default function OrdersPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [vouchers, setVouchers] = useState<Voucher[]>([]);

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }

    const allOrders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
    const userOrders = allOrders.filter((order) => order.userId === user.id);
    setOrders(userOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));

    // Load vouchers
    const extUser = getExtendedUser(user.id);
    if (extUser && extUser.vouchers) {
      const validVouchers = extUser.vouchers.filter((v) => !v.used && new Date(v.expiredAt) > new Date());
      setVouchers(validVouchers);
    }
  }, [user, router]);

  useEffect(() => {
    // Apply filters
    let filtered = orders;

    if (statusFilter !== "All") {
      filtered = filtered.filter((o) => o.status === statusFilter);
    }

    if (typeFilter !== "All") {
      filtered = filtered.filter((o) => o.type === typeFilter);
    }

    setFilteredOrders(filtered);
  }, [orders, statusFilter, typeFilter]);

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

    return (
      <Badge variant={variants[status] || "default"}>
        {labels[status] || status}
      </Badge>
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "flight":
        return <Plane className="h-5 w-5" />;
      case "hotel":
        return <HotelIcon className="h-5 w-5" />;
      case "tour":
        return <MapPin className="h-5 w-5" />;
      default:
        return <ShoppingBag className="h-5 w-5" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "flight":
        return "Vé máy bay";
      case "hotel":
        return "Khách sạn";
      case "tour":
        return "Tour";
      default:
        return "Đơn hàng";
    }
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <AppHeader />
      <div className="container py-6 max-w-6xl">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Orders List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-6 w-6" />
                Đơn hàng của tôi
              </CardTitle>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-lg font-semibold mb-2">Chưa có đơn hàng nào</p>
                  <p className="text-muted-foreground mb-4">
                    Hãy đặt tour, vé máy bay hoặc khách sạn để bắt đầu!
                  </p>
                  <div className="flex gap-2 justify-center">
                    <Button onClick={() => router.push("/app")}>Xem Tour</Button>
                    <Button variant="outline" onClick={() => router.push("/flights")}>
                      Vé máy bay
                    </Button>
                    <Button variant="outline" onClick={() => router.push("/hotels")}>
                      Khách sạn
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Filters */}
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium mb-2">Trạng thái</p>
                      <Tabs value={statusFilter} onValueChange={setStatusFilter}>
                        <TabsList className="grid w-full grid-cols-5">
                          <TabsTrigger value="All">Tất cả</TabsTrigger>
                          <TabsTrigger value="PendingPayment">Chờ TT</TabsTrigger>
                          <TabsTrigger value="PendingConfirm">Chờ XN</TabsTrigger>
                          <TabsTrigger value="Processing">Đang xử lý</TabsTrigger>
                          <TabsTrigger value="Completed">Hoàn tất</TabsTrigger>
                        </TabsList>
                      </Tabs>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Loại</p>
                      <Tabs value={typeFilter} onValueChange={setTypeFilter}>
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="All">Tất cả</TabsTrigger>
                          <TabsTrigger value="tour">Tour</TabsTrigger>
                          <TabsTrigger value="flight">Vé MB</TabsTrigger>
                          <TabsTrigger value="hotel">Khách sạn</TabsTrigger>
                        </TabsList>
                      </Tabs>
                    </div>
                  </div>

                  {/* Orders */}
                  {filteredOrders.map((order) => (
                <Card key={order.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3 flex-1">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {getTypeIcon(order.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{order.title}</h3>
                            {getStatusBadge(order.status)}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {getTypeLabel(order.type)} • Mã đơn: {order.id}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                            </div>
                            <div className="font-semibold text-primary">
                              {formatCurrency(order.totalAmount)}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/orders/${order.id}`)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Chi tiết
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Vouchers Sidebar */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5" />
                Voucher của tôi
              </CardTitle>
            </CardHeader>
            <CardContent>
              {vouchers.length === 0 ? (
                <div className="text-center py-8">
                  <Tag className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">Chưa có voucher nào</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {vouchers.map((voucher) => (
                    <Card key={voucher.id} className="border-2 border-dashed border-primary/30">
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="default" className="font-mono">
                              {voucher.title}
                            </Badge>
                            <Badge variant="secondary">-{formatCurrency(voucher.amount)}</Badge>
                          </div>
                          <p className="text-sm font-medium">{voucher.reason}</p>
                          <p className="text-xs text-muted-foreground">
                            HSD: {new Date(voucher.expiredAt).toLocaleDateString("vi-VN")}
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full"
                            onClick={() => {
                              // Navigate to first pending payment order
                              const pendingOrder = orders.find((o) => o.status === "PendingPayment");
                              if (pendingOrder) {
                                router.push(`/orders/${pendingOrder.id}`);
                              } else {
                                alert("Không có đơn hàng nào cần thanh toán");
                              }
                            }}
                          >
                            <Tag className="h-3 w-3 mr-2" />
                            Áp dụng
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
    </>
  );
}

