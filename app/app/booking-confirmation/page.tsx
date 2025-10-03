"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Calendar, Users, Phone, Mail, DollarSign, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-store";
import { formatCurrency } from "@/lib/utils";
import type { Booking } from "@/lib/types";

export default function BookingConfirmationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const bookingId = searchParams.get("id");
    if (!bookingId || !user) {
      router.push("/app");
      return;
    }

    // Find booking in user's bookings
    const foundBooking = user.bookings?.find((b) => b.id === bookingId);
    if (foundBooking) {
      setBooking(foundBooking);
    } else {
      router.push("/app");
    }
  }, [searchParams, user, router]);

  if (!booking) {
    return (
      <div className="container py-12 text-center">
        <p>Đang tải...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container max-w-3xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Đặt tour thành công!</h1>
          <p className="text-muted-foreground">
            Cảm ơn bạn đã đặt tour. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.
          </p>
        </div>

        {/* Booking Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Thông tin đặt tour</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Tour Info */}
            <div>
              <h3 className="font-semibold text-lg mb-2">{booking.tourTitle}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-muted-foreground">Ngày khởi hành</p>
                    <p className="font-medium">
                      {new Date(booking.departureDate).toLocaleDateString("vi-VN", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-muted-foreground">Số lượng khách</p>
                    <p className="font-medium">
                      {booking.adults} người lớn
                      {booking.children > 0 && `, ${booking.children} trẻ em`}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="border-t pt-6">
              <h4 className="font-semibold mb-4">Thông tin khách hàng</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground">Họ tên</p>
                    <p className="font-medium">{booking.fullName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium">{booking.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground">Số điện thoại</p>
                    <p className="font-medium">{booking.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <DollarSign className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground">Tổng chi phí</p>
                    <p className="font-bold text-lg text-primary">{formatCurrency(booking.totalPrice)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Status */}
            <div className="border-t pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Mã đặt tour</p>
                  <p className="font-mono font-semibold">#{booking.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Trạng thái</p>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                    Chờ xác nhận
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Bước tiếp theo</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                  1
                </span>
                <div>
                  <p className="font-medium">Chờ xác nhận</p>
                  <p className="text-muted-foreground">
                    Chúng tôi sẽ liên hệ với bạn qua email hoặc điện thoại trong vòng 24h để xác nhận đặt tour.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                  2
                </span>
                <div>
                  <p className="font-medium">Thanh toán</p>
                  <p className="text-muted-foreground">
                    Sau khi xác nhận, bạn sẽ nhận được hướng dẫn thanh toán qua email.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <div>
                  <p className="font-medium">Nhận vé và thông tin chi tiết</p>
                  <p className="text-muted-foreground">
                    Sau khi thanh toán thành công, bạn sẽ nhận được vé điện tử và thông tin chi tiết về chuyến đi.
                  </p>
                </div>
              </li>
            </ol>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            onClick={() => router.push("/app")}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Về trang chủ
          </Button>
          <Button
            onClick={() => router.push(`/app/tour/${booking.tourSlug}`)}
            className="flex-1"
          >
            Xem chi tiết tour
          </Button>
        </div>

        {/* Contact Info */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Nếu có bất kỳ thắc mắc nào, vui lòng liên hệ:</p>
          <p className="font-medium text-foreground mt-1">
            Hotline: 1900 1234 | Email: support@vsttravel.com
          </p>
        </div>
      </div>
    </div>
  );
}

