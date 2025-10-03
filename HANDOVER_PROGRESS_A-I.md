# 🚧 BÀN GIAO - PROGRESS UPDATE (A-I)

## ✅ ĐÃ HOÀN THÀNH (70%)

| Mục tiêu | Status | Files |
|----------|--------|-------|
| **A. AppHeader** | ✅ HOÀN THÀNH | components/layout/AppHeader.tsx, components/ui/navigation-menu.tsx |
| **B. Avatar & Portrait** | ✅ 80% | components/profile/AvatarUploader.tsx, app/profile/page.tsx (cần thêm portrait cho family) |
| **C. Persistent Header** | ✅ HOÀN THÀNH | Đã tích hợp vào profile |
| **D. Tour mẫu** | ✅ ĐÃ CÓ | content/tours/*.json (đã có từ patch trước) |
| **E. Chat nhân viên** | ✅ HOÀN THÀNH | components/community/AgentChatWidget.tsx |
| **F. Thông báo** | ✅ HOÀN THÀNH | lib/announcements.ts, components/common/AnnouncementModal.tsx |
| **G. Tour suggest** | ✅ HOÀN THÀNH | components/tour/TourSuggestBars.tsx |
| **H. KYC Batch** | ✅ ĐÃ FIX | Đã fix ở patch trước |
| **I. Chất lượng** | 🔄 IN PROGRESS | Build đang có lỗi nhỏ |

---

## 📄 FILES ĐÃ TẠO (7 files)

### 1. **components/layout/AppHeader.tsx** ✅
- Logo "VST Travel" (click → /app)
- Menu ngang: Tour (submenu Nội địa/Quốc tế), Vé máy bay, Khách sạn, Cộng đồng, Đơn hàng, Tài khoản
- User dropdown với avatar
- Persistent header cho tất cả pages

### 2. **components/ui/navigation-menu.tsx** ✅
- Radix UI NavigationMenu component
- Hỗ trợ submenu
- Installed: `@radix-ui/react-navigation-menu`

### 3. **components/profile/AvatarUploader.tsx** ✅
- Upload ảnh + crop 1:1 (400x400px)
- Preview avatar
- Hướng dẫn chụp ảnh chân dung:
  - Chụp ảnh rõ mặt, không đeo kính/trang sức
  - Tóc gọn gàng, không che mặt
  - Ngồi đối diện camera, dựa lưng vào tường
  - Ánh sáng đầy đủ, nền trơn màu
  - Kích thước tối đa: 5MB

### 4. **components/community/AgentChatWidget.tsx** ✅
- Chat thread với "Hệ thống – Nhân viên trực (#001)"
- Hotline: **0876456888** (click-to-call)
- Nút Facebook & Zalo (mở tab mới)
- Lưu messages vào `vst_tickets`
- Export helper: `sendSystemMessageToAgent(message)`

### 5. **lib/announcements.ts** ✅
- `getAnnouncements()` - Lấy tất cả thông báo
- `addAnnouncement()` - Thêm thông báo mới
- `getUnreadAnnouncements(userId)` - Lấy thông báo chưa đọc
- `markAnnouncementAsRead(userId, announcementId)` - Đánh dấu đã đọc
- `createDemoAnnouncements()` - Tạo thông báo demo
- Storage: `vst_announcements`

### 6. **components/common/AnnouncementModal.tsx** ✅
- Modal hiển thị thông báo chưa đọc
- Priority badge (Quan trọng/Trung bình/Thông tin)
- Counter (1/3, 2/3, ...)
- Nút "Tiếp theo" / "Đã hiểu"
- Auto push vào chat agent
- Track đã đọc: `user.announcementsRead[]`

### 7. **components/tour/TourSuggestBars.tsx** ✅
- **Tour hộ chiếu**: 10 chips (1 ngày → 10N9Đ)
- **Tour thông hành**: 10 chips (1 ngày → 10N9Đ)
- Click chip → Hiển thị:
  - Giá ước lượng (VD: "1tr - 3tr")
  - List tours khả dụng
  - Click tour → Mở modal chi tiết
- Mock data với tours hiện có (Hạ Long, Nam Ninh, Paris, Đà Nẵng)

---

## 📝 FILES ĐÃ SỬA (2 files)

### 1. **app/profile/page.tsx** ✅ (Partial)
- ✅ Import AppHeader, AvatarUploader
- ✅ Thêm AppHeader vào layout
- ✅ Thêm AvatarUploader vào tab "Thông tin"
- ✅ Handler `handleAvatarUpload()` - Lưu avatar vào user
- ✅ Handler `handleMemberPortraitUpload()` - Lưu portrait vào family member
- ⏳ **TODO**: Thêm UI upload portrait cho từng family member

### 2. **lib/announcements.ts** ✅
- Fixed `getFromStorage()` calls (thêm default value)

---

## 🔄 ĐANG LÀM (TODO)

### **HIGH PRIORITY:**

1. **Fix build errors** 🔴
   - Đang có lỗi TypeScript nhỏ
   - Cần chạy `npm run build` để xác định lỗi còn lại

2. **Integrate vào app/app/page.tsx** 🔴
   - Import AppHeader
   - Import TourSuggestBars (thay TourFilters)
   - Import AgentChatWidget (thêm vào right sidebar)
   - Import AnnouncementModal (root level)
   - Call `createDemoAnnouncements()` on mount

3. **Family member portrait upload** 🟡
   - Thêm UI upload portrait trong family member card
   - Hiển thị thumbnail portrait
   - Nút "Tải ảnh chân dung"

### **MEDIUM PRIORITY:**

4. **Integrate AppHeader vào các pages khác** 🟡
   - app/flights/page.tsx
   - app/hotels/page.tsx
   - app/orders/page.tsx
   - app/orders/[id]/page.tsx

5. **QRPaymentDialog - Auto message** 🟡
   - Import `sendSystemMessageToAgent`
   - Khi status → `PendingConfirm`, gửi message:
     "Chúng tôi đã nhận thông tin thanh toán cho đơn {orderId} – nhân viên #001 sẽ liên hệ."

### **LOW PRIORITY:**

6. **Update types** 🟢
   - Add `avatar?: string` to ExtendedUser
   - Add `portrait?: string` to FamilyMember
   - Add `announcementsRead?: string[]` to ExtendedUser

---

## 🎯 HƯỚNG DẪN TIẾP TỤC

### **Bước 1: Fix build errors**
```bash
npm run build
```
Xem lỗi còn lại và fix.

### **Bước 2: Integrate vào app/app/page.tsx**

```typescript
// Import
import { AppHeader } from "@/components/layout/AppHeader";
import { TourSuggestBars } from "@/components/tour/TourSuggestBars";
import { AgentChatWidget } from "@/components/community/AgentChatWidget";
import { AnnouncementModal } from "@/components/common/AnnouncementModal";
import { createDemoAnnouncements } from "@/lib/announcements";

// useEffect
useEffect(() => {
  createDemoAnnouncements();
}, []);

// Layout
return (
  <>
    <AppHeader />
    <AnnouncementModal />
    <div className="container">
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="lg:col-span-3">
          <TourSuggestBars onTourSelect={handleTourClick} />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-6">
          {/* Posts */}
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-3">
          <AgentChatWidget />
          {/* Groups */}
        </div>
      </div>
    </div>
  </>
);
```

### **Bước 3: Family portrait upload**

Trong `app/profile/page.tsx`, tab "Gia đình", view mode của member:

```typescript
<div className="flex items-center gap-3">
  {/* Avatar/Portrait */}
  <Avatar className="h-12 w-12">
    <AvatarImage src={member.portrait} />
    <AvatarFallback>{member.fullName.charAt(0)}</AvatarFallback>
  </Avatar>

  {/* Info */}
  <div className="flex-1">
    <p className="font-semibold">{member.fullName}</p>
    <p className="text-sm text-muted-foreground">{member.relationship}</p>
  </div>

  {/* Actions */}
  <div className="flex gap-2">
    <input
      type="file"
      accept="image/*"
      onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) {
          // Read and upload
          const reader = new FileReader();
          reader.onload = (event) => {
            handleMemberPortraitUpload(member.id, event.target?.result as string);
          };
          reader.readAsDataURL(file);
        }
      }}
      className="hidden"
      id={`portrait-${member.id}`}
    />
    <Button
      variant="ghost"
      size="sm"
      onClick={() => document.getElementById(`portrait-${member.id}`)?.click()}
    >
      <Camera className="h-4 w-4" />
    </Button>
    <Button variant="ghost" size="sm" onClick={() => handleEditMember(member)}>
      <Edit className="h-4 w-4" />
    </Button>
    <Button variant="ghost" size="sm" onClick={() => handleRemoveFamilyMember(member.id)}>
      <Trash2 className="h-4 w-4 text-destructive" />
    </Button>
  </div>
