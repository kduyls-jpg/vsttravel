# 🧪 Hướng dẫn Test - VST Travel Community Features

## 🚀 Khởi động

```bash
npm run dev
```

Mở browser: **http://localhost:3000**

---

## 1️⃣ Test Upload Ảnh Không Giới Hạn

### Bước 1: Đăng nhập
```
1. Vào http://localhost:3000/login
2. Username: demo
3. Password: demo123
4. Hoặc dùng PIN: 1234
```

### Bước 2: Upload nhiều ảnh
```
1. Vào http://localhost:3000/app
2. Ở PostComposer (card đầu tiên)
3. Click nút "Ảnh"
4. Chọn 5-10 ảnh cùng lúc (Ctrl+Click hoặc Shift+Click)
5. ✅ Tất cả ảnh được upload
6. ✅ Preview dạng grid (1/2/3 columns)
7. ✅ Mỗi ảnh có nút X để xóa
```

### Bước 3: Compression tự động
```
1. Chọn ảnh >2MB
2. ✅ Ảnh tự động nén
3. ✅ Badge hiển thị "X ảnh"
4. ✅ Loading spinner khi đang upload
```

### Bước 4: Đăng bài
```
1. Nhập nội dung: "Chuyến đi tuyệt vời! #DuLịch #VietNam"
2. Click "Đăng bài"
3. ✅ Post hiển thị ngay lập tức
4. ✅ Ảnh hiển thị dạng grid
5. ✅ Hashtags hiển thị màu xanh
```

---

## 2️⃣ Test Upload Video ≤30s

### Bước 1: Upload video hợp lệ
```
1. Click nút "Video"
2. Chọn video ≤30s
3. ✅ Video được upload
4. ✅ Badge hiển thị duration (ví dụ: "15s")
5. ✅ Preview video với controls
```

### Bước 2: Upload video quá dài
```
1. Click nút "Video"
2. Chọn video >30s
3. ✅ Alert: "Video quá dài (45s). Vui lòng chọn video ≤30s."
4. ✅ Video không được upload
```

### Bước 3: Đăng bài video
```
1. Nhập nội dung: "Video du lịch Đà Lạt #DaLat"
2. Click "Đăng bài"
3. ✅ Post hiển thị với video player
4. ✅ Badge "Video" + duration
5. ✅ Video có controls (play/pause/volume)
```

---

## 3️⃣ Test Lightbox

### Bước 1: Mở Lightbox
```
1. Tìm post có nhiều ảnh
2. Click vào bất kỳ ảnh nào
3. ✅ Lightbox mở full-screen
4. ✅ Background đen mờ
5. ✅ Ảnh hiển thị ở giữa màn hình
```

### Bước 2: Navigation
```
1. Click mũi tên phải (→)
2. ✅ Chuyển sang ảnh tiếp theo
3. Click mũi tên trái (←)
4. ✅ Chuyển về ảnh trước
5. Press ArrowRight key
6. ✅ Chuyển sang ảnh tiếp theo
7. Press ArrowLeft key
8. ✅ Chuyển về ảnh trước
```

### Bước 3: Thumbnail navigation
```
1. Nhìn xuống dưới cùng
2. ✅ Thumbnail strip hiển thị tất cả ảnh
3. Click vào thumbnail bất kỳ
4. ✅ Jump to ảnh đó
5. ✅ Thumbnail hiện tại có border trắng
```

### Bước 4: Đóng Lightbox
```
1. Press Escape key
2. ✅ Lightbox đóng
3. Hoặc click nút X ở góc trên phải
4. ✅ Lightbox đóng
```

### Bước 5: Image counter
```
1. Mở Lightbox
2. Nhìn xuống dưới giữa màn hình
3. ✅ Hiển thị "1 / 5" (ví dụ)
4. Navigate qua các ảnh
5. ✅ Counter cập nhật "2 / 5", "3 / 5"...
```

---

## 4️⃣ Test Comment System

### Bước 1: Mở comment section
```
1. Tìm bất kỳ post nào
2. Click icon MessageCircle (số comment)
3. ✅ Comment section mở ra
4. ✅ Hiển thị danh sách comments (nếu có)
5. ✅ Input box ở dưới cùng
```

### Bước 2: Thêm comment
```
1. Nhập comment: "Đẹp quá! Mình cũng muốn đi"
2. Click nút Send (icon máy bay)
3. ✅ Comment hiển thị ngay lập tức
4. ✅ Avatar + tên user
5. ✅ Thời gian comment
6. ✅ Số comment tăng lên
```

### Bước 3: Persistence
```
1. Refresh trang (F5)
2. ✅ Comment vẫn còn
3. ✅ Số comment vẫn đúng
4. Mở DevTools → Application → Local Storage
5. ✅ Key "vst_posts" chứa comments
```

### Bước 4: Multiple comments
```
1. Thêm comment thứ 2: "Giá bao nhiêu vậy?"
2. Thêm comment thứ 3: "Có tour nào tương tự không?"
3. ✅ Tất cả comments hiển thị
4. ✅ Scroll nếu quá nhiều comments (max-height: 240px)
```

