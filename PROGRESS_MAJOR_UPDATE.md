# 🚧 TIẾN ĐỘ CẬP NHẬT LỚN - VST Travel

## 📊 Tổng quan

Đang thực hiện cập nhật lớn với 8 phases chính:

### ✅ Phase 1: Core utilities and types (HOÀN THÀNH)

**Files đã tạo:**
1. ✅ `lib/booking-types.ts` - Types và utilities cho booking members
   - BookingMember interface
   - calculateAge(), getMemberType()
   - parseCSVMembers() - parse CSV format
   - parseQRCCCD() - parse QR code from CCCD

2. ✅ `lib/price.ts` - Price calculation utilities
   - calculateTotalPrice() - tính theo người lớn/trẻ em
   - applyVoucherDiscount()
   - calculateHotelPrice()
   - calculateFlightPrice()
   - formatPriceBreakdown()

3. ✅ `components/booking/QRScanner.tsx` - QR scanner component
   - Camera access
   - QR code scanning (mock implementation)
   - Parse CCCD data

4. ✅ `components/booking/MemberForm.tsx` - Form thêm/sửa thành viên
   - Input: Họ tên, Ngày sinh, Quan hệ, CCCD
   - Auto-detect type từ ngày sinh
   - Validation

5. ✅ `components/booking/CSVImport.tsx` - Import CSV dialog
   - Textarea nhập CSV
   - Parse và validate
   - Example format

**Files đã sửa:**
1. ✅ `lib/types.ts` - Thêm OrderMember interface
   - OrderMember với id, fullName, dateOfBirth, relationship, idNumber, type, age
   - Order.members?: OrderMember[]
   - Order.vouchersUsed?: string[]

---

### 🔄 Phase 2: Tour Modal redesign (ĐANG LÀM)

**Cần làm:**
1. ⏳ Tạo `components/tour/TourGallery.tsx` - Carousel + Lightbox
   - Đọc gallery[] từ tour data
   - Nếu < 12 ảnh → ghép Unsplash placeholder
   - Carousel với thumbnail strip
   - Click mở lightbox

2. ⏳ Tạo `components/tour/TourPolicy.tsx` - Tab chính sách
   - Includes list
   - Excludes list
   - Điều kiện hoãn/hủy

3. ⏳ Tạo `components/tour/TourReviews.tsx` - Tab đánh giá
   - Review list (mock data)
   - Form rating (mock)

4. ⏳ Refactor `components/tour/TourModal.tsx`
   - Hero image
   - Tabs: Hình ảnh | Chính sách | Đánh giá
   - Booking panel sticky bottom

---

### ⏸️ Phase 3: Booking Dialog with members (CHỜ)

**Cần làm:**
1. ⏳ Refactor `components/tour/BookingDialog.tsx`
   - Thay adults/children bằng members[]
   - Nút "+ Thêm thành viên" → MemberForm
   - Checkbox "Thêm tôi" (từ user)
   - Checkbox chọn từ user.familyMembers[]
   - Nút "Nhập CSV" → CSVImport
   - Nút "Quét QR" → QRScanner
   - Bảng members với edit/remove
   - Tính tổng theo PriceBreakdown
   - Hiển thị breakdown: adults × price, children × price

2. ⏳ Tạo `components/booking/MemberList.tsx`
   - Table hiển thị members
   - Actions: Edit, Remove
   - Summary: X người lớn, Y trẻ em

---

### ⏸️ Phase 4: Flights & Hotels booking (CHỜ)

**Cần làm:**
1. ⏳ `app/flights/page.tsx`
   - Sau khi chọn chuyến → mở BookingDialog (shared)
   - Pass flight data + basePrice
   - Calculate với isRoundTrip

2. ⏳ `app/hotels/page.tsx`
   - Thêm amenity filter chips
   - Bấm "Đặt phòng" → mở BookingDialog
   - Pass hotel data + pricePerNight × nights

---

### ⏸️ Phase 5: Orders enhancement (CHỜ)

**Đã làm một phần (từ trước):**
- ✅ `lib/payments.ts` - transferContentFor()
- ✅ QRPaymentDialog - auto-fill, voucher selection
- ✅ Orders page - filters

**Cần kiểm tra và hoàn thiện:**
- ⏳ Đảm bảo members[] hiển thị trong order detail
- ⏳ Voucher selection hoạt động đúng
- ⏳ Filter theo status/type hoạt động

---

### ⏸️ Phase 6: Header navigation (CHỜ)

