# VST Travel - Tour Management App

Ứng dụng quản lý tour du lịch với mock authentication, layout 3 cột và tính năng cộng đồng.

## 🎯 Tính năng

### ✅ Authentication (Mock - LocalStorage)
- **Đăng nhập 2 cách**:
  - Tài khoản + mật khẩu
  - PIN 4 số
- **Đăng ký** với username, email, password, PIN
- **Quên mật khẩu** với mock email
- **Reset password** + PIN

### ✅ Main App (Layout 3 cột)
- **Cột trái (3/12)**: Tour hot, tìm kiếm, bộ lọc
- **Cột giữa (6/12)**: Feed cộng đồng với composer
- **Cột phải (3/12)**: Chat ghim, nhóm cộng đồng

### ✅ Community Features
- Đăng bài với text
- Like/Unlike bài viết
- Hiển thị số lượng likes và comments
- Real-time updates (client-side)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.7
- **Styling**: Tailwind CSS 3.4
- **UI**: shadcn/ui + Radix UI
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Auth**: Mock (LocalStorage)

## 📁 Cấu trúc

```
ProjectSpecial/
├── app/
│   ├── app/                    # Main app (protected)
│   │   ├── layout.tsx          # Auth guard + header/footer
│   │   └── page.tsx            # 3-column layout
│   ├── login/page.tsx          # Login (2 tabs)
│   ├── register/page.tsx       # Register
│   ├── forgot-password/page.tsx
│   ├── reset-password/page.tsx
│   ├── page.tsx                # Landing page
│   ├── layout.tsx              # Root layout
│   └── globals.css
│
├── components/ui/              # shadcn/ui components
│   ├── button.tsx
│   ├── input.tsx
│   ├── card.tsx
│   ├── tabs.tsx
│   └── ...
│
├── lib/
│   ├── auth-store.ts           # Mock auth with Context + LocalStorage
│   ├── types.ts                # Types + Zod schemas
│   └── utils.ts                # Utilities
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🚀 Cài đặt và chạy

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Chạy development server
```bash
npm run dev
```

### 3. Mở trình duyệt
```
http://localhost:3000
```

## 👤 Tài khoản demo

### Đăng nhập bằng tài khoản:
- **Username**: `demo`
- **Password**: `demo123`

### Đăng nhập bằng PIN:
- **PIN**: `1234`

### Tài khoản admin:
- **Username**: `admin`
- **Password**: `demo123`
- **PIN**: `9999`

## 🎨 Theme

**Ocean Blue & Turquoise Green**
- Primary: `hsl(189 94% 43%)` - Ocean Blue
- Secondary: `hsl(174 72% 56%)` - Turquoise Green

## 📱 Responsive

- **Mobile**: 1 cột (stack vertically)
- **Tablet**: 2 cột
- **Desktop**: 3 cột (3-6-3 grid)

## 🔐 Mock Authentication

### Cách hoạt động:
1. **LocalStorage**: Lưu users và current user
2. **Context API**: Quản lý auth state
3. **Route Guard**: Redirect nếu chưa login
4. **Demo users**: 2 users mặc định (demo, admin)

### Functions:
- `login(username, password)`: Đăng nhập tài khoản
- `loginWithPin(pin)`: Đăng nhập PIN
- `register(...)`: Đăng ký user mới
- `logout()`: Đăng xuất
- `sendPasswordResetEmail(email)`: Mock gửi email
- `resetPassword(token, password, pin)`: Reset password

## 📝 Features Details

### Landing Page (`/`)
- Hero section với CTA
- Features section
- Footer

### Login Page (`/login`)
- 2 tabs: Tài khoản / PIN
- Form validation với Zod
- Error handling
- Link đến register và forgot password

### Register Page (`/register`)
- Form đầy đủ: username, email, password, PIN
- Validation: password match, PIN match
- Auto redirect sau khi đăng ký

### Forgot Password (`/forgot-password`)
- Nhập email
- Mock gửi email với token
- Hiển thị link reset (demo)

### Reset Password (`/reset-password?token=xxx`)
- Form reset password + PIN
- Validation
- Redirect về login sau khi thành công

### Main App (`/app`)
- **Protected route**: Yêu cầu login
- **Header**: Logo, menu, user info, logout
- **3-column layout**:
  - Left: Tour hot (mock data), search, filters
  - Center: Post composer + feed
  - Right: Pinned chats, groups
- **Footer**: Copyright

### Community Feed
- **Post composer**: Textarea để tạo bài viết
- **Posts**: Hiển thị bài viết với avatar, content, hashtags
- **Like**: Click để like/unlike
- **Comments**: Hiển thị số lượng (chưa implement form)

## 🔧 Customization

### Thêm tour mới:
Edit `app/app/page.tsx` → `hotTours` array

### Thêm user demo:
Edit `lib/auth-store.ts` → `getUsers()` function

### Thay đổi theme:
Edit `app/globals.css` → CSS variables

## 🐛 Troubleshooting

### Lỗi: PowerShell execution policy
```bash
cmd /c npm install
cmd /c npm run dev
```

### Lỗi: Cannot find module
```bash
npm install
```

### Lỗi: Port 3000 đã được sử dụng
```bash
npm run dev -- -p 3001
```

## 📚 Next Steps

- [ ] Kết nối database thật
- [ ] Upload ảnh thật
- [ ] Real-time chat
- [ ] Tour detail page
- [ ] Booking flow
- [ ] Payment integration
- [ ] Admin dashboard

## 📄 License

MIT License - VST Travel © 2025

---

**Developed with ❤️ using Next.js 14 + TypeScript + Tailwind CSS**

**Chúc bạn code vui vẻ! 🚀**

