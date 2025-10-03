"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Upload, X } from "lucide-react";
import { parseCSVMembers, type BookingMember } from "@/lib/booking-types";

interface CSVImportProps {
  open: boolean;
  onClose: () => void;
  onImport: (members: BookingMember[]) => void;
}

export default function CSVImport({ open, onClose, onImport }: CSVImportProps) {
  const [csvText, setCsvText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleImport = () => {
    if (!csvText.trim()) {
      setError("Vui lòng nhập dữ liệu");
      return;
    }

    try {
      const members = parseCSVMembers(csvText);
      
      if (members.length === 0) {
        setError("Không tìm thấy thành viên hợp lệ");
        return;
      }

      onImport(members);
      handleClose();
    } catch (err) {
      setError("Lỗi khi phân tích dữ liệu. Vui lòng kiểm tra định dạng.");
    }
  };

  const handleClose = () => {
    setCsvText("");
    setError(null);
    onClose();
  };

  const exampleCSV = `Nguyễn Văn A, 1990-05-15, adult, 001234567890
Trần Thị B, 2015-08-20, child, 001234567891
Lê Văn C, 1985-12-10, adult`;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Nhập danh sách từ CSV</DialogTitle>
          <DialogDescription>
            Nhập danh sách thành viên theo định dạng: Họ tên, Ngày sinh (YYYY-MM-DD), Loại (adult/child), CCCD
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium mb-2 block">Dữ liệu CSV</Label>
            <Textarea
              value={csvText}
              onChange={(e) => {
                setCsvText(e.target.value);
                setError(null);
              }}
              placeholder={exampleCSV}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm font-medium mb-2">Ví dụ:</p>
            <pre className="text-xs font-mono whitespace-pre-wrap">{exampleCSV}</pre>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleImport} className="flex-1">
              <Upload className="h-4 w-4 mr-2" />
              Nhập danh sách
            </Button>
            <Button variant="outline" onClick={handleClose}>
              <X className="h-4 w-4 mr-2" />
              Hủy
            </Button>
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p>• Mỗi dòng là một thành viên</p>
            <p>• Các trường cách nhau bởi dấu phẩy (,)</p>
            <p>• Ngày sinh theo định dạng YYYY-MM-DD</p>
            <p>• Loại: adult (người lớn) hoặc child (trẻ em)</p>
            <p>• CCCD là tùy chọn</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={className}>{children}</label>;
}

