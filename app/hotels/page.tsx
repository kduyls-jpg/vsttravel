"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Hotel as HotelIcon, Star, MapPin, Wifi, Coffee, Car, Utensils, MessageCircle } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { generateHotels, getCities, type Hotel } from "@/lib/mock-hotels";
import { setToStorage, getFromStorage, STORAGE_KEYS } from "@/lib/storage";
import { formatCurrency } from "@/lib/utils";
import type { Order, Post } from "@/lib/types";
import { GenericBookingDialog } from "@/components/booking/GenericBookingDialog";
import { AppHeader } from "@/components/layout/AppHeader";
import { AskCommunityDialog } from "@/components/community/AskCommunityDialog";
import { QuickCityButtons } from "@/components/search/QuickSearchButtons";

export default function HotelsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const cities = getCities();

  const [destination, setDestination] = useState("TP.HCM");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [minStars, setMinStars] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [isLocating, setIsLocating] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const [searchResults, setSearchResults] = useState<Hotel[]>([]);
  const [searched, setSearched] = useState(false);
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [selectedRoomType, setSelectedRoomType] = useState<any>(null);
  const [askCommunityOpen, setAskCommunityOpen] = useState(false);
  const [askCommunityPayload, setAskCommunityPayload] = useState<any>(null);

  const amenitiesList = ["Wifi miễn phí", "Bữa sáng", "Hồ bơi", "Gym", "Spa", "Nhà hàng", "Bar", "Bãi đỗ xe"];

  // Haversine distance calculation
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const handleFindNearMe = () => {
    if (!navigator.geolocation) {
      alert("Trình duyệt không hỗ trợ định vị");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        setDestination("Gần tôi");
        setIsLocating(false);

        // Show success toast
        if (typeof window !== "undefined") {
          const event = new CustomEvent("show-toast", {
            detail: { message: "Đã xác định vị trí của bạn!", type: "success" },
          });
          window.dispatchEvent(event);
        }
      },
      (error) => {
        setIsLocating(false);
        console.error("Geolocation error:", error);

        // Show error toast
        if (typeof window !== "undefined") {
          const event = new CustomEvent("show-toast", {
            detail: { message: "Không thể xác định vị trí. Vui lòng cho phép truy cập vị trí.", type: "error" },
          });
          window.dispatchEvent(event);
        }
      }
    );
  };

  const handleSearch = () => {
    if (!destination || !checkIn || !checkOut) {
      alert("Vui lòng điền đầy đủ thông tin");
      return;
    }

    let results = generateHotels(
      destination === "Gần tôi" ? "TP.HCM" : destination,
      minPrice ? parseInt(minPrice) : undefined,
      maxPrice ? parseInt(maxPrice) : undefined,
      minRating
    );

    // Filter by stars
    if (minStars > 0) {
      results = results.filter((hotel) => (hotel as any).stars >= minStars);
    }

    // Filter by amenities
    if (selectedAmenities.length > 0) {
      results = results.filter((hotel) =>
        selectedAmenities.every((amenity) => hotel.amenities.includes(amenity))
      );
    }

    // Sort by distance if user location is available
    if (destination === "Gần tôi" && userLocation) {
      results = results.map((hotel) => ({
        ...hotel,
        distance: calculateDistance(
          userLocation.lat,
          userLocation.lng,
          (hotel as any).lat || 10.8231,
          (hotel as any).lng || 106.6297
        ),
      })).sort((a, b) => (a.distance || 0) - (b.distance || 0));
    }

    setSearchResults(results);
    setSearched(true);
  };

  const handleBookHotel = (hotel: Hotel, roomType: any) => {
    if (!user) {
      alert("Vui lòng đăng nhập để đặt phòng");
      router.push("/login");
      return;
    }

    if (!checkIn || !checkOut) {
      alert("Vui lòng chọn ngày check-in và check-out");
      return;
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      alert("Ngày check-out phải sau ngày check-in");
      return;
    }

    // Open booking dialog with members
    setSelectedHotel(hotel);
    setSelectedRoomType(roomType);
    setBookingDialogOpen(true);
  };

  const handleAskCommunity = (hotel: Hotel) => {
    if (!user) {
      alert("Vui lòng đăng nhập");
      router.push("/login");
      return;
    }

    setAskCommunityPayload(hotel);
    setAskCommunityOpen(true);
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  return (
    <>
      <AppHeader />
      <div className="container py-6 max-w-6xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HotelIcon className="h-6 w-6" />
            Tìm khách sạn
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label>Điểm đến</Label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label>Check-in</Label>
              <Input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
            </div>

            <div>
              <Label>Check-out</Label>
              <Input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
            </div>

            <div>
              <Label>Số khách</Label>
              <Input type="number" min={1} value={guests} onChange={(e) => setGuests(parseInt(e.target.value) || 1)} />
            </div>
          </div>

          {/* Quick city selection + Find Near Me */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm text-muted-foreground">Chọn nhanh thành phố:</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={handleFindNearMe}
                disabled={isLocating}
              >
                📍 {isLocating ? "Đang định vị..." : "Tìm gần tôi"}
              </Button>
            </div>
            <QuickCityButtons
              onSelect={(city) => setDestination(city)}
              selectedCity={destination !== "Gần tôi" ? destination : undefined}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label>Số phòng</Label>
              <Input type="number" min={1} value={rooms} onChange={(e) => setRooms(parseInt(e.target.value) || 1)} />
            </div>

            <div>
              <Label>Giá tối thiểu</Label>
              <Input
                type="number"
                placeholder="VNĐ"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>

            <div>
              <Label>Giá tối đa</Label>
              <Input
                type="number"
                placeholder="VNĐ"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>

            <div>
              <Label>Đánh giá tối thiểu</Label>
              <select
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value={0}>Tất cả</option>
                <option value={3}>3⭐ trở lên</option>
                <option value={4}>4⭐ trở lên</option>
                <option value={4.5}>4.5⭐ trở lên</option>
              </select>
            </div>

            <div>
              <Label>Hạng sao</Label>
              <select
                value={minStars}
                onChange={(e) => setMinStars(parseInt(e.target.value))}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value={0}>Tất cả</option>
                <option value={1}>1⭐ trở lên</option>
                <option value={2}>2⭐ trở lên</option>
                <option value={3}>3⭐ trở lên</option>
                <option value={4}>4⭐ trở lên</option>
                <option value={5}>5⭐</option>
              </select>
            </div>
          </div>

          {/* Amenities */}
          <div>
            <Label>Tiện nghi</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {amenitiesList.map((amenity) => (
                <Badge
                  key={amenity}
                  variant={selectedAmenities.includes(amenity) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleAmenity(amenity)}
                >
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>

          <Button onClick={handleSearch} className="w-full" size="lg">
            <HotelIcon className="mr-2 h-5 w-5" />
            Tìm khách sạn
          </Button>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searched && (
        <div className="mt-6 space-y-4">
          {searchResults.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                Không tìm thấy khách sạn phù hợp. Vui lòng thử lại với tiêu chí khác.
              </CardContent>
            </Card>
          ) : (
            searchResults.map((hotel) => (
              <Card key={hotel.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <img src={hotel.image} alt={hotel.name} className="w-48 h-32 object-cover rounded-lg" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold">{hotel.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {hotel.district}, {hotel.city}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < Math.floor(hotel.rating)
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm font-semibold">{hotel.rating}</span>
                            <span className="text-sm text-muted-foreground">({hotel.reviews} đánh giá)</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Từ</p>
                          <p className="text-2xl font-bold text-primary">{formatCurrency(hotel.pricePerNight)}</p>
                          <p className="text-sm text-muted-foreground">/đêm</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-3">
                        {hotel.amenities.slice(0, 6).map((amenity) => (
                          <Badge key={amenity} variant="secondary">
                            {amenity}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2 mt-4">
                        {hotel.roomTypes.slice(0, 2).map((roomType) => (
                          <Button
                            key={roomType.id}
                            variant="outline"
                            onClick={() => handleBookHotel(hotel, roomType)}
                          >
                            {roomType.name} - {formatCurrency(roomType.pricePerNight)}/đêm
                          </Button>
                        ))}
                        <Button variant="ghost" onClick={() => handleAskCommunity(hotel)}>
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Hỏi cộng đồng
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Booking Dialog */}
      {selectedHotel && selectedRoomType && (
        <GenericBookingDialog
          open={bookingDialogOpen}
          onOpenChange={setBookingDialogOpen}
          title={`Đặt phòng: ${selectedHotel.name}`}
          description="Thêm khách lưu trú và điền thông tin liên hệ"
          basePrice={
            selectedRoomType.pricePerNight *
            Math.ceil(
              (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
            ) *
            rooms
          }
          orderType="hotel"
          orderDetails={{
            hotelName: selectedHotel.name,
            location: selectedHotel.location,
            checkIn,
            checkOut,
            rooms,
            roomType: selectedRoomType.name,
            pricePerNight: selectedRoomType.pricePerNight,
            nights: Math.ceil(
              (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
            ),
          }}
          onSuccess={(orderId) => {
            router.push(`/orders/${orderId}`);
          }}
        />
      )}

      {/* Ask Community Dialog */}
      {askCommunityPayload && (
        <AskCommunityDialog
          open={askCommunityOpen}
          onOpenChange={setAskCommunityOpen}
          type="hotel"
          payload={askCommunityPayload}
        />
      )}
      </div>
    </>
  );
}

