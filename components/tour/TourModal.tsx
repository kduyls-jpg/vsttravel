"use client";

import { useState } from "react";
import { X, MapPin, Clock, Star, Users, Calendar, MessageCircle } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCurrency } from "@/lib/utils";
import { BookingDialog } from "./BookingDialog";
import { TourGallery } from "./TourGallery";
import { TourPolicy } from "./TourPolicy";
import { TourReviews } from "./TourReviews";
import Itinerary from "./Itinerary";
import { AskCommunityDialog } from "@/components/community/AskCommunityDialog";

interface TourModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tour: {
    slug: string;
    title: string;
    image: string;
    price: number;
    participants: number;
    duration?: string;
    location?: string;
    rating?: number;
  };
}

// Mock tour details data
const getTourDetails = (slug: string) => {
  const tourDetailsMap: Record<string, any> = {
    "nam-ninh-3n2d": {
      description: "Khám phá vẻ đẹp của Nam Ninh với những danh lam thắng cảnh nổi tiếng, ẩm thực đặc sắc và văn hóa độc đáo.",
      highlights: [
        "Tham quan Công viên Thanh Tú Sơn",
        "Khám phá Phố cổ Nam Ninh",
        "Thưởng thức ẩm thực đường phố",
        "Mua sắm tại chợ đêm",
      ],
      includes: [
        "Vé máy bay khứ hồi",
        "Khách sạn 3 sao (2 đêm)",
        "Ăn sáng buffet hàng ngày",
        "Hướng dẫn viên tiếng Việt",
        "Vé tham quan các điểm trong chương trình",
        "Bảo hiểm du lịch",
      ],
      excludes: [
        "Chi phí cá nhân",
        "Tiền tip cho HDV và tài xế",
        "Các bữa ăn ngoài chương trình",
        "Phụ thu phòng đơn",
      ],
      gallery: [
        "https://source.unsplash.com/800x600/?nanning,china",
        "https://source.unsplash.com/800x600/?guangxi,landscape",
      ],
      itinerary: [
        {
          title: "TP.HCM – Nam Ninh",
          pois: [
            {
              name: "Công viên Thanh Tú Sơn",
              desc: "Công viên nổi tiếng với cảnh quan thiên nhiên tuyệt đẹp",
              images: [
                "https://source.unsplash.com/800x600/?park,china",
                "https://source.unsplash.com/800x600/?mountain,guangxi",
              ],
            },
          ],
          foods: [
            { name: "Vịt quay Nam Ninh", images: ["https://source.unsplash.com/800x600/?duck,chinese"] },
            { name: "Bún sợi", images: ["https://source.unsplash.com/800x600/?noodles,chinese"] },
          ],
          hotels: [
            { name: "Khách sạn 3 sao trung tâm", images: ["https://source.unsplash.com/800x600/?hotel,room"] },
          ],
        },
        {
          title: "Khám phá Nam Ninh",
          pois: [
            {
              name: "Phố cổ Nam Ninh",
              desc: "Khu phố cổ với kiến trúc truyền thống",
              images: ["https://source.unsplash.com/800x600/?old,street,china"],
            },
            {
              name: "Bảo tàng dân tộc Quảng Tây",
              desc: "Tìm hiểu văn hóa các dân tộc thiểu số",
              images: ["https://source.unsplash.com/800x600/?museum,china"],
            },
          ],
          foods: [
            { name: "Lẩu cá", images: ["https://source.unsplash.com/800x600/?hotpot,fish"] },
          ],
        },
        {
          title: "Nam Ninh – TP.HCM",
          pois: [
            {
              name: "Chợ đêm Nam Ninh",
              desc: "Mua sắm đặc sản và quà lưu niệm",
              images: ["https://source.unsplash.com/800x600/?night,market"],
            },
          ],
        },
      ],
      departureDates: ["2025-11-15", "2025-11-22", "2025-11-29", "2025-12-06"],
      duration: "3 ngày 2 đêm",
      location: "Nam Ninh, Trung Quốc",
      rating: 4.8,
    },
    "ha-long-2n1d": {
      description: "Trải nghiệm vẻ đẹp kỳ vĩ của Vịnh Hạ Long - Di sản thiên nhiên thế giới.",
      highlights: [
        "Du thuyền trên Vịnh Hạ Long",
        "Tham quan động Thiên Cung",
        "Chèo kayak khám phá",
        "Ngắm hoàng hôn trên vịnh",
      ],
      includes: [
        "Xe đưa đón Hà Nội - Hạ Long",
        "Du thuyền 4 sao (1 đêm)",
        "Ăn uống theo chương trình",
        "Hướng dẫn viên tiếng Việt",
        "Vé tham quan động",
        "Kayak miễn phí",
      ],
      excludes: [
        "Chi phí cá nhân",
        "Đồ uống có cồn",
        "Tiền tip",
      ],
      gallery: [
        "https://source.unsplash.com/800x600/?halong,bay",
        "https://source.unsplash.com/800x600/?vietnam,cruise",
        "https://source.unsplash.com/800x600/?kayak,sea",
      ],
      itinerary: [
        {
          title: "Hà Nội – Hạ Long",
          pois: [
            {
              name: "Vịnh Hạ Long",
              desc: "Di sản thiên nhiên thế giới với hàng nghìn đảo đá vôi",
              images: [
                "https://source.unsplash.com/800x600/?halong,bay",
                "https://source.unsplash.com/800x600/?vietnam,islands",
              ],
            },
            {
              name: "Hang Sửng Sốt",
              desc: "Hang động lớn và đẹp nhất Vịnh Hạ Long",
              images: ["https://source.unsplash.com/800x600/?cave,vietnam"],
            },
          ],
          foods: [
            { name: "Hải sản tươi sống", images: ["https://source.unsplash.com/800x600/?seafood"] },
          ],
          hotels: [
            { name: "Du thuyền 4 sao", images: ["https://source.unsplash.com/800x600/?cruise,luxury"] },
          ],
        },
        {
          title: "Hạ Long – Hà Nội",
          pois: [
            {
              name: "Làng chài Cửa Vạn",
              desc: "Làng chài truyền thống trên vịnh",
              images: ["https://source.unsplash.com/800x600/?fishing,village"],
            },
          ],
          foods: [
            { name: "Chả mực Hạ Long", images: ["https://source.unsplash.com/800x600/?squid,cake"] },
          ],
        },
      ],
      departureDates: ["2025-11-10", "2025-11-17", "2025-11-24", "2025-12-01"],
      duration: "2 ngày 1 đêm",
      location: "Hạ Long, Quảng Ninh",
      rating: 4.9,
    },
    "da-lat-3n2d": {
      description: "Khám phá thành phố ngàn hoa với khí hậu mát mẻ quanh năm.",
      highlights: [
        "Tham quan thác Datanla",
        "Khám phá Crazy House",
        "Chụp ảnh tại Ga Đà Lạt",
        "Thưởng thức cafe rang xay",
      ],
      includes: [
        "Xe giường nằm khứ hồi",
        "Khách sạn 3 sao (2 đêm)",
        "Ăn sáng hàng ngày",
        "Hướng dẫn viên",
        "Vé tham quan",
      ],
      excludes: [
        "Chi phí cá nhân",
        "Các bữa ăn trưa/tối",
        "Tiền tip",
      ],
      gallery: [
        "https://source.unsplash.com/800x600/?dalat,vietnam",
        "https://source.unsplash.com/800x600/?dalat,flower",
      ],
      itinerary: [
        {
          title: "TP.HCM – Đà Lạt",
          pois: [
            {
              name: "Thác Datanla",
              desc: "Thác nước đẹp với trò chơi cảm giác mạnh",
              images: ["https://source.unsplash.com/800x600/?waterfall,dalat"],
            },
          ],
          foods: [
            { name: "Lẩu gà lá é", images: ["https://source.unsplash.com/800x600/?hotpot,chicken"] },
          ],
          hotels: [
            { name: "Khách sạn 3 sao trung tâm", images: ["https://source.unsplash.com/800x600/?hotel,dalat"] },
          ],
        },
        {
          title: "Khám phá Đà Lạt",
          pois: [
            {
              name: "Crazy House",
              desc: "Ngôi nhà kỳ quái với kiến trúc độc đáo",
              images: ["https://source.unsplash.com/800x600/?crazy,house,dalat"],
            },
            {
              name: "Ga Đà Lạt",
              desc: "Ga xe lửa cổ với kiến trúc Pháp",
              images: ["https://source.unsplash.com/800x600/?train,station,dalat"],
            },
            {
              name: "Vườn hoa thành phố",
              desc: "Vườn hoa rộng lớn với nhiều loại hoa đẹp",
              images: ["https://source.unsplash.com/800x600/?flower,garden"],
            },
          ],
          foods: [
            { name: "Bánh tráng nướng", images: ["https://source.unsplash.com/800x600/?vietnamese,pizza"] },
            { name: "Sữa đậu nành", images: ["https://source.unsplash.com/800x600/?soy,milk"] },
          ],
        },
        {
          title: "Đà Lạt – TP.HCM",
          pois: [
            {
              name: "Chợ Đà Lạt",
              desc: "Mua đặc sản: mứt, rượu vang, hoa",
              images: ["https://source.unsplash.com/800x600/?market,dalat"],
            },
          ],
        },
      ],
      departureDates: ["2025-11-12", "2025-11-19", "2025-11-26", "2025-12-03"],
      duration: "3 ngày 2 đêm",
      location: "Đà Lạt, Lâm Đồng",
      rating: 4.7,
    },
  };

  return tourDetailsMap[slug] || {};
};

