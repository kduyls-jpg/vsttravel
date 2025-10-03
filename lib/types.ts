import { z } from "zod";

// Tour Types
export interface Tour {
  slug: string;
  title: string;
  subtitle?: string;
  duration: string;
  destination: string;
  heroImage: string;
  price: number;
  participants: number;
  highlights: string[];
  includes: string[];
  excludes: string[];
  itinerary: ItineraryDay[];
  gallery: string[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
}

// Community Post Types
export type PostType = 'text' | 'image' | 'video' | 'voucher';

export interface Post {
  id: string;
  type: PostType;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  hashtags: string[];
  images: string[];
  video?: string;
  videoDuration?: number; // in seconds
  likes: number;
  likedBy: string[];
  comments: Comment[];
  createdAt: Date;
  // For voucher posts
  voucherId?: string;
}

// Community Group Types
export interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  avatar: string;
  memberCount: number;
  members: string[];
  createdBy: string;
  createdAt: Date;
}

export interface GroupMessage {
  id: string;
  groupId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  image?: string;
  createdAt: Date;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: Date;
}

// Booking Types
export interface Booking {
  id: string;
  tourSlug: string;
  tourTitle: string;
  fullName: string;
  email: string;
  phone: string;
  adults: number;
  children: number;
  departureDate: string;
  totalPrice: number;
  createdAt: Date;
  status: "pending" | "confirmed" | "cancelled";
}

export const bookingSchema = z.object({
  fullName: z.string().min(2, "Họ tên phải có ít nhất 2 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().min(10, "Số điện thoại phải có ít nhất 10 số").regex(/^[0-9]+$/, "Số điện thoại chỉ chứa số"),
  adults: z.number().min(1, "Phải có ít nhất 1 người lớn"),
  children: z.number().min(0, "Số trẻ em không được âm"),
  departureDate: z.string().min(1, "Vui lòng chọn ngày khởi hành"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

// Form Schemas
export const loginSchema = z.object({
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

export const pinLoginSchema = z.object({
  pin: z.string().length(4, "PIN phải có 4 số").regex(/^\d+$/, "PIN chỉ chứa số"),
});

export const registerSchema = z.object({
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  confirmPassword: z.string(),
  pin: z.string().length(4, "PIN phải có 4 số").regex(/^\d+$/, "PIN chỉ chứa số"),
  confirmPin: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Mật khẩu không khớp",
  path: ["confirmPassword"],
}).refine((data) => data.pin === data.confirmPin, {
  message: "PIN không khớp",
  path: ["confirmPin"],
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  confirmPassword: z.string(),
  pin: z.string().length(4, "PIN phải có 4 số").regex(/^\d+$/, "PIN chỉ chứa số"),
  confirmPin: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Mật khẩu không khớp",
  path: ["confirmPassword"],
}).refine((data) => data.pin === data.confirmPin, {
  message: "PIN không khớp",
  path: ["confirmPin"],
});

export const postSchema = z.object({
  content: z.string().min(1, "Nội dung không được để trống").max(1000, "Nội dung tối đa 1000 ký tự"),
  hashtags: z.string().optional(),
  images: z.array(z.string()).optional(),
});

// Order Types
export type OrderType = 'tour' | 'flight' | 'hotel';
export type OrderStatus = 'PendingPayment' | 'PendingConfirm' | 'Processing' | 'Completed' | 'Cancelled';

export interface OrderMember {
  id: string;
  fullName: string;
  dateOfBirth?: string;
  relationship?: string;
  idNumber?: string;
  type: "adult" | "child";
  age?: number;
}

export interface Order {
  id: string;
  userId: string;
  type: OrderType;
  title: string;
  details: TourOrderDetails | FlightOrderDetails | HotelOrderDetails;
  members?: OrderMember[]; // New: list of members
  totalAmount: number;
  status: OrderStatus;
  paymentNote?: string;
  createdAt: Date;
  updatedAt: Date;
  history: OrderHistoryEntry[];
  vouchersUsed?: string[]; // New: list of voucher IDs used
}

export interface OrderHistoryEntry {
  timestamp: Date;
  action: string;
  note?: string;
}

export interface TourOrderDetails {
  tourSlug: string;
  fullName: string;
  email: string;
  phone: string;
  adults: number;
  children: number;
  departureDate: string;
}

export interface FlightOrderDetails {
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  outboundFlight: FlightInfo;
  returnFlight?: FlightInfo;
}

export interface FlightInfo {
  id: string;
  airline: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
}

export interface HotelOrderDetails {
  hotelName: string;
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  roomType: string;
  pricePerNight: number;
  nights: number;
}

// Family Member Types
export interface FamilyMember {
  id: string;
  fullName: string;
  relationship: string;
  birthDate: string;
  idCard?: string;
}

// KYC Types
export interface KYC {
  idCard: string;
  issueDate: string;
  issuePlace: string;
  verified: boolean;
  verifiedAt?: Date;
}

// Voucher Types
export interface Voucher {
  id: string;
  title: string;
  amount: number;
  expiredAt: Date;
  reason: string;
  used: boolean;
  usedAt?: Date;
}

// Ticket (Chat with Agent) Types
export interface Ticket {
  id: string;
  orderId: string;
  userId: string;
  agentId: string;
  agentName: string;
  messages: TicketMessage[];
  status: 'Open' | 'Closed';
  createdAt: Date;
  updatedAt: Date;
}

export interface TicketMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: Date;
}

export type LoginFormData = z.infer<typeof loginSchema>;
export type PinLoginFormData = z.infer<typeof pinLoginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type PostFormData = z.infer<typeof postSchema>;

