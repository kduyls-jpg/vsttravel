# 🚧 CẬP NHẬT TIẾN ĐỘ - Phase 2 & 3

## ✅ Đã hoàn thành

### **Phase 1: Core utilities (100%)**
- ✅ lib/booking-types.ts
- ✅ lib/price.ts
- ✅ components/booking/QRScanner.tsx
- ✅ components/booking/MemberForm.tsx
- ✅ components/booking/CSVImport.tsx
- ✅ lib/types.ts (OrderMember, Order.members, Order.vouchersUsed)

### **Phase 2: Tour Modal redesign (100%)**
- ✅ components/tour/TourGallery.tsx - Carousel + Lightbox với 12+ ảnh
- ✅ components/tour/TourPolicy.tsx - Includes/Excludes/Cancellation
- ✅ components/tour/TourReviews.tsx - Review list + rating form
- ✅ components/tour/TourModal.tsx - Refactored với:
  - Hero image
  - Description + Highlights
  - Tabs: Hình ảnh | Chính sách | Đánh giá
  - Itinerary chi tiết
  - Sticky bottom booking panel với date selector

### **Phase 3: Booking Dialog (80%)**
- ✅ components/booking/MemberList.tsx - Display members với edit/remove
- ✅ components/tour/BookingDialog.tsx - Đang refactor:
  - ✅ Imports mới (MemberForm, MemberList, CSVImport, QRScanner)
  - ✅ State management cho members[]
  - ✅ Handlers: add, edit, remove, import CSV, QR scan
  - ✅ handleAddSelf - thêm bản thân
  - ✅ handleAddFamilyMember - thêm từ familyMembers[]
  - ✅ handleSubmit - tạo Order với members[]
  - ⏳ UI render - đang làm

---

## ⏳ Đang làm

### **BookingDialog UI (20% còn lại)**

Cần thêm vào file `components/tour/BookingDialog.tsx` (sau dòng 217):

