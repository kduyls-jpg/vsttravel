"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plane, Search, Clock, Calendar, Users, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { useRouter } from "next/navigation";

// Mock flight data
const mockFlights = [
  {
    id: "VN101",
    airline: "Vietnam Airlines",
    logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=100&h=100&fit=crop",
    from: "TP.HCM (SGN)",
    to: "Hà Nội (HAN)",
    departureTime: "08:00",
    arrivalTime: "10:15",
    duration: "2h 15m",
    price: 1500000,
    seats: 12,
  },
  {
    id: "VJ202",
    airline: "VietJet Air",
    logo: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=100&h=100&fit=crop",
    from: "TP.HCM (SGN)",
    to: "Hà Nội (HAN)",
    departureTime: "10:30",
    arrivalTime: "12:45",
    duration: "2h 15m",
    price: 1200000,
    seats: 8,
  },
  {
    id: "BB303",
    airline: "Bamboo Airways",
    logo: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=100&h=100&fit=crop",
    from: "TP.HCM (SGN)",
    to: "Hà Nội (HAN)",
    departureTime: "14:00",
    arrivalTime: "16:15",
    duration: "2h 15m",
    price: 1350000,
    seats: 20,
  },
  {
    id: "VN104",
    airline: "Vietnam Airlines",
    logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=100&h=100&fit=crop",
    from: "TP.HCM (SGN)",
    to: "Đà Nẵng (DAD)",
    departureTime: "09:00",
    arrivalTime: "10:20",
    duration: "1h 20m",
    price: 900000,
    seats: 15,
  },
];

export default function FlightsPage() {
  const { user, isAuthenticated, addBooking } = useAuth();
  const router = useRouter();

  const [searchParams, setSearchParams] = useState({
    from: "TP.HCM (SGN)",
    to: "Hà Nội (HAN)",
    date: new Date().toISOString().split("T")[0],
    passengers: 1,
  });

  const [filteredFlights, setFilteredFlights] = useState(mockFlights);
  const [selectedFlight, setSelectedFlight] = useState<any>(null);
  const [bookingStep, setBookingStep] = useState<"search" | "booking">("search");

  const handleSearch = () => {
    const filtered = mockFlights.filter(
      (flight) =>
        flight.from.includes(searchParams.from) &&
        flight.to.includes(searchParams.to)
    );
    setFilteredFlights(filtered);
  };

  const handleBookFlight = (flight: any) => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    setSelectedFlight(flight);
    setBookingStep("booking");
  };

  const handleConfirmBooking = () => {
    if (!selectedFlight || !user) return;

    const booking = {
      id: Date.now().toString(),
      tourSlug: selectedFlight.id,
      tourTitle: `Chuyến bay ${selectedFlight.from} → ${selectedFlight.to}`,
      fullName: user.fullName || user.username,
      email: user.email,
      phone: user.phone || "",
      adults: searchParams.passengers,
      children: 0,
      departureDate: searchParams.date,
      totalPrice: selectedFlight.price * searchParams.passengers,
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
            <Plane className="h-8 w-8 text-primary" />
            Đặt vé máy bay
          </h1>
          <p className="text-muted-foreground">Tìm kiếm và đặt vé máy bay giá tốt</p>
        </div>

        {bookingStep === "search" ? (
          <>
            {/* Search Form */}
            <Card>
              <CardHeader>
                <CardTitle>Tìm kiếm chuyến bay</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="from">Điểm đi</Label>
                    <Input
                      id="from"
                      value={searchParams.from}
                      onChange={(e) => setSearchParams({ ...searchParams, from: e.target.value })}
                      placeholder="TP.HCM (SGN)"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="to">Điểm đến</Label>
                    <Input
                      id="to"
                      value={searchParams.to}
                      onChange={(e) => setSearchParams({ ...searchParams, to: e.target.value })}
                      placeholder="Hà Nội (HAN)"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">Ngày bay</Label>
                    <Input
                      id="date"
                      type="date"
                      value={searchParams.date}
                      onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="passengers">Số hành khách</Label>
                    <Input
                      id="passengers"
                      type="number"
                      min="1"
                      max="9"
                      value={searchParams.passengers}
                      onChange={(e) =>
                        setSearchParams({ ...searchParams, passengers: parseInt(e.target.value) })
                      }
                    />
                  </div>
                </div>

                <Button onClick={handleSearch} className="w-full mt-4" size="lg">
                  <Search className="mr-2 h-4 w-4" />
                  Tìm kiếm chuyến bay
                </Button>
              </CardContent>
            </Card>

            {/* Flight Results */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">
                Kết quả tìm kiếm ({filteredFlights.length} chuyến bay)
              </h2>

              {filteredFlights.map((flight) => (
                <Card key={flight.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between gap-4">
                      {/* Airline Info */}
                      <div className="flex items-center gap-4">
                        <img
                          src={flight.logo}
                          alt={flight.airline}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold">{flight.airline}</p>
                          <p className="text-sm text-muted-foreground">{flight.id}</p>
                        </div>
                      </div>

                      {/* Flight Details */}
                      <div className="flex items-center gap-6 flex-1">
                        <div className="text-center">
                          <p className="text-2xl font-bold">{flight.departureTime}</p>
                          <p className="text-sm text-muted-foreground">{flight.from}</p>
                        </div>

                        <div className="flex-1 flex flex-col items-center">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">{flight.duration}</span>
                          </div>
                          <div className="w-full h-px bg-border my-2 relative">
                            <Plane className="h-4 w-4 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background" />
                          </div>
                          <p className="text-xs text-muted-foreground">Bay thẳng</p>
                        </div>

                        <div className="text-center">
                          <p className="text-2xl font-bold">{flight.arrivalTime}</p>
                          <p className="text-sm text-muted-foreground">{flight.to}</p>
                        </div>
                      </div>

                      {/* Price & Booking */}
                      <div className="text-right space-y-2">
                        <p className="text-2xl font-bold text-primary">
                          {flight.price.toLocaleString("vi-VN")}đ
                        </p>
                        <Badge variant={flight.seats < 10 ? "destructive" : "secondary"}>
                          {flight.seats} chỗ trống
                        </Badge>
                        <Button onClick={() => handleBookFlight(flight)} className="w-full">
                          Đặt vé
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        ) : (
          /* Booking Confirmation */
          <Card>
            <CardHeader>
              <CardTitle>Xác nhận đặt vé</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {selectedFlight && (
                <>
                  <div className="space-y-4">
                    <h3 className="font-semibold">Thông tin chuyến bay</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Hãng bay</p>
                        <p className="font-semibold">{selectedFlight.airline}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Mã chuyến bay</p>
                        <p className="font-semibold">{selectedFlight.id}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Điểm đi</p>
                        <p className="font-semibold">{selectedFlight.from}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Điểm đến</p>
                        <p className="font-semibold">{selectedFlight.to}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Giờ khởi hành</p>
                        <p className="font-semibold">{selectedFlight.departureTime}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Giờ đến</p>
                        <p className="font-semibold">{selectedFlight.arrivalTime}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-muted-foreground">Số hành khách</span>
                      <span className="font-semibold">{searchParams.passengers} người</span>
                    </div>
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-semibold">Tổng chi phí</span>
                      <span className="text-2xl font-bold text-primary">
                        {(selectedFlight.price * searchParams.passengers).toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setBookingStep("search")} className="flex-1">
                      Quay lại
                    </Button>
                    <Button onClick={handleConfirmBooking} className="flex-1">
                      Xác nhận đặt vé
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

