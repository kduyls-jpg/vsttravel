# IMPLEMENTATION PLAN - Remaining Tasks

## ✅ COMPLETED

1. ✅ **AppHeader component** - `components/layout/AppHeader.tsx`
   - Logo + menu ngang
   - Submenu Tour (Nội địa/Quốc tế)
   - User dropdown

2. ✅ **NavigationMenu UI** - `components/ui/navigation-menu.tsx`
   - Radix UI navigation menu
   - Installed @radix-ui/react-navigation-menu

3. ✅ **AvatarUploader** - `components/profile/AvatarUploader.tsx`
   - Upload + crop 1:1
   - Hướng dẫn chụp ảnh

4. ✅ **AgentChatWidget** - `components/community/AgentChatWidget.tsx`
   - Chat với nhân viên #001
   - Hotline 0876456888
   - Facebook + Zalo buttons
   - sendSystemMessageToAgent() helper

5. ✅ **Announcements system** - `lib/announcements.ts`
   - getAnnouncements()
   - addAnnouncement()
   - getUnreadAnnouncements()
   - markAnnouncementAsRead()

6. ✅ **AnnouncementModal** - `components/common/AnnouncementModal.tsx`
   - Modal hiển thị thông báo
   - Push vào chat
   - Track đã đọc

7. ✅ **TourSuggestBars** - `components/tour/TourSuggestBars.tsx`
   - Tour hộ chiếu (10 chips)
   - Tour thông hành (10 chips)
   - Hiển thị giá ước lượng
   - List tours khả dụng

## 🔄 TODO - Integration

### 1. Update app/profile/page.tsx
- [ ] Import AvatarUploader
- [ ] Add avatar upload section in "Thông tin" tab
- [ ] Add portrait upload for family members
- [ ] Update user.avatar in localStorage

### 2. Update app/app/page.tsx
- [ ] Import AppHeader
- [ ] Import TourSuggestBars
- [ ] Import AgentChatWidget
- [ ] Import AnnouncementModal
- [ ] Replace TourFilters with TourSuggestBars
- [ ] Add AgentChatWidget to right sidebar
- [ ] Add AnnouncementModal at root level

### 3. Update other pages to use AppHeader
- [ ] app/flights/page.tsx
- [ ] app/hotels/page.tsx
- [ ] app/orders/page.tsx
- [ ] app/orders/[id]/page.tsx

### 4. Update QRPaymentDialog
- [ ] Import sendSystemMessageToAgent
- [ ] When status → PendingConfirm, send system message

### 5. Update types
- [ ] Add avatar to ExtendedUser
- [ ] Add portrait to FamilyMember
- [ ] Add announcementsRead[] to ExtendedUser

### 6. Create demo announcements
- [ ] Call createDemoAnnouncements() on app init

### 7. Test all features
- [ ] Header navigation
- [ ] Avatar upload
- [ ] Family portrait upload
- [ ] Chat widget
- [ ] Announcements
- [ ] Tour suggest bars

## 📝 FILES TO MODIFY

1. `app/profile/page.tsx` - Add avatar + portrait upload
2. `app/app/page.tsx` - Integrate all new components
3. `app/flights/page.tsx` - Add AppHeader
4. `app/hotels/page.tsx` - Add AppHeader
5. `app/orders/page.tsx` - Add AppHeader
6. `app/orders/[id]/page.tsx` - Add AppHeader
7. `components/orders/QRPaymentDialog.tsx` - Add system message
8. `lib/types.ts` - Update types
9. `lib/user-extensions.ts` - Support avatar/portrait

## 🎯 PRIORITY ORDER

1. HIGH: Update app/app/page.tsx (main integration)
2. HIGH: Update app/profile/page.tsx (avatar/portrait)
3. MEDIUM: Update other pages (AppHeader)
4. MEDIUM: Update QRPaymentDialog (system message)
5. LOW: Types updates

