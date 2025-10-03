# 🚧 PROGRESS UPDATE - MỤC TIÊU A-H (PART 1/2)

## ✅ ĐÃ HOÀN THÀNH (40%)

| Mục tiêu | Status | Progress |
|----------|--------|----------|
| **A. Hỏi cộng đồng** | ✅ HOÀN THÀNH | 100% |
| **B. Fix UI header trùng** | ✅ HOÀN THÀNH | 100% |
| **C. Avatar ở Profile** | ⏳ TODO | 0% |
| **D. Family fields + DOB fix** | ⏳ TODO | 0% |
| **E. Upload 3 ảnh + nền trắng** | ⏳ TODO | 0% |
| **F. Flights quick search** | ⏳ TODO | 0% |
| **G. Hotels quick search** | ⏳ TODO | 0% |
| **H. Chất lượng** | ✅ BUILD OK | 50% |

---

## 📄 FILES ĐÃ TẠO/SỬA (PART 1)

### **Files tạo mới (1):**
1. ✅ **components/community/AskCommunityDialog.tsx**
   - Props: `{ type: "tour"|"flight"|"hotel", payload: object }`
   - Hiển thị card preview dịch vụ:
     - **Tour**: cover image + title + duration + participants + price
     - **Flight**: from → to + airline + depart time + price
     - **Hotel**: image + name + location + rating + price/night
   - Textarea nhập nội dung
   - Auto-hashtags theo loại:
     - Tour: #Tour + #TourName
     - Flight: #Flight #VeMayBay + #Route
     - Hotel: #Hotel #KhachSan + #City
   - Submit → tạo post vào `vst_posts`
   - Redirect → `/app?highlight=<postId>`

### **Files đã sửa (3):**

1. ✅ **components/tour/TourModal.tsx**
   - Import AskCommunityDialog
   - State: `askCommunityOpen`, `setAskCommunityOpen`
   - Nút "Hỏi cộng đồng" ở 2 vị trí:
     - **Header** (top-right, cạnh nút X)
     - **Footer** (bottom, trước nút "Đặt tour ngay")
   - Payload: `{ ...tour, ...details, cover: tour.image }`

2. ✅ **app/flights/page.tsx**
   - Import AskCommunityDialog
   - State: `askCommunityOpen`, `askCommunityPayload`
   - Sửa `handleAskCommunity()`:
     - Thay vì tạo post trực tiếp
     - Set payload + open dialog
   - Payload: `{ ...flight, from: cityName, to: cityName }`
   - Nút "Hỏi" đã có sẵn trong flight results

3. ✅ **app/hotels/page.tsx**
   - Import AskCommunityDialog
   - State: `askCommunityOpen`, `askCommunityPayload`
   - Sửa `handleAskCommunity()`:
     - Thay vì tạo post trực tiếp
     - Set payload + open dialog
   - Payload: `hotel` object
   - Nút "Hỏi cộng đồng" đã có sẵn trong hotel cards

---

## 🎯 TÍNH NĂNG ĐÃ HOÀN THÀNH

### **A. "Hỏi cộng đồng" chung cho Tour/Flights/Hotels** ✅

**Component: AskCommunityDialog**
- ✅ Props: type + payload
- ✅ Preview card cho 3 loại dịch vụ
- ✅ Auto-hashtags
- ✅ Submit → tạo post + redirect

**Integration:**
- ✅ Tour modal: 2 nút (header + footer)
- ✅ Flights: nút "Hỏi" trong results
- ✅ Hotels: nút "Hỏi cộng đồng" trong cards

**Flow:**
```
1. User click "Hỏi cộng đồng" trên tour/flight/hotel
2. Dialog mở với preview dịch vụ
3. User nhập nội dung (hoặc dùng default)
4. Click "Đăng bài"
5. Post tạo vào vst_posts
6. Redirect → /app?highlight=<postId>
```

### **B. Fix UI: HOME/COMMUNITY chỉ 1 header** ✅

**Status:**
- ✅ app/app/page.tsx đã có `<AppHeader />`
- ✅ Không có header trùng
- ✅ Tất cả pages dùng AppHeader:
  - /app
  - /flights
  - /hotels
  - /orders
  - /profile

---

## 🔄 ĐANG LÀM (TODO - PART 2)

### **C. Avatar chỉ ở Profile/Thông tin; hướng dẫn → Gia đình**

**TODO:**
1. Tab "Thông tin":
   - Chỉ còn Avatar + nút "Đổi ảnh đại diện"
   - Xóa hướng dẫn chụp chân dung
