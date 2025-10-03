"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plane, Hotel } from "lucide-react";

interface QuickCityButtonsProps {
  onSelect: (city: string) => void;
  selectedCity?: string;
}

export function QuickCityButtons({ onSelect, selectedCity }: QuickCityButtonsProps) {
  const cities = ["Hà Nội", "Đà Nẵng", "TP.HCM"];

  return (
    <div className="flex gap-2 flex-wrap">
      {cities.map((city) => (
        <Button
          key={city}
          variant={selectedCity === city ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(city)}
        >
          {city}
        </Button>
      ))}
    </div>
  );
}

interface QuickDateChip {
  date: string;
  label: string;
  price?: number;
  airline?: string;
}

interface QuickDateChipsProps {
  onSelect: (date: string) => void;
  selectedDate?: string;
  type?: "flight" | "hotel";
}

export function QuickDateChips({ onSelect, selectedDate, type = "flight" }: QuickDateChipsProps) {
  const today = new Date();
  
  const chips: QuickDateChip[] = [
    {
      date: formatDate(today),
      label: "Hôm nay",
      price: type === "flight" ? 1150000 : 450000,
      airline: type === "flight" ? "VJ" : undefined,
    },
    {
      date: formatDate(addDays(today, 1)),
      label: "+1 ngày",
      price: type === "flight" ? 1280000 : 480000,
      airline: type === "flight" ? "VN" : undefined,
    },
    {
      date: formatDate(addDays(today, 2)),
      label: "+2 ngày",
      price: type === "flight" ? 1350000 : 520000,
      airline: type === "flight" ? "VJ" : undefined,
    },
    {
      date: formatDate(addDays(today, 3)),
      label: "+3 ngày",
      price: type === "flight" ? 1420000 : 550000,
      airline: type === "flight" ? "BB" : undefined,
    },
  ];

  return (
    <div className="flex gap-2 flex-wrap">
      {chips.map((chip) => (
        <Button
          key={chip.date}
          variant={selectedDate === chip.date ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(chip.date)}
          className="flex flex-col h-auto py-2 px-3"
        >
          <span className="font-medium">{chip.label}</span>
          <span className="text-xs opacity-80">
            {formatDateDisplay(chip.date)}
          </span>
          {chip.price && (
            <span className="text-xs font-semibold mt-1">
              {type === "flight" 
                ? `${(chip.price / 1000000).toFixed(2)}tr · ${chip.airline}`
                : `Từ ${(chip.price / 1000).toFixed(0)}k/đêm`
              }
            </span>
          )}
        </Button>
      ))}
    </div>
  );
}

// Helper functions
function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDateDisplay(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}`;
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

