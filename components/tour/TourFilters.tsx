"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { cn } from "@/lib/utils";

interface TourFiltersProps {
  onFilterChange: (filters: TourFilterData) => void;
}

export interface TourFilterData {
  name: string;
  departureDate: Date | undefined;
  duration: string;
  minPrice: string;
  maxPrice: string;
}

const durationOptions = [
  { value: "all", label: "Tất cả" },
  { value: "1", label: "1 Ngày" },
  { value: "2", label: "2N1Đ" },
  { value: "3", label: "3N2Đ" },
  { value: "4", label: "4N3Đ" },
  { value: "5", label: "5N4Đ" },
  { value: "6", label: "6N5Đ" },
  { value: "7", label: "7N6Đ" },
  { value: "8", label: "8N7Đ" },
  { value: "9", label: "9N8Đ" },
  { value: "10", label: "10N9Đ" },
];

export function TourFilters({ onFilterChange }: TourFiltersProps) {
  const [filters, setFilters] = useState<TourFilterData>({
    name: "",
    departureDate: undefined,
    duration: "all",
    minPrice: "",
    maxPrice: "",
  });

  const handleFilterChange = (key: keyof TourFilterData, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  const handleApplyFilters = () => {
    onFilterChange(filters);
  };

  const handleResetFilters = () => {
    const resetFilters: TourFilterData = {
      name: "",
      departureDate: undefined,
      duration: "all",
      minPrice: "",
      maxPrice: "",
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Filter className="h-5 w-5 text-primary" />
          Lọc tìm kiếm
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Tour Name */}
        <div className="space-y-2">
          <Label htmlFor="tour-name">Tên tour</Label>
          <Input
            id="tour-name"
            placeholder="Nhập tên tour..."
            value={filters.name}
            onChange={(e) => handleFilterChange("name", e.target.value)}
          />
        </div>

        {/* Departure Date */}
        <div className="space-y-2">
          <Label>Ngày khởi hành</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !filters.departureDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {filters.departureDate ? (
                  format(filters.departureDate, "dd/MM/yyyy", { locale: vi })
                ) : (
                  <span>Chọn ngày</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={filters.departureDate}
                onSelect={(date) => handleFilterChange("departureDate", date)}
                initialFocus
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Duration - Select Dropdown */}
        <div className="space-y-2">
          <Label>Số ngày</Label>
          <Select
            value={filters.duration}
            onValueChange={(value) => handleFilterChange("duration", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn số ngày" />
            </SelectTrigger>
            <SelectContent>
              {durationOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div className="space-y-2">
          <Label>Kinh phí (VNĐ)</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Từ"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange("minPrice", e.target.value)}
            />
            <Input
              type="number"
              placeholder="Đến"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button onClick={handleApplyFilters} className="flex-1">
            Áp dụng
          </Button>
          <Button onClick={handleResetFilters} variant="outline" className="flex-1">
            Đặt lại
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