```tsx
{/* Quick Add Section */}
<div className="space-y-4">
  <h3 className="font-semibold">Thêm nhanh</h3>
  
  {/* Add Self */}
  {user && (
    <div className="flex items-center gap-2">
      <Checkbox
        id="add-self"
        onCheckedChange={handleAddSelf}
        checked={members.some((m) => m.id.startsWith("self-"))}
      />
      <Label htmlFor="add-self" className="cursor-pointer">
        Thêm tôi vào danh sách ({user.fullName})
      </Label>
    </div>
  )}

  {/* Add Family Members */}
  {familyMembers.length > 0 && (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">Thành viên gia đình:</p>
      {familyMembers.map((fm) => (
        <div key={fm.id} className="flex items-center gap-2">
          <Checkbox
            id={`family-${fm.id}`}
            onCheckedChange={(checked) => handleAddFamilyMember(fm, checked as boolean)}
            checked={members.some((m) => m.id === `family-${fm.id}`)}
          />
          <Label htmlFor={`family-${fm.id}`} className="cursor-pointer">
            {fm.fullName} ({fm.relationship})
          </Label>
        </div>
      ))}
    </div>
  )}
</div>

<Separator />

{/* Add Member Buttons */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-2">
  <Button
    type="button"
    variant="outline"
    onClick={() => {
      setEditingMember(undefined);
      setMemberFormOpen(true);
    }}
  >
    <Plus className="h-4 w-4 mr-2" />
    Thêm thành viên
  </Button>

  <Button
    type="button"
    variant="outline"
    onClick={() => setCSVImportOpen(true)}
  >
    <FileText className="h-4 w-4 mr-2" />
    Nhập CSV
  </Button>

  <Button
    type="button"
    variant="outline"
    onClick={() => setQRScannerOpen(true)}
  >
    <QrCode className="h-4 w-4 mr-2" />
    Quét QR CCCD
  </Button>
</div>

<Separator />

{/* Members List */}
<div>
  <h3 className="font-semibold mb-4">Danh sách thành viên</h3>
  <MemberList
    members={members}
    onEdit={handleEditMember}
    onRemove={handleRemoveMember}
  />
</div>

<Separator />

{/* Contact Info */}
<div className="space-y-4">
  <h3 className="font-semibold">Thông tin liên hệ</h3>
  
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <Label htmlFor="contactName">Họ tên *</Label>
      <Input
        id="contactName"
        value={contactName}
        onChange={(e) => setContactName(e.target.value)}
        placeholder="Nguyễn Văn A"
      />
    </div>

    <div>
      <Label htmlFor="contactPhone">Số điện thoại *</Label>
      <Input
        id="contactPhone"
        value={contactPhone}
        onChange={(e) => setContactPhone(e.target.value)}
        placeholder="0912345678"
      />
    </div>

    <div className="md:col-span-2">
      <Label htmlFor="contactEmail">Email *</Label>
      <Input
        id="contactEmail"
        type="email"
        value={contactEmail}
        onChange={(e) => setContactEmail(e.target.value)}
        placeholder="email@example.com"
      />
    </div>
  </div>
</div>

<Separator />

{/* Departure Date */}
<div>
  <Label htmlFor="departureDate">Ngày khởi hành *</Label>
  <select
    id="departureDate"
    value={departureDate}
    onChange={(e) => setDepartureDate(e.target.value)}
    className="w-full border rounded-md p-2"
  >
    <option value="">Chọn ngày khởi hành</option>
    {tour.departureDates.map((date) => (
      <option key={date} value={date}>
        {new Date(date).toLocaleDateString("vi-VN", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </option>
    ))}
  </select>
</div>

<Separator />

{/* Price Summary */}
<div className="bg-muted p-4 rounded-lg space-y-2">
  <h3 className="font-semibold">Tổng chi phí</h3>
  
  {priceBreakdown.adults > 0 && (
    <div className="flex justify-between text-sm">
      <span>{priceBreakdown.adults} người lớn × {formatCurrency(priceBreakdown.adultPrice)}</span>
      <span>{formatCurrency(priceBreakdown.adults * priceBreakdown.adultPrice)}</span>
    </div>
  )}

  {priceBreakdown.children > 0 && (
    <div className="flex justify-between text-sm">
      <span>{priceBreakdown.children} trẻ em × {formatCurrency(priceBreakdown.childPrice)}</span>
      <span>{formatCurrency(priceBreakdown.children * priceBreakdown.childPrice)}</span>
    </div>
  )}

  {priceBreakdown.discount > 0 && (
    <div className="flex justify-between text-sm text-green-600">
      <span>Giảm giá trẻ em</span>
      <span>-{formatCurrency(priceBreakdown.discount)}</span>
    </div>
  )}

  <Separator />

  <div className="flex justify-between font-bold text-lg">
    <span>Tổng cộng</span>
    <span className="text-primary">{formatCurrency(priceBreakdown.total)}</span>
  </div>
</div>

{/* Submit Button */}
<div className="flex gap-2">
  <Button
    type="button"
    onClick={handleSubmit}
    className="flex-1"
    size="lg"
    disabled={members.length === 0}
  >
    <Check className="h-5 w-5 mr-2" />
    Xác nhận đặt tour
  </Button>
  <Button
    type="button"
    variant="outline"
    onClick={() => onOpenChange(false)}
  >
    Hủy
  </Button>
</div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialogs */}
      <MemberForm
        open={memberFormOpen}
        onClose={() => {
          setMemberFormOpen(false);
          setEditingMember(undefined);
        }}
        onAdd={handleAddMember}
        editMember={editingMember}
      />

      <CSVImport
        open={csvImportOpen}
        onClose={() => setCSVImportOpen(false)}
        onImport={handleImportCSV}
      />

      <QRScanner
        open={qrScannerOpen}
        onClose={() => setQRScannerOpen(false)}
        onScan={handleQRScan}
      />
    </>
```

---

## 📊 Tổng kết

| Phase | Status | Progress |
|-------|--------|----------|
| Phase 1 | ✅ Complete | 100% |
| Phase 2 | ✅ Complete | 100% |
| Phase 3 | 🔄 In Progress | 80% |
| Phase 4-8 | ⏸️ Pending | 0% |
| **TỔNG** | | **35%** |

---

## 📄 Files đã tạo/sửa

### **Files tạo mới: 9**
1. lib/booking-types.ts
2. lib/price.ts
3. components/booking/QRScanner.tsx
4. components/booking/MemberForm.tsx
5. components/booking/CSVImport.tsx
6. components/booking/MemberList.tsx
7. components/tour/TourGallery.tsx
8. components/tour/TourPolicy.tsx
9. components/tour/TourReviews.tsx

### **Files đã sửa: 3**
1. lib/types.ts
2. components/tour/TourModal.tsx
3. components/tour/BookingDialog.tsx (đang làm)

---

## 🚀 Tiếp theo

1. ⏳ Hoàn thành BookingDialog UI (thêm code ở trên)
2. ⏳ Test BookingDialog
3. ⏳ Phase 4: Flights & Hotels booking
4. ⏳ Phase 5: Orders enhancement
5. ⏳ Phase 6: Header navigation
6. ⏳ Phase 7: Image aspect ratios
7. ⏳ Phase 8: Testing & documentation

---

**Bạn muốn tôi:**
- **A)** Tiếp tục hoàn thành BookingDialog UI
- **B)** Test Phase 1-3 trước
- **C)** Nhảy sang Phase 4-8

Vui lòng cho biết! 🙏