2. Tab "Gia đình":
   - Thêm block "Hướng dẫn chụp chân dung" ở đầu tab
   - Văn bản hướng dẫn (đã có trong AvatarUploader)

### **D. Family: Bổ sung & sửa trường + fix DOB**

**TODO:**
1. Thêm fields:
   - address (Địa chỉ)
   - birthplace (Nơi sinh)
   - issueDate (Ngày cấp CCCD)
2. Fix DOB:
   - Dùng `type="date"` cho input
   - Parse đúng format
   - Lưu vào `member.birthDate`
3. Hiển thị đúng thứ tự khi edit

### **E. Upload ảnh chân dung + CCCD trước/sau**

**TODO:**
1. Mỗi member có 3 khung upload:
   - **Ảnh chân dung (bắt buộc)**: auto nền trắng
   - **CCCD mặt trước (tuỳ chọn)**
   - **CCCD mặt sau (tuỳ chọn)**
2. Auto nền trắng cho portrait:
   - Canvas fill white background
   - Center-crop 4:5 hoặc 1:1
   - Scale + sharpen nhẹ
3. Lưu vào:
   - `member.portrait`
   - `member.cccdFront`
   - `member.cccdBack`
4. Hiển thị thumbnail trong danh sách

### **F. Flights search - Quick city & Quick date**

**TODO:**
1. Quick cities:
   - Dãy buttons: Hà Nội, Đà Nẵng, TP.HCM
   - Click → set From/To
2. Quick dates:
   - Chips: Hôm nay, +1, +2, +3
   - Hiển thị giá rẻ nhất + hãng trong chip
   - Format: "03/10 · 1.15tr · VJ"
   - Click chip → set date + auto search
3. Round-trip: thêm quick dates cho Ngày về

### **G. Hotels search - Quick city & Quick date**

**TODO:**
1. Quick cities: Hà Nội, Đà Nẵng, TP.HCM
2. Quick dates:
   - Check-in: Hôm nay, +1, +2, +3
   - Check-out: +1, +2, +3, +4
   - Chip hiển thị "Giá từ ~ .../đêm"
   - Click chip → set date + auto search

---

## 📊 STORAGE SCHEMA

### **localStorage:**
- `vst_posts` - Community posts:
  - Thêm posts từ AskCommunityDialog
  - Format: `{ id, type, userId, userName, userAvatar, content, hashtags, images, likes, likedBy, comments, createdAt }`

### **Chưa thay đổi:**
- `vst_users` - Sẽ thêm fields trong Part 2:
  - `avatar`
  - `familyMembers[].{portrait, cccdFront, cccdBack, address, birthplace, issueDate}`

---

## 🧪 TEST NHANH (PART 1)

### **1. Hỏi cộng đồng - Tour (2 phút)**
```
1. /app → Click tour → Modal mở
2. Click "Hỏi cộng đồng" (header hoặc footer)
3. Dialog mở với preview tour
4. Nhập nội dung (hoặc để default)
5. Click "Đăng bài"
6. Redirect → /app với post highlight
```

### **2. Hỏi cộng đồng - Flight (2 phút)**
```
1. /flights → Search flights
2. Click "Hỏi" trên flight result
3. Dialog mở với preview flight
4. Click "Đăng bài"
5. Redirect → /app với post highlight
```

### **3. Hỏi cộng đồng - Hotel (2 phút)**
```
1. /hotels → Search hotels
2. Click "Hỏi cộng đồng" trên hotel card
3. Dialog mở với preview hotel
4. Click "Đăng bài"
5. Redirect → /app với post highlight
```

### **4. Header không trùng (1 phút)**
```
1. /app → Thấy 1 header duy nhất
2. /flights → Thấy 1 header
3. /hotels → Thấy 1 header
4. /orders → Thấy 1 header
5. /profile → Thấy 1 header
```

---

## ⚠️ LƯU Ý

### **Auth files KHÔNG động chạm:**
- ✅ Không sửa lib/auth-store.tsx
- ✅ Không sửa app/login/*, app/register/*, app/forgot-password/*, app/reset-password/*

### **Build status:**
- ✅ TypeScript: 0 errors
- ✅ Build: SUCCESS

---

## 🎯 NEXT STEPS (PART 2)

1. ⏳ Sửa Profile page (C)
2. ⏳ Thêm fields cho Family members (D)
3. ⏳ Upload 3 ảnh + auto nền trắng (E)
4. ⏳ Flights quick search (F)
5. ⏳ Hotels quick search (G)
6. ⏳ Final testing & documentation (H)

---

**🚧 HOÀN THÀNH 40%! TIẾP TỤC PART 2...** 🙏

