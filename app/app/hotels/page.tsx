"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Hotel, Search, Star, MapPin, Wifi, Coffee, Car, Utensils } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { useRouter } from "next/navigation";

// Mock hotel data
const mockHotels = [
  {
    id: "hotel-1",
    name: "Khách sạn Mường Thanh Luxury",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
    location: "Hà Nội",
    rating: 4.8,
    reviews: 1250,
    pricePerNight: 1200000,
    amenities: ["Wifi", "Bữa sáng", "Bãi đỗ xe", "Nhà hàng"],
    roomType: "Deluxe",
  },
  {
    id: "hotel-2",
    name: "Vinpearl Hotel Đà Nẵng",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop",
    location: "Đà Nẵng",
    rating: 4.9,
    reviews: 2100,
    pricePerNight: 2500000,
    amenities: ["Wifi", "Bữa sáng", "Bãi đỗ xe", "Nhà hàng", "Hồ bơi"],
    roomType: "Suite",
  },
  {
    id: "hotel-3",
    name: "Liberty Central Saigon",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop",
    location: "TP.HCM",
    rating: 4.7,
    reviews: 980,
    pricePerNight: 1800000,
    amenities: ["Wifi", "Bữa sáng", "Nhà hàng", "Gym"],
    roomType: "Superior",
  },
  {
    id: "hotel-4",
    name: "Ana Mandara Đà Lạt",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop",
    location: "Đà Lạt",
    rating: 4.6,
    reviews: 750,
    pricePerNight: 1500000,
    amenities: ["Wifi", "Bữa sáng", "Bãi đỗ xe", "Spa"],
    roomType: "Deluxe",
  },
];

const amenityIcons: Record<string, any> = {
  Wifi: Wifi,
  "Bữa sáng": Coffee,
  "Bãi đỗ xe": Car,
  "Nhà hàng": Utensils,
  "Hồ bơi": Hotel,
  Gym: Hotel,
  Spa: Hotel,
};

