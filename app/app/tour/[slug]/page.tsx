"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Users, MapPin, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { BookingDialog } from "@/components/tour/BookingDialog";

// Mock tour data
const tourData: Record<string, any> = {
  "nam-ninh-3n2d": {
    slug: "nam-ninh-3n2d",
    title: "Nam Ninh 3N2Đ",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1200&h=600&fit=crop",
    price: 3500000,
    participants: 156,
    rating: 4.8,
    location: "Nam Ninh, Trung Quốc",
    duration: "3 ngày 2 đêm",
    description: "Khám phá vẻ đẹp của Nam Ninh với những danh lam thắng cảnh nổi tiếng, ẩm thực đặc sắc và văn hóa độc đáo.",
    highlights: [
      "Tham quan Công viên Thanh Tú Sơn",
      "Khám phá Phố cổ Nam Ninh",
      "Thưởng thức ẩm thực đường phố",
      "Mua sắm tại chợ đêm",
      "Tham quan bảo tàng dân tộc",
    ],
    itinerary: [
      {
        day: 1,
        title: "Ngày 1: TP.HCM - Nam Ninh",
        activities: [
          "06:00: Tập trung tại sân bay Tân Sơn Nhất",
          "09:00: Bay đến Nam Ninh",
          "12:00: Dùng bữa trưa tại nhà hàng địa phương",
          "14:00: Tham quan Công viên Thanh Tú Sơn",
          "18:00: Dùng bữa tối và nhận phòng khách sạn",
        ],
      },
      {
        day: 2,
        title: "Ngày 2: Khám phá Nam Ninh",
        activities: [
          "07:00: Ăn sáng tại khách sạn",
          "08:00: Tham quan Phố cổ Nam Ninh",
          "12:00: Dùng bữa trưa",
          "14:00: Tham quan bảo tàng dân tộc",
          "18:00: Dùng bữa tối và tự do khám phá chợ đêm",
        ],
      },
      {
        day: 3,
        title: "Ngày 3: Nam Ninh - TP.HCM",
        activities: [
          "07:00: Ăn sáng và trả phòng",
          "09:00: Mua sắm quà lưu niệm",
          "12:00: Dùng bữa trưa",
          "14:00: Ra sân bay về TP.HCM",
          "17:00: Về đến TP.HCM, kết thúc chuyến đi",
        ],
      },
    ],
    departureDates: [
      "2025-11-15",
      "2025-11-22",
      "2025-11-29",
      "2025-12-06",
      "2025-12-13",
      "2025-12-20",
    ],
    included: [
      "Vé máy bay khứ hồi",
      "Khách sạn 3 sao",
      "Bữa ăn theo chương trình",
      "Vé tham quan",
      "Hướng dẫn viên tiếng Việt",
      "Bảo hiểm du lịch",
    ],
    notIncluded: [
      "Chi phí cá nhân",
      "Tiền tip hướng dẫn viên",
      "Thuế VAT",
    ],
  },
  "ha-long-2n1d": {
    slug: "ha-long-2n1d",
    title: "Hạ Long 2N1Đ",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=1200&h=600&fit=crop",
    price: 2500000,
    participants: 234,
    rating: 4.9,
    location: "Hạ Long, Quảng Ninh",
    duration: "2 ngày 1 đêm",
    description: "Trải nghiệm vẻ đẹp kỳ vĩ của Vịnh Hạ Long - Di sản thiên nhiên thế giới với hàng nghìn hòn đảo đá vôi.",
    highlights: [
      "Du thuyền trên Vịnh Hạ Long",
      "Tham quan động Thiên Cung",
      "Chèo kayak khám phá hang động",
      "Ngắm hoàng hôn trên vịnh",
      "Câu mực đêm",
    ],
    itinerary: [
      {
        day: 1,
        title: "Ngày 1: Hà Nội - Hạ Long",
        activities: [
          "08:00: Khởi hành từ Hà Nội",
          "12:00: Lên du thuyền và dùng bữa trưa",
          "14:00: Tham quan động Thiên Cung",
          "16:00: Chèo kayak",
          "18:00: Ngắm hoàng hôn và dùng bữa tối",
          "20:00: Câu mực đêm",
        ],
      },
      {
        day: 2,
        title: "Ngày 2: Hạ Long - Hà Nội",
        activities: [
          "06:00: Tập thể dục trên boong tàu",
          "07:00: Ăn sáng",
          "08:00: Tham quan làng chài",
          "10:00: Trả phòng và dùng bữa trưa",
          "12:00: Rời du thuyền về Hà Nội",
          "16:00: Về đến Hà Nội",
        ],
      },
    ],
    departureDates: [
      "2025-11-10",
      "2025-11-17",
      "2025-11-24",
      "2025-12-01",
      "2025-12-08",
      "2025-12-15",
    ],
    included: [
      "Xe đưa đón Hà Nội - Hạ Long",
      "Du thuyền 3 sao",
      "Bữa ăn theo chương trình",
      "Vé tham quan",
      "Hướng dẫn viên",
      "Bảo hiểm",
    ],
    notIncluded: [
      "Chi phí cá nhân",
      "Đồ uống có cồn",
      "Tiền tip",
    ],
  },
  "da-lat-3n2d": {
    slug: "da-lat-3n2d",
    title: "Đà Lạt 3N2Đ",
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&h=600&fit=crop",
    price: 2800000,
    participants: 189,
    rating: 4.7,
    location: "Đà Lạt, Lâm Đồng",
    duration: "3 ngày 2 đêm",
    description: "Khám phá thành phố ngàn hoa với khí hậu mát mẻ quanh năm, những thác nước hùng vĩ và kiến trúc Pháp cổ kính.",
    highlights: [
      "Tham quan thác Datanla",
      "Khám phá Crazy House",
      "Chụp ảnh tại Ga Đà Lạt",
      "Thưởng thức cafe rang xay",
      "Mua sắm tại chợ đêm",
    ],
    itinerary: [
      {
        day: 1,
        title: "Ngày 1: TP.HCM - Đà Lạt",
        activities: [
          "06:00: Khởi hành từ TP.HCM",
          "12:00: Dùng bữa trưa tại Đà Lạt",
          "14:00: Tham quan thác Datanla",
          "16:00: Check-in khách sạn",
          "18:00: Dùng bữa tối và khám phá chợ đêm",
        ],
      },
      {
        day: 2,
        title: "Ngày 2: Khám phá Đà Lạt",
        activities: [
          "07:00: Ăn sáng",
          "08:00: Tham quan Crazy House",
          "10:00: Chụp ảnh tại Ga Đà Lạt",
          "12:00: Dùng bữa trưa",
          "14:00: Tham quan vườn hoa",
          "18:00: Dùng bữa tối",
        ],
      },
      {
        day: 3,
        title: "Ngày 3: Đà Lạt - TP.HCM",
        activities: [
          "07:00: Ăn sáng và trả phòng",
          "08:00: Mua sắm đặc sản",
          "12:00: Dùng bữa trưa",
          "13:00: Khởi hành về TP.HCM",
          "19:00: Về đến TP.HCM",
        ],
      },
    ],
    departureDates: [
      "2025-11-12",
      "2025-11-19",
      "2025-11-26",
      "2025-12-03",
      "2025-12-10",
      "2025-12-17",
    ],
    included: [
      "Xe đưa đón",
      "Khách sạn 3 sao",
      "Bữa ăn theo chương trình",
      "Vé tham quan",
      "Hướng dẫn viên",
      "Bảo hiểm",
    ],
    notIncluded: [
      "Chi phí cá nhân",
      "Tiền tip",
      "Thuế VAT",
    ],
  },
};

