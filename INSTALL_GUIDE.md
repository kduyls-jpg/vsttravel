# 🚀 Hướng dẫn cài đặt nhanh

## ⚠️ Lỗi PowerShell Execution Policy

Nếu gặp lỗi:
```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

### Giải pháp:

**Cách 1: Tạm thời cho session hiện tại (Khuyến nghị)**
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

**Cách 2: Vĩnh viễn cho user hiện tại**
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

**Cách 3: Dùng Command Prompt thay vì PowerShell**
- Mở Command Prompt (cmd.exe)
- Chạy lệnh npm bình thường

---

## 📦 Cài đặt dependencies

```bash
npm install
```

Dependencies mới được thêm:
- `qrcode` - Tạo QR code cho thanh toán
- `@types/qrcode` - TypeScript types

---

## 🏃 Chạy project

### Development:
```bash
npm run dev
```

Mở browser: **http://localhost:3000**

### Production:
```bash
npm run build
npm start
```

---

## ✅ Kiểm tra lỗi

### TypeScript:
```bash
npm run typecheck
```

### ESLint:
```bash
npm run lint
```

---

## 🧪 Test nhanh

### 1. Đăng nhập
```
URL: http://localhost:3000/login
Username: demo
Password: demo123
Hoặc PIN: 1234
```

### 2. Test Flights
```
URL: http://localhost:3000/flights
- Chọn khứ hồi
- Tìm chuyến bay
- Đặt vé
```

### 3. Test Hotels
```
URL: http://localhost:3000/hotels
- Tìm khách sạn
- Đặt phòng
```

### 4. Test Orders
```
URL: http://localhost:3000/orders
- Xem đơn hàng
- Thanh toán QR
- "Tôi đã chuyển khoản"
```

### 5. Test Profile
```
URL: http://localhost:3000/profile
- Tab Gia đình: Thêm thành viên
- Tab KYC: Xác thực tài khoản
```

### 6. Test Admin
```
URL: http://localhost:3000/admin-tools
- Tính điểm tương tác
- Tặng voucher top users
```

---

## 📄 Tài liệu

- **`FINAL_DELIVERY.md`** - Tài liệu bàn giao đầy đủ
- **`FILES_MAP.md`** - Danh sách files thay đổi
- **`PROGRESS_PHASE1.md`** - Tài liệu Phase 1

---

## ⚠️ Lưu ý

- **Auth không bị ảnh hưởng** - Đăng nhập/đăng ký vẫn hoạt động bình thường
- **0 errors TypeScript/ESLint** - Code đã được kiểm tra kỹ
- **localStorage** - Tất cả data lưu trong localStorage, không cần database

---

## 🆘 Troubleshooting

### Lỗi: Module not found
```bash
npm install
```

### Lỗi: Port 3000 đã được sử dụng
```bash
# Đổi port trong package.json:
"dev": "next dev -p 3001"
```

### Lỗi: TypeScript
```bash
npm run typecheck
```

### Lỗi: ESLint
```bash
npm run lint
```

---

**✅ Hoàn thành cài đặt!**