export function TourModal({ open, onOpenChange, tour }: TourModalProps) {
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [askCommunityOpen, setAskCommunityOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const details = getTourDetails(tour.slug);

  const fullTourData = {
    ...tour,
    ...details,
  };

  const gallery = details.gallery || [tour.image];
  const includes = details.includes || [];
  const excludes = details.excludes || [];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden p-0 flex flex-col">
          {/* Hero Image */}
          <div className="relative h-64 w-full">
            <img
              src={tour.image}
              alt={tour.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAskCommunityOpen(true)}
                className="text-white hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Hỏi cộng đồng
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onOpenChange(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h2 className="text-3xl font-bold mb-2">{tour.title}</h2>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {fullTourData.location || "Việt Nam"}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {fullTourData.duration || "3 ngày"}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {fullTourData.rating || 4.5}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {tour.participants} người
                </span>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Highlights with links to POIs */}
              {details.highlights && (
                <div>
                  <h3 className="font-semibold text-lg mb-3">Điểm nổi bật</h3>
                  <ul className="space-y-2">
                    {details.highlights.map((highlight: any, index: number) => {
                      const text = typeof highlight === "string" ? highlight : highlight.text;
                      const day = typeof highlight === "object" ? highlight.day : undefined;
                      const poiKey = typeof highlight === "object" ? highlight.poiKey : undefined;

                      const handleClick = () => {
                        if (day !== undefined) {
                          const anchor = poiKey ? `poi-${poiKey}` : `day-${day - 1}`;
                          const element = document.getElementById(anchor);
                          if (element) {
                            element.scrollIntoView({ behavior: "smooth", block: "start" });
                          }
                        }
                      };

                      return (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          {day !== undefined ? (
                            <button
                              onClick={handleClick}
                              className="text-left hover:text-primary hover:underline transition-colors"
                            >
                              {text}
                            </button>
                          ) : (
                            <span>{text}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Itinerary - Moved up to replace Intro */}
              {details.itinerary && details.itinerary.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-4">Lịch trình chi tiết</h3>
                  <Itinerary itinerary={details.itinerary} />
                </div>
              )}

              {/* Tabs */}
              <Tabs defaultValue="gallery" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="gallery">Hình ảnh Tour</TabsTrigger>
                  <TabsTrigger value="policy">Chính sách Tour</TabsTrigger>
                  <TabsTrigger value="reviews">Đánh giá</TabsTrigger>
                </TabsList>

                <TabsContent value="gallery" className="mt-4">
                  <TourGallery images={gallery} tourTitle={tour.title} />
                </TabsContent>

                <TabsContent value="policy" className="mt-4">
                  <TourPolicy includes={includes} excludes={excludes} />
                </TabsContent>

                <TabsContent value="reviews" className="mt-4">
                  <TourReviews tourSlug={tour.slug} />
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Sticky Bottom Booking Panel */}
          <div className="border-t bg-white p-4 shadow-lg">
            <div className="max-w-5xl mx-auto flex items-center gap-4">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Ngày khởi hành</label>
                  <Select value={selectedDate} onValueChange={setSelectedDate}>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn ngày khởi hành" />
                    </SelectTrigger>
                    <SelectContent>
                      {details.departureDates?.map((date: string) => (
                        <SelectItem key={date} value={date}>
                          {new Date(date).toLocaleDateString("vi-VN", {
                            weekday: "short",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <div className="text-sm text-muted-foreground">Giá từ</div>
                    <div className="text-2xl font-bold text-primary">
                      {formatCurrency(tour.price)}
                    </div>
                    <div className="text-xs text-muted-foreground">/ người</div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setAskCommunityOpen(true)}
                    size="lg"
                    className="px-8"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Hỏi cộng đồng
                  </Button>
                  <Button
                    onClick={() => {
                      if (!selectedDate) {
                        alert("Vui lòng chọn ngày khởi hành");
                        return;
                      }
                      onOpenChange(false);
                      setBookingDialogOpen(true);
                    }}
                    size="lg"
                    className="px-8"
                  >
                    Đặt tour ngay
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Booking Dialog */}
      <BookingDialog
        open={bookingDialogOpen}
        onOpenChange={setBookingDialogOpen}
        tour={{
          slug: tour.slug,
          title: tour.title,
          price: tour.price,
          departureDates: details.departureDates || [],
        }}
      />

      {/* Ask Community Dialog */}
      <AskCommunityDialog
        open={askCommunityOpen}
        onOpenChange={setAskCommunityOpen}
        type="tour"
        payload={{
          ...tour,
          ...details,
          cover: tour.image,
        }}
      />
    </>
  );
}

