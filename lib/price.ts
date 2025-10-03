/**
 * Price calculation utilities
 */

import type { BookingMember } from "./booking-types";

export interface PriceConfig {
  basePrice: number;
  childDiscount: number; // 0-1, e.g., 0.3 = 30% discount
}

export interface PriceBreakdown {
  adults: number;
  children: number;
  adultPrice: number;
  childPrice: number;
  subtotal: number;
  discount: number;
  total: number;
}

/**
 * Calculate total price based on members
 */
export function calculateTotalPrice(
  members: BookingMember[],
  basePrice: number,
  childDiscount: number = 0.3
): PriceBreakdown {
  const adults = members.filter((m) => m.type === "adult").length;
  const children = members.filter((m) => m.type === "child").length;

  const adultPrice = basePrice;
  const childPrice = basePrice * (1 - childDiscount);

  const subtotal = adults * adultPrice + children * childPrice;
  const discount = children * (basePrice * childDiscount);
  const total = subtotal;

  return {
    adults,
    children,
    adultPrice,
    childPrice,
    subtotal,
    discount,
    total,
  };
}

/**
 * Apply voucher discount
 */
export function applyVoucherDiscount(
  total: number,
  voucherValue: number
): number {
  return Math.max(0, total - voucherValue);
}

/**
 * Calculate price for hotel booking
 */
export function calculateHotelPrice(
  pricePerNight: number,
  nights: number,
  rooms: number = 1
): number {
  return pricePerNight * nights * rooms;
}

/**
 * Calculate price for flight booking
 */
export function calculateFlightPrice(
  members: BookingMember[],
  basePrice: number,
  isRoundTrip: boolean = false,
  childDiscount: number = 0.3
): PriceBreakdown {
  const multiplier = isRoundTrip ? 2 : 1;
  const adjustedBasePrice = basePrice * multiplier;

  return calculateTotalPrice(members, adjustedBasePrice, childDiscount);
}

/**
 * Format price breakdown for display
 */
export function formatPriceBreakdown(breakdown: PriceBreakdown): string {
  const lines: string[] = [];

  if (breakdown.adults > 0) {
    lines.push(`${breakdown.adults} người lớn × ${breakdown.adultPrice.toLocaleString("vi-VN")}đ`);
  }

  if (breakdown.children > 0) {
    lines.push(`${breakdown.children} trẻ em × ${breakdown.childPrice.toLocaleString("vi-VN")}đ`);
  }

  if (breakdown.discount > 0) {
    lines.push(`Giảm giá trẻ em: -${breakdown.discount.toLocaleString("vi-VN")}đ`);
  }

  lines.push(`Tổng cộng: ${breakdown.total.toLocaleString("vi-VN")}đ`);

  return lines.join("\n");
}