export default function TourDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const tour = tourData[slug];
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);

  if (!tour) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Tour không tồn tại</h1>
        <Button onClick={() => router.push("/app")}>Quay lại trang chủ</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image */}
      <div className="relative h-[400px] w-full">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="mb-4 text-white hover:text-white hover:bg-white/20"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại
            </Button>
            <h1 className="text-4xl font-bold text-white mb-2">{tour.title}</h1>
            <div className="flex items-center gap-4 text-white/90">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {tour.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {tour.duration}
              </span>
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                {tour.rating}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {tour.participants} người đã tham gia
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Giới thiệu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{tour.description}</p>
              </CardContent>
            </Card>

            {/* Highlights */}
            <Card>
              <CardHeader>
                <CardTitle>Điểm nổi bật</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {tour.highlights.map((highlight: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Itinerary */}
            <Card>
              <CardHeader>
                <CardTitle>Lịch trình</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {tour.itinerary.map((day: any) => (
                  <div key={day.day}>
                    <h3 className="font-semibold text-lg mb-3 text-primary">{day.title}</h3>
                    <ul className="space-y-2 ml-4">
                      {day.activities.map((activity: string, index: number) => (
                        <li key={index} className="text-sm text-muted-foreground">
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Included/Not Included */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Bao gồm</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tour.included.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Không bao gồm</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tour.notIncluded.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-red-500 mt-1">✗</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar - Booking */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">
                  {formatCurrency(tour.price)}
                  <span className="text-sm text-muted-foreground font-normal"> / người</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    Ngày khởi hành
                  </h4>
                  <div className="space-y-1">
                    {tour.departureDates.slice(0, 3).map((date: string) => (
                      <div key={date} className="text-sm text-muted-foreground">
                        {new Date(date).toLocaleDateString("vi-VN", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    ))}
                    {tour.departureDates.length > 3 && (
                      <div className="text-sm text-primary">
                        +{tour.departureDates.length - 3} ngày khác
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => setBookingDialogOpen(true)}
                  className="w-full"
                  size="lg"
                >
                  Đặt tour ngay
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  * Giá trẻ em: 70% giá người lớn
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Booking Dialog */}
      <BookingDialog
        open={bookingDialogOpen}
        onOpenChange={setBookingDialogOpen}
        tour={{
          slug: tour.slug,
          title: tour.title,
          price: tour.price,
          departureDates: tour.departureDates,
        }}
      />
    </div>
  );
}

