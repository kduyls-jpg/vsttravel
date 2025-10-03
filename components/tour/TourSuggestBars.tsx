"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Globe, Calendar } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface TourSuggestBarsProps {
  onTourSelect?: (tour: any) => void;
}

// Mock data for tour suggestions
const passportTours = [
  { days: 1, label: "1 ngày", priceRange: "500k - 1tr", tours: [] },
  { days: 2, label: "2N1Đ", priceRange: "1tr - 3tr", tours: [
    { slug: "ha-long-2n1d", title: "Hạ Long 2N1Đ", price: 2500000 }
  ]},
  { days: 3, label: "3N2Đ", priceRange: "2tr - 5tr", tours: [
    { slug: "nam-ninh-3n2d", title: "Nam Ninh 3N2Đ", price: 3500000 },
    { slug: "noi-dia-da-nang-3n2d", title: "Đà Nẵng 3N2Đ", price: 4500000 }
  ]},
  { days: 4, label: "4N3Đ", priceRange: "3tr - 7tr", tours: [] },
  { days: 5, label: "5N4Đ", priceRange: "5tr - 15tr", tours: [
    { slug: "quoc-te-paris-5n4d", title: "Paris 5N4Đ", price: 45000000 }
  ]},
  { days: 6, label: "6N5Đ", priceRange: "7tr - 20tr", tours: [] },
  { days: 7, label: "7N6Đ", priceRange: "10tr - 25tr", tours: [] },
  { days: 8, label: "8N7Đ", priceRange: "12tr - 30tr", tours: [] },
  { days: 9, label: "9N8Đ", priceRange: "15tr - 35tr", tours: [] },
  { days: 10, label: "10N9Đ", priceRange: "18tr - 40tr", tours: [] },
];

const openTours = [
  { days: 1, label: "1 ngày", priceRange: "300k - 800k", tours: [] },
  { days: 2, label: "2N1Đ", priceRange: "800k - 2tr", tours: [
    { slug: "ha-long-2n1d", title: "Hạ Long 2N1Đ", price: 2500000 }
  ]},
  { days: 3, label: "3N2Đ", priceRange: "1.5tr - 4tr", tours: [
    { slug: "noi-dia-da-nang-3n2d", title: "Đà Nẵng 3N2Đ", price: 4500000 }
  ]},
  { days: 4, label: "4N3Đ", priceRange: "2tr - 6tr", tours: [] },
  { days: 5, label: "5N4Đ", priceRange: "3tr - 8tr", tours: [] },
  { days: 6, label: "6N5Đ", priceRange: "4tr - 10tr", tours: [] },
  { days: 7, label: "7N6Đ", priceRange: "5tr - 12tr", tours: [] },
  { days: 8, label: "8N7Đ", priceRange: "6tr - 15tr", tours: [] },
  { days: 9, label: "9N8Đ", priceRange: "7tr - 18tr", tours: [] },
  { days: 10, label: "10N9Đ", priceRange: "8tr - 20tr", tours: [] },
];

export function TourSuggestBars({ onTourSelect }: TourSuggestBarsProps) {
  const [selectedPassportDay, setSelectedPassportDay] = useState<number | null>(null);
  const [selectedOpenDay, setSelectedOpenDay] = useState<number | null>(null);

  const handlePassportDayClick = (days: number) => {
    setSelectedPassportDay(selectedPassportDay === days ? null : days);
    setSelectedOpenDay(null);
  };

  const handleOpenDayClick = (days: number) => {
    setSelectedOpenDay(selectedOpenDay === days ? null : days);
    setSelectedPassportDay(null);
  };

  const selectedPassportTours = passportTours.find((t) => t.days === selectedPassportDay);
  const selectedOpenTours = openTours.find((t) => t.days === selectedOpenDay);

  return (
    <div className="space-y-4">
      {/* Tour hộ chiếu */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-5 w-5 text-primary" />
            Tour hộ chiếu
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {passportTours.map((tour) => (
              <Badge
                key={tour.days}
                variant={selectedPassportDay === tour.days ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => handlePassportDayClick(tour.days)}
              >
                <Calendar className="h-3 w-3 mr-1" />
                {tour.label}
              </Badge>
            ))}
          </div>

          {selectedPassportDay && selectedPassportTours && (
            <div className="border-t pt-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Giá từ:</span>
                <span className="font-medium">{selectedPassportTours.priceRange}</span>
              </div>

              {selectedPassportTours.tours.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Tour có sẵn:</p>
                  {selectedPassportTours.tours.map((tour) => (
                    <Button
                      key={tour.slug}
                      variant="outline"
                      size="sm"
                      className="w-full justify-between"
                      onClick={() => onTourSelect?.(tour)}
                    >
                      <span className="text-left">{tour.title}</span>
                      <span className="text-primary font-medium">
                        {formatCurrency(tour.price)}
                      </span>
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">
                  Chưa có tour khả dụng cho thời gian này
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tour thông hành */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-5 w-5 text-primary" />
            Tour thông hành
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {openTours.map((tour) => (
              <Badge
                key={tour.days}
                variant={selectedOpenDay === tour.days ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => handleOpenDayClick(tour.days)}
              >
                <Calendar className="h-3 w-3 mr-1" />
                {tour.label}
              </Badge>
            ))}
          </div>

          {selectedOpenDay && selectedOpenTours && (
            <div className="border-t pt-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Giá từ:</span>
                <span className="font-medium">{selectedOpenTours.priceRange}</span>
              </div>

              {selectedOpenTours.tours.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Tour có sẵn:</p>
                  {selectedOpenTours.tours.map((tour) => (
                    <Button
                      key={tour.slug}
                      variant="outline"
                      size="sm"
                      className="w-full justify-between"
                      onClick={() => onTourSelect?.(tour)}
                    >
                      <span className="text-left">{tour.title}</span>
                      <span className="text-primary font-medium">
                        {formatCurrency(tour.price)}
                      </span>
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">
                  Chưa có tour khả dụng cho thời gian này
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