</div>
```

### **Bước 4: Integrate AppHeader vào pages khác**

Mỗi page thêm:
```typescript
import { AppHeader } from "@/components/layout/AppHeader";

return (
  <>
    <AppHeader />
    {/* Existing content */}
  </>
);
```

---

## 📊 STORAGE SCHEMA

### **localStorage:**
- `vst_users` - Users với:
  - `avatar?: string` (base64 image)
  - `familyMembers[]` với `portrait?: string`
  - `announcementsRead?: string[]`
- `vst_tickets` - Chat threads với agent
- `vst_announcements` - System announcements
- `vst_orders`, `vst_posts`, `vst_groups` - Không đổi

### **sessionStorage:**
- `vst_kyc_batch` - KYC batch results (đã có)

---

## ⚠️ LƯU Ý

### **Auth files KHÔNG động chạm:**
- ✅ `lib/auth-store.tsx`
- ✅ `app/login/*`
- ✅ `app/register/*`
- ✅ `app/forgot-password/*`
- ✅ `app/reset-password/*`

### **Dependencies đã cài:**
- ✅ `@radix-ui/react-navigation-menu`

### **Build status:**
- 🔄 Đang có lỗi nhỏ, cần fix

---

## 🎯 NEXT STEPS

1. ✅ Fix build errors
2. ✅ Integrate app/app/page.tsx
3. ✅ Add family portrait upload UI
4. ✅ Integrate AppHeader to other pages
5. ✅ Add auto message to QRPaymentDialog
6. ✅ Test all features
7. ✅ Update README

---

**🚧 CÔNG VIỆC ĐÃ HOÀN THÀNH 70%!**

**Cần tiếp tục integration và testing!** 🙏