---

## 5️⃣ Test Like System

### Bước 1: Like post
```
1. Tìm bất kỳ post nào
2. Click icon Heart
3. ✅ Heart đổi màu đỏ
4. ✅ Heart fill (solid)
5. ✅ Số like tăng lên 1
```

### Bước 2: Unlike post
```
1. Click icon Heart lần nữa
2. ✅ Heart đổi về màu xám
3. ✅ Heart outline (không fill)
4. ✅ Số like giảm xuống
```

### Bước 3: Persistence
```
1. Like một post
2. Refresh trang (F5)
3. ✅ Like state được giữ
4. ✅ Heart vẫn màu đỏ
5. ✅ Số like vẫn đúng
```

---

## 6️⃣ Test User Profile Click

### Bước 1: Click avatar
```
1. Tìm bất kỳ post nào
2. Click vào avatar của user
3. ✅ UserProfileDialog mở
4. ✅ Hiển thị thông tin user
5. ✅ Avatar, username, email
```

### Bước 2: Click username
```
1. Click vào tên user (text)
2. ✅ UserProfileDialog mở
3. ✅ Cùng thông tin như click avatar
```

### Bước 3: Own profile
```
1. Click vào avatar của chính mình
2. ✅ Dialog mở
3. ✅ Nút "Xác thực tài khoản" hiển thị
4. ✅ Verified badge (nếu đã xác thực)
```

---

## 7️⃣ Test LocalStorage Sync

### Bước 1: Check posts
```
1. Mở DevTools (F12)
2. Application → Local Storage → http://localhost:3000
3. ✅ Key "vst_posts" tồn tại
4. Click vào "vst_posts"
5. ✅ JSON array chứa tất cả posts
6. ✅ Mỗi post có: id, type, content, images, comments, likes...
```

### Bước 2: Check groups
```
1. Trong Local Storage
2. ✅ Key "vst_groups" tồn tại
3. ✅ JSON array chứa 3 nhóm mặc định
4. ✅ Mỗi nhóm có: id, name, description, memberCount...
```

### Bước 3: Sync test
```
1. Đăng 1 post mới
2. Check "vst_posts" trong Local Storage
3. ✅ Post mới xuất hiện ngay
4. Like 1 post
5. ✅ likedBy array cập nhật
6. Comment vào post
7. ✅ comments array cập nhật
```

---

## 8️⃣ Test Auth (Không bị ảnh hưởng)

### Bước 1: Đăng xuất
```
1. Click avatar ở header
2. Click "Đăng xuất"
3. ✅ Redirect về /login
4. ✅ User bị clear
```

### Bước 2: Đăng nhập lại
```
1. Username: demo
2. Password: demo123
3. ✅ Đăng nhập thành công
4. ✅ Redirect về /app
5. ✅ Posts vẫn còn
6. ✅ Likes/comments vẫn còn
```

### Bước 3: Đăng nhập bằng PIN
```
1. Vào /login
2. Click tab "Đăng nhập bằng PIN"
3. Nhập PIN: 1234
4. ✅ Đăng nhập thành công
5. ✅ Tất cả tính năng hoạt động bình thường
```

### Bước 4: Đăng ký tài khoản mới
```
1. Vào /register
2. Điền form đầy đủ
3. ✅ Đăng ký thành công
4. ✅ Redirect về /app
5. ✅ Có thể đăng post, like, comment
```

---

## 9️⃣ Test Edge Cases

### Case 1: Upload ảnh + video cùng lúc
```
1. Upload 3 ảnh
2. Click nút "Video"
3. ✅ Nút "Video" bị disable
4. Xóa hết ảnh
5. ✅ Nút "Video" enable lại
```

### Case 2: Upload video + ảnh cùng lúc
```
1. Upload 1 video
2. Click nút "Ảnh"
3. ✅ Nút "Ảnh" bị disable
4. Xóa video
5. ✅ Nút "Ảnh" enable lại
```

### Case 3: Đăng bài không có nội dung
```
1. Không nhập gì
2. Không upload ảnh/video
3. ✅ Nút "Đăng bài" bị disable
4. Nhập nội dung hoặc upload media
5. ✅ Nút "Đăng bài" enable
```

### Case 4: Comment khi chưa đăng nhập
```
1. Đăng xuất
2. Vào /app (nếu được)
3. Click icon MessageCircle
4. ✅ Hiển thị "Đăng nhập để bình luận"
5. ✅ Input box bị ẩn
```

---

## 🎉 Kết quả mong đợi

### ✅ Tất cả tests pass:
- Upload ảnh không giới hạn
- Upload video ≤30s
- Lightbox với navigation
- Comment realtime
- Like/Unlike
- User profile click
- LocalStorage sync
- Auth không bị ảnh hưởng

### ✅ 0 errors:
- TypeScript: 0 errors
- ESLint: 0 errors
- Console: 0 errors

---

**🚀 Nếu tất cả tests pass → Phase 1 hoàn thành!**