**Cần làm:**
1. ⏳ `components/layout/Header.tsx`
   - Bỏ mục "Trang chủ"
   - Logo click → navigate to "/"
   - Menu order: Tour | Vé máy bay | Khách sạn | Cộng đồng | Đơn hàng | Tài khoản
   - Tour có submenu: Nội địa / Quốc tế
   - Bỏ thanh tìm kiếm nhanh

---

### ⏸️ Phase 7: Image aspect ratios (CHỜ)

**Cần làm:**
1. ⏳ `components/community/PostCard.tsx`
   - Hỗ trợ aspect ratio 1:1 và 4:5
   - 1 ảnh: aspect-4/5, max-width
   - 2 ảnh: grid 2 cột
   - ≥3 ảnh: masonry/grid
   - Click mở lightbox

2. ⏳ `components/community/PostComposer.tsx`
   - Nén ảnh >2MB (đã có)
   - Preview với aspect ratio đúng

---

### ⏸️ Phase 8: Testing and documentation (CHỜ)

**Cần làm:**
1. ⏳ Test tất cả features
2. ⏳ Tạo file tài liệu cuối cùng
3. ⏳ Schema localStorage
4. ⏳ Hướng dẫn test chi tiết

---

## 📋 Files đã tạo/sửa (tổng hợp)

### **Files tạo mới: 5**
1. `lib/booking-types.ts`
2. `lib/price.ts`
3. `components/booking/QRScanner.tsx`
4. `components/booking/MemberForm.tsx`
5. `components/booking/CSVImport.tsx`

### **Files đã sửa: 1**
1. `lib/types.ts` - Thêm OrderMember, Order.members, Order.vouchersUsed

### **Files cần tạo: ~10**
1. `components/tour/TourGallery.tsx`
2. `components/tour/TourPolicy.tsx`
3. `components/tour/TourReviews.tsx`
4. `components/booking/MemberList.tsx`
5. ... (và các files khác)

### **Files cần sửa: ~8**
1. `components/tour/TourModal.tsx`
2. `components/tour/BookingDialog.tsx`
3. `app/flights/page.tsx`
4. `app/hotels/page.tsx`
5. `app/orders/page.tsx`
6. `app/orders/[id]/page.tsx`
7. `components/layout/Header.tsx`
8. `components/community/PostCard.tsx`

---

## 🗄️ Schema localStorage (dự kiến)

### **vst_orders**
```typescript
{
  id: string;
  userId: string;
  type: 'tour' | 'flight' | 'hotel';
  title: string;
  details: {...};
  members: OrderMember[]; // NEW
  totalAmount: number;
  status: OrderStatus;
  paymentNote?: string;
  vouchersUsed?: string[]; // NEW
  createdAt: Date;
  updatedAt: Date;
  history: OrderHistoryEntry[];
}
```

### **vst_users (extended)**
```typescript
{
  ...baseUser,
  familyMembers: FamilyMember[]; // Existing
  kyc?: KYC; // Existing
  verified: boolean; // Existing
  vouchers: Voucher[]; // Existing
  bookings: string[]; // Existing
  spentTotal: number; // Existing
}
```

---

## 🎯 Ước tính tiến độ

| Phase | Status | Progress |
|-------|--------|----------|
| Phase 1 | ✅ Complete | 100% |
| Phase 2 | 🔄 In Progress | 0% |
| Phase 3 | ⏸️ Pending | 0% |
| Phase 4 | ⏸️ Pending | 0% |
| Phase 5 | ⏸️ Pending | 0% |
| Phase 6 | ⏸️ Pending | 0% |
| Phase 7 | ⏸️ Pending | 0% |
| Phase 8 | ⏸️ Pending | 0% |
| **TỔNG** | | **12.5%** |

---

## ⚠️ Lưu ý

- **Auth files KHÔNG động chạm**: lib/auth-store.tsx, app/login/*, app/register/*, app/forgot-password/*, app/reset-password/*
- **Chất lượng**: TypeScript strict, 0 errors typecheck/lint
- **Tất cả files có hooks/localStorage**: `'use client'`

---

## 🚀 Tiếp theo

**Đang làm Phase 2**: Tour Modal redesign với tabs và gallery carousel.

Bạn muốn tôi:
- **A)** Tiếp tục Phase 2 (Tour Modal)
- **B)** Nhảy sang Phase khác (chỉ định)
- **C)** Tạm dừng và review code hiện tại

Vui lòng cho biết! 🙏

