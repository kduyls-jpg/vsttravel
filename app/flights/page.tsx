"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plane, Calendar, Users, ArrowRight, MessageCircle, Clock } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { generateFlights, getAirports } from "@/lib/mock-flights";
import { setToStorage, getFromStorage, STORAGE_KEYS } from "@/lib/storage";
import { formatCurrency } from "@/lib/utils";
import type { FlightInfo, Order, Post } from "@/lib/types";
import { GenericBookingDialog } from "@/components/booking/GenericBookingDialog";
import { AppHeader } from "@/components/layout/AppHeader";
import { AskCommunityDialog } from "@/components/community/AskCommunityDialog";
import { QuickCityButtons } from "@/components/search/QuickSearchButtons";

export default function FlightsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const airports = getAirports();

  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("oneway");
  const [from, setFrom] = useState("SGN");
  const [to, setTo] = useState("HAN");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  const [searchResults, setSearchResults] = useState<FlightInfo[]>([]);
  const [returnFlights, setReturnFlights] = useState<FlightInfo[]>([]);
  const [selectedOutbound, setSelectedOutbound] = useState<FlightInfo | null>(null);
  const [selectedReturn, setSelectedReturn] = useState<FlightInfo | null>(null);
  const [searched, setSearched] = useState(false);
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [askCommunityOpen, setAskCommunityOpen] = useState(false);
  const [askCommunityPayload, setAskCommunityPayload] = useState<any>(null);

  const handleSearch = () => {
    if (!from || !to || !departDate) {
      alert("Vui lòng điền đầy đủ thông tin");
      return;
    }

    const outbound = generateFlights(from, to, departDate);
    setSearchResults(outbound);

    if (tripType === "roundtrip" && returnDate) {
      const returns = generateFlights(to, from, returnDate);
      setReturnFlights(returns);
    } else {
      setReturnFlights([]);
    }

    setSearched(true);
    setSelectedOutbound(null);
    setSelectedReturn(null);
  };

  const handleBookFlight = () => {
    if (!user) {
      alert("Vui lòng đăng nhập để đặt vé");
      router.push("/login");
      return;
    }

    if (!selectedOutbound) {
      alert("Vui lòng chọn chuyến bay");
      return;
    }

    if (tripType === "roundtrip" && !selectedReturn) {
      alert("Vui lòng chọn chuyến bay về");
      return;
    }

    // Open booking dialog with members
    setBookingDialogOpen(true);
  };

  const handleAskCommunity = (flight: FlightInfo) => {
    if (!user) {
      alert("Vui lòng đăng nhập");
      router.push("/login");
      return;
    }

    const fromAirport = airports.find((a) => a.code === from);
    const toAirport = airports.find((a) => a.code === to);

    setAskCommunityPayload({
      ...flight,
      from: fromAirport?.city || from,
      to: toAirport?.city || to,
    });
    setAskCommunityOpen(true);
  };

  const totalPrice = selectedOutbound
    ? selectedOutbound.price * adults +
      selectedOutbound.price * 0.7 * children +
      selectedOutbound.price * 0.1 * infants +
      (selectedReturn
        ? selectedReturn.price * adults +
          selectedReturn.price * 0.7 * children +
          selectedReturn.price * 0.1 * infants
        : 0)
    : 0;

  return (
    <>
      <AppHeader />
      <div className="container py-6 max-w-6xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="h-6 w-6" />
            Tìm vé máy bay
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Trip Type */}
          <Tabs value={tripType} onValueChange={(v) => setTripType(v as any)}>
            <TabsList>
              <TabsTrigger value="oneway">Một chiều</TabsTrigger>
              <TabsTrigger value="roundtrip">Khứ hồi</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Search Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label>Từ</Label>
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                {airports.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label>Đến</Label>
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                {airports.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label>Ngày đi</Label>
              <Input type="date" value={departDate} onChange={(e) => setDepartDate(e.target.value)} />
            </div>
          </div>

          {/* Quick city selection */}
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Chọn nhanh thành phố:</Label>
            <QuickCityButtons
              onSelect={(city) => {
                const airport = airports.find((a) => a.city === city);
                if (airport) setTo(airport.code);
              }}
              selectedCity={airports.find((a) => a.code === to)?.city}
            />
          </div>

          {/* Passengers */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Người lớn</Label>
              <Input type="number" min={1} value={adults} onChange={(e) => setAdults(parseInt(e.target.value) || 1)} />
            </div>
            <div>
              <Label>Trẻ em (2-12 tuổi)</Label>
              <Input type="number" min={0} value={children} onChange={(e) => setChildren(parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <Label>Em bé (&lt;2 tuổi)</Label>
              <Input type="number" min={0} value={infants} onChange={(e) => setInfants(parseInt(e.target.value) || 0)} />
            </div>
          </div>

          <Button onClick={handleSearch} className="w-full" size="lg">
            <Plane className="mr-2 h-5 w-5" />
            Tìm chuyến bay
          </Button>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searched && (
        <div className="mt-6 space-y-6">
          {/* Outbound Flights */}
          <Card>
            <CardHeader>
              <CardTitle>Chuyến đi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {searchResults.map((flight) => (
                <div
                  key={flight.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedOutbound?.id === flight.id ? "border-primary bg-primary/5" : "hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedOutbound(flight)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold">{flight.airline}</p>
                      <p className="text-sm text-muted-foreground">{flight.flightNumber}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="font-bold">{flight.departureTime}</p>
                        <p className="text-xs text-muted-foreground">{from}</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <p className="text-xs">{flight.duration}</p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold">{flight.arrivalTime}</p>
                        <p className="text-xs text-muted-foreground">{to}</p>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-bold text-primary">{formatCurrency(flight.price)}</p>
                      <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleAskCommunity(flight); }}>
                        <MessageCircle className="h-4 w-4 mr-1" />
                        Hỏi
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Return Flights */}
          {tripType === "roundtrip" && returnFlights.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Chuyến về</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {returnFlights.map((flight) => (
                  <div
                    key={flight.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedReturn?.id === flight.id ? "border-primary bg-primary/5" : "hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedReturn(flight)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-semibold">{flight.airline}</p>
                        <p className="text-sm text-muted-foreground">{flight.flightNumber}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="font-bold">{flight.departureTime}</p>
                          <p className="text-xs text-muted-foreground">{to}</p>
                        </div>
                        <div className="flex flex-col items-center">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <p className="text-xs">{flight.duration}</p>
                        </div>
                        <div className="text-center">
                          <p className="font-bold">{flight.arrivalTime}</p>
                          <p className="text-xs text-muted-foreground">{from}</p>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <p className="font-bold text-primary">{formatCurrency(flight.price)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Booking Summary */}
          {selectedOutbound && (tripType === "oneway" || selectedReturn) && (
            <Card>
              <CardHeader>
                <CardTitle>Tổng cộng</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Người lớn ({adults})</span>
                    <span>{formatCurrency(selectedOutbound.price * adults)}</span>
                  </div>
                  {children > 0 && (
                    <div className="flex justify-between">
                      <span>Trẻ em ({children})</span>
                      <span>{formatCurrency(selectedOutbound.price * 0.7 * children)}</span>
                    </div>
                  )}
                  {infants > 0 && (
                    <div className="flex justify-between">
                      <span>Em bé ({infants})</span>
                      <span>{formatCurrency(selectedOutbound.price * 0.1 * infants)}</span>
                    </div>
                  )}
                  {selectedReturn && (
                    <>
                      <div className="border-t pt-2 mt-2">
                        <p className="text-sm font-semibold mb-2">Chuyến về</p>
                      </div>
                      <div className="flex justify-between">
                        <span>Người lớn ({adults})</span>
                        <span>{formatCurrency(selectedReturn.price * adults)}</span>
                      </div>
                      {children > 0 && (
                        <div className="flex justify-between">
                          <span>Trẻ em ({children})</span>
                          <span>{formatCurrency(selectedReturn.price * 0.7 * children)}</span>
                        </div>
                      )}
                      {infants > 0 && (
                        <div className="flex justify-between">
                          <span>Em bé ({infants})</span>
                          <span>{formatCurrency(selectedReturn.price * 0.1 * infants)}</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
                <div className="border-t pt-4 flex justify-between items-center">
                  <span className="text-lg font-bold">Tổng cộng</span>
                  <span className="text-2xl font-bold text-primary">{formatCurrency(totalPrice)}</span>
                </div>
                <Button onClick={handleBookFlight} className="w-full" size="lg">
                  Đặt vé ngay
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Booking Dialog */}
      {selectedOutbound && (
        <GenericBookingDialog
          open={bookingDialogOpen}
          onOpenChange={setBookingDialogOpen}
          title={`Đặt vé máy bay: ${from} → ${to}${tripType === "roundtrip" ? ` → ${from}` : ""}`}
          description="Thêm hành khách và điền thông tin liên hệ"
          basePrice={selectedOutbound.price + (selectedReturn?.price || 0)}
          orderType="flight"
          orderDetails={{
            from,
            to,
            departureDate: departDate,
            returnDate: tripType === "roundtrip" ? returnDate : undefined,
            outboundFlight: selectedOutbound,
            returnFlight: selectedReturn || undefined,
            tripType,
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
          type="flight"
          payload={askCommunityPayload}
        />
      )}
      </div>
    </>
  );
}

