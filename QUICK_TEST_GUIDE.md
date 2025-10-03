# 🧪 HƯỚNG DẪN TEST NHANH

## 🚀 Chạy project

```bash
npm run dev
```

Mở browser: `http://localhost:3000`

---

## ✅ Test Phase 1-3 (Đã hoàn thành)

### **Test 1: Tour Modal với Tabs & Gallery (5 phút)**

1. **Vào trang chủ:**
   - URL: `http://localhost:3000/app`
   - Đăng nhập nếu chưa

2. **Click vào tour bất kỳ:**
   - Ví dụ: "Nam Ninh 3N2Đ"
   - Modal mở ra

3. **Kiểm tra Hero:**
   - ✅ Hero image hiển thị
   - ✅ Title, location, duration
   - ✅ Rating stars
   - ✅ Participants count

4. **Kiểm tra Description:**
   - ✅ Mô tả tour
   - ✅ Highlights (bullet points)

5. **Kiểm tra Tabs:**
   - ✅ 3 tabs: "Hình ảnh Tour" | "Chính sách Tour" | "Đánh giá"
   
   **Tab "Hình ảnh Tour":**
   - ✅ Carousel với ảnh lớn
   - ✅ Prev/Next arrows
   - ✅ Thumbnail strip (6 columns)
   - ✅ Click ảnh → Lightbox mở
   - ✅ Lightbox: Full-screen, navigation arrows, close button
   - ✅ Image counter (1/12, 2/12, ...)
   
   **Tab "Chính sách Tour":**
   - ✅ "Bao gồm" list với green checkmarks
   - ✅ "Không bao gồm" list với red X marks
   - ✅ "Chính sách hủy/hoãn tour"
   
   **Tab "Đánh giá":**
   - ✅ Rating summary (average + distribution bars)
   - ✅ Write review form (star selector + textarea)
   - ✅ Reviews list với mock data
   - ✅ "Helpful" button

6. **Kiểm tra Itinerary:**
   - ✅ Lịch trình chi tiết theo ngày
   - ✅ Icons cho mỗi ngày

7. **Kiểm tra Sticky Bottom Panel:**
   - ✅ Scroll xuống → panel vẫn ở bottom
   - ✅ Date selector dropdown
   - ✅ Price display "Giá từ X / người"
   - ✅ Button "Đặt tour ngay"

---

### **Test 2: Booking với Members (10 phút)**

1. **Mở BookingDialog:**
   - Click "Đặt tour ngay" từ Tour Modal
   - BookingDialog mở

2. **Kiểm tra Quick Add:**
   - ✅ Checkbox "Thêm tôi vào danh sách (Tên user)"
   - ✅ Check → user được thêm vào members[]
   - ✅ Uncheck → user bị remove
   
   **Nếu có familyMembers:**
   - ✅ List "Thành viên gia đình" hiển thị
   - ✅ Checkboxes cho từng member
   - ✅ Check → thêm vào members[]

3. **Kiểm tra Add Member Buttons:**
   - ✅ 3 buttons: "Thêm thành viên" | "Nhập CSV" | "Quét QR CCCD"

4. **Test "Thêm thành viên":**
   - Click button → MemberForm dialog mở
   - ✅ Fields: Họ tên, Ngày sinh, Quan hệ, CCCD
   - ✅ Nhập ngày sinh → auto-detect type (< 12 = child)
   - ✅ Relationship dropdown: Bản thân, Vợ/Chồng, Con, Cha/Mẹ, ...
   - ✅ Click "Thêm" → member xuất hiện trong list
   - ✅ Click "Hủy" → dialog đóng

5. **Test "Nhập CSV":**
   - Click button → CSVImport dialog mở
   - ✅ Hướng dẫn format hiển thị
   - ✅ Example data
   - ✅ Textarea để paste CSV
   - ✅ Paste CSV → click "Nhập" → members được thêm
   
   **Example CSV:**
   ```
   Nguyễn Văn A, 1990-05-15, adult, 001234567890
   Trần Thị B, 2015-08-20, child, 001234567891
   ```

6. **Test "Quét QR CCCD":**
   - Click button → QRScanner dialog mở
   - ✅ Request camera permission
   - ✅ Video preview hiển thị
   - ✅ Overlay frame
   - ✅ (Mock) Capture & parse QR
   - ✅ Member được thêm

7. **Kiểm tra Members List:**
   - ✅ Hiển thị tất cả members
   - ✅ Icon: User (adult) hoặc Baby (child)
   - ✅ Info: Name, Relationship, DOB, Age, CCCD
   - ✅ Buttons: Edit, Remove
   - ✅ Summary: "X người lớn, Y trẻ em, Tổng: Z người"

8. **Test Edit Member:**
   - Click Edit icon → MemberForm mở với data
   - ✅ Fields pre-filled
   - ✅ Sửa thông tin → "Cập nhật" → member updated

