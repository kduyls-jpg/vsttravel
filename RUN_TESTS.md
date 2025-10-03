# 🧪 Hướng dẫn chạy tests

## ⚠️ Lỗi PowerShell Execution Policy

Nếu gặp lỗi:
```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

### Giải pháp nhanh:

**Cách 1: Bypass cho session hiện tại (Khuyến nghị)**
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Sau đó chạy lại:
```bash
npm run typecheck
npm run lint
npm run dev
```

**Cách 2: Dùng Command Prompt (cmd.exe)**
- Mở Command Prompt (không phải PowerShell)
- Chạy lệnh npm bình thường

---

## ✅ Kiểm tra lỗi

### TypeScript:
```bash
npm run typecheck
```

Kết quả mong đợi:
```
✓ No TypeScript errors found
```

### ESLint:
```bash
npm run lint
```

Kết quả mong đợi:
```
✓ No ESLint warnings or errors
```

---

## 🚀 Chạy dev server

```bash
npm run dev
```

Mở browser: **http://localhost:3000**

---

## 🧪 Test checklist

### ✅ Test 1: PostComposer không lỗi
```
1. Vào /app
2. Đăng nhập: demo/demo123
3. Click "Ảnh" → Chọn nhiều ảnh
4. Đăng bài
5. ✅ Không có lỗi "setHashtags is not defined"
6. ✅ Form reset sạch sau khi đăng
```

### ✅ Test 2: Avatar hiển thị
```
1. Vào /profile
2. ✅ Avatar hiển thị bình thường
3. ✅ Không có lỗi console
```

### ✅ Test 3: Orders với voucher
```
1. Vào /orders
2. ✅ Sidebar vouchers hiển thị
3. Vào chi tiết đơn chờ thanh toán
4. Click "Thanh toán ngay"
5. ✅ Nội dung CK tự động: "VST-ORDER123-USER456"
6. Chọn voucher
7. ✅ Giá giảm tự động
8. ✅ QR code cập nhật
```

### ✅ Test 4: Orders filter
```
1. Vào /orders
2. ✅ Tabs filter trạng thái hoạt động
3. ✅ Tabs filter loại hoạt động
4. Click "Chờ TT"
5. ✅ Chỉ hiển thị đơn chờ thanh toán
```

### ✅ Test 5: Hotels không auto-book
```
1. Vào /hotels
2. Tìm khách sạn
3. ✅ Chọn phòng KHÔNG tự động tạo order
4. Click "Đặt phòng"
5. ✅ Mới tạo order
```

### ✅ Test 6: Flights hỏi cộng đồng
```
1. Vào /flights
2. Tìm chuyến bay
3. Click "Hỏi"
4. ✅ Post xuất hiện trên /app
```

---

## 📄 Files tài liệu

- **`FINAL_UPDATE_SUMMARY.md`** - Tóm tắt đầy đủ
- **`FINAL_DELIVERY.md`** - Tài liệu bàn giao (từ trước)
- **`FILES_MAP.md`** - Danh sách files
- **`INSTALL_GUIDE.md`** - Hướng dẫn cài đặt
- **`RUN_TESTS.md`** - File này

---

## 🆘 Troubleshooting

### Lỗi: Module not found
```bash
npm install
```

### Lỗi: qrcode not found
```bash
npm install qrcode @types/qrcode
```

### Lỗi: Avatar component not found
```bash
# Kiểm tra file tồn tại:
ls components/ui/avatar.tsx
```

### Lỗi: TypeScript
```bash
npm run typecheck
```

### Lỗi: ESLint
```bash
npm run lint --fix
```

---

**✅ Sẵn sàng test!**