export default function HotelsPage() {
  const { user, isAuthenticated, addBooking } = useAuth();
  const router = useRouter();

  const [searchParams, setSearchParams] = useState({
    location: "Hà Nội",
    checkIn: new Date().toISOString().split("T")[0],
    checkOut: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    guests: 2,
    roomType: "Deluxe",
  });

  const [filteredHotels, setFilteredHotels] = useState(mockHotels);
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [bookingStep, setBookingStep] = useState<"search" | "booking">("search");

  const handleSearch = () => {
    const filtered = mockHotels.filter(
      (hotel) =>
        hotel.location.toLowerCase().includes(searchParams.location.toLowerCase()) &&
        hotel.roomType.toLowerCase().includes(searchParams.roomType.toLowerCase())
    );
    setFilteredHotels(filtered);
  };

  const handleBookHotel = (hotel: any) => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    setSelectedHotel(hotel);
    setBookingStep("booking");
  };

  const calculateNights = () => {
    const checkIn = new Date(searchParams.checkIn);
    const checkOut = new Date(searchParams.checkOut);
    return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
  };

  const handleConfirmBooking = () => {
    if (!selectedHotel || !user) return;

    const nights = calculateNights();
    const booking = {
      id: Date.now().toString(),
      tourSlug: selectedHotel.id,
      tourTitle: `${selectedHotel.name} - ${selectedHotel.roomType}`,
      fullName: user.fullName || user.username,
      email: user.email,
      phone: user.phone || "",
      adults: searchParams.guests,
      children: 0,
      departureDate: searchParams.checkIn,
      totalPrice: selectedHotel.pricePerNight * nights,
      createdAt: new Date(),
      status: "pending" as const,
    };

    addBooking(booking);
    router.push(`/app/booking-confirmation?id=${booking.id}`);
  };

  return (
    <div className="container py-6 max-w-6xl">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Hotel className="h-8 w-8 text-primary" />
            Đặt khách sạn
          </h1>
          <p className="text-muted-foreground">Tìm kiếm và đặt phòng khách sạn ưng ý</p>
        </div>

        {bookingStep === "search" ? (
          <>
            {/* Search Form */}
            <Card>
              <CardHeader>
                <CardTitle>Tìm kiếm khách sạn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Điểm đến</Label>
                    <Input
                      id="location"
                      value={searchParams.location}
                      onChange={(e) => setSearchParams({ ...searchParams, location: e.target.value })}
                      placeholder="Hà Nội"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="checkIn">Ngày nhận phòng</Label>
                    <Input
                      id="checkIn"
                      type="date"
                      value={searchParams.checkIn}
                      onChange={(e) => setSearchParams({ ...searchParams, checkIn: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="checkOut">Ngày trả phòng</Label>
                    <Input
                      id="checkOut"
                      type="date"
                      value={searchParams.checkOut}
                      onChange={(e) => setSearchParams({ ...searchParams, checkOut: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guests">Số khách</Label>
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      max="10"
                      value={searchParams.guests}
                      onChange={(e) =>
                        setSearchParams({ ...searchParams, guests: parseInt(e.target.value) })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="roomType">Loại phòng</Label>
                    <Input
                      id="roomType"
                      value={searchParams.roomType}
                      onChange={(e) => setSearchParams({ ...searchParams, roomType: e.target.value })}
                      placeholder="Deluxe"
                    />
                  </div>
                </div>

                <Button onClick={handleSearch} className="w-full mt-4" size="lg">
                  <Search className="mr-2 h-4 w-4" />
                  Tìm kiếm khách sạn
                </Button>
              </CardContent>
            </Card>

            {/* Hotel Results */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">
                Kết quả tìm kiếm ({filteredHotels.length} khách sạn)
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredHotels.map((hotel) => (
                  <Card key={hotel.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-48 object-cover"
                    />
                    <CardContent className="p-4 space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg">{hotel.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {hotel.location}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{hotel.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          ({hotel.reviews} đánh giá)
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {hotel.amenities.slice(0, 4).map((amenity) => {
                          const Icon = amenityIcons[amenity] || Hotel;
                          return (
                            <Badge key={amenity} variant="secondary" className="gap-1">
                              <Icon className="h-3 w-3" />
                              {amenity}
                            </Badge>
                          );
                        })}
                      </div>

                      <div className="flex items-end justify-between pt-2 border-t">
                        <div>
                          <p className="text-xs text-muted-foreground">Giá/đêm từ</p>
                          <p className="text-xl font-bold text-primary">
                            {hotel.pricePerNight.toLocaleString("vi-VN")}đ
                          </p>
                        </div>
                        <Button onClick={() => handleBookHotel(hotel)}>Đặt phòng</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Booking Confirmation */
          <Card>
            <CardHeader>
              <CardTitle>Xác nhận đặt phòng</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {selectedHotel && (
                <>
                  <div className="flex gap-4">
                    <img
                      src={selectedHotel.image}
                      alt={selectedHotel.name}
                      className="w-32 h-32 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{selectedHotel.name}</h3>
                      <p className="text-muted-foreground">{selectedHotel.location}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{selectedHotel.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold">Thông tin đặt phòng</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Loại phòng</p>
                        <p className="font-semibold">{selectedHotel.roomType}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Số khách</p>
                        <p className="font-semibold">{searchParams.guests} người</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Ngày nhận phòng</p>
                        <p className="font-semibold">
                          {new Date(searchParams.checkIn).toLocaleDateString("vi-VN")}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Ngày trả phòng</p>
                        <p className="font-semibold">
                          {new Date(searchParams.checkOut).toLocaleDateString("vi-VN")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Số đêm</span>
                      <span className="font-semibold">{calculateNights()} đêm</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Giá/đêm</span>
                      <span className="font-semibold">
                        {selectedHotel.pricePerNight.toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-lg pt-2 border-t">
                      <span className="font-semibold">Tổng chi phí</span>
                      <span className="text-2xl font-bold text-primary">
                        {(selectedHotel.pricePerNight * calculateNights()).toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setBookingStep("search")} className="flex-1">
                      Quay lại
                    </Button>
                    <Button onClick={handleConfirmBooking} className="flex-1">
                      Xác nhận đặt phòng
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