9. **Test Remove Member:**
   - Click Remove icon → member bị xóa khỏi list

10. **Kiểm tra Contact Info:**
    - ✅ Fields: Họ tên, Số điện thoại, Email
    - ✅ Auto-fill từ user profile
    - ✅ Có thể edit

11. **Kiểm tra Departure Date:**
    - ✅ Dropdown với các ngày khởi hành
    - ✅ Format đẹp: "Thứ Hai, 15 tháng 1, 2025"

12. **Kiểm tra Price Breakdown:**
    - ✅ "X người lớn × giá = subtotal"
    - ✅ "Y trẻ em × giá (70%) = subtotal"
    - ✅ "Giảm giá trẻ em: -discount" (màu xanh)
    - ✅ "Tổng cộng: total" (bold, primary color)
    - ✅ Giá tự động update khi thêm/xóa members

13. **Test Submit:**
    - ✅ Button disabled nếu members.length === 0
    - ✅ Click "Xác nhận đặt tour" khi chưa đủ info → alert
    - ✅ Điền đầy đủ → click → Order được tạo
    - ✅ Redirect to `/orders/{orderId}`
    - ✅ Order detail page hiển thị members[]

---

### **Test 3: Empty States (2 phút)**

1. **Members List rỗng:**
   - Mở BookingDialog
   - Không thêm member nào
   - ✅ Hiển thị: "Chưa có thành viên nào"
   - ✅ Icon User mờ
   - ✅ Text: "Vui lòng thêm thành viên đi tour"

2. **Button disabled:**
   - ✅ "Xác nhận đặt tour" disabled khi members.length === 0

---

### **Test 4: Validation (3 phút)**

1. **MemberForm validation:**
   - Mở MemberForm
   - Để trống "Họ tên" → click "Thêm"
   - ✅ Error message hiển thị

2. **BookingDialog validation:**
   - Thêm members
   - Để trống Contact Info → click "Xác nhận"
   - ✅ Alert: "Vui lòng điền đầy đủ thông tin liên hệ"
   
   - Để trống Departure Date → click "Xác nhận"
   - ✅ Alert: "Vui lòng chọn ngày khởi hành"

---

### **Test 5: Price Calculation (2 phút)**

1. **Thêm 2 adults:**
   - ✅ Price: 2 × basePrice

2. **Thêm 1 child:**
   - ✅ Price: 2 × basePrice + 1 × (basePrice × 0.7)
   - ✅ Discount: basePrice × 0.3

3. **Remove 1 adult:**
   - ✅ Price tự động update

---

## 📊 Checklist tổng hợp

### **Tour Modal:**
- [ ] Hero image & info
- [ ] Description & Highlights
- [ ] Tab "Hình ảnh Tour" với carousel & lightbox
- [ ] Tab "Chính sách Tour" với includes/excludes
- [ ] Tab "Đánh giá" với reviews
- [ ] Itinerary
- [ ] Sticky bottom panel

### **Booking Dialog:**
- [ ] Quick Add (self + family)
- [ ] Add Member buttons (Form, CSV, QR)
- [ ] Members List (display, edit, remove)
- [ ] Contact Info (auto-fill)
- [ ] Departure Date selector
- [ ] Price Breakdown (auto-update)
- [ ] Submit validation
- [ ] Order creation

### **Components:**
- [ ] MemberForm (add/edit)
- [ ] CSVImport (parse & import)
- [ ] QRScanner (camera & parse)
- [ ] MemberList (display & actions)
- [ ] Checkbox (UI component)
- [ ] Separator (UI component)

---

## 🐛 Nếu gặp lỗi

### **Lỗi import:**
```
Cannot find module '@/components/ui/checkbox'
```
**Fix:** Đã tạo file `components/ui/checkbox.tsx`

### **Lỗi camera:**
```
getUserMedia is not supported
```
**Fix:** Chạy trên HTTPS hoặc localhost

### **Lỗi localStorage:**
```
localStorage is not defined
```
**Fix:** Đã có 'use client' directive

---

## ✅ Kết quả mong đợi

Sau khi test xong:

1. ✅ Tour Modal hiển thị đẹp với tabs & gallery
2. ✅ Booking Dialog cho phép thêm members theo nhiều cách
3. ✅ Price tự động tính theo số lượng adults/children
4. ✅ Order được tạo với members[]
5. ✅ 0 TypeScript errors
6. ✅ 0 console errors
7. ✅ UX mượt mà

---

## 📞 Báo lỗi

Nếu gặp vấn đề, vui lòng cung cấp:

1. **Bước tái hiện lỗi**
2. **Screenshot/video**
3. **Console errors** (F12 → Console)
4. **Browser & version**

---

**🎉 Chúc test vui vẻ! 🎉**

