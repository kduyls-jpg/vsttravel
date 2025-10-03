"use client";

import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Download, CheckCircle, Tag } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { transferContentFor } from "@/lib/payments";
import { getExtendedUser } from "@/lib/user-extensions";
import type { Order, Voucher } from "@/lib/types";
import QRCode from "qrcode";

interface QRPaymentDialogProps {
  order: Order;
  open: boolean;
  onClose: () => void;
  onConfirmPayment: (paymentNote: string, voucherId?: string) => void;
}

export default function QRPaymentDialog({ order, open, onClose, onConfirmPayment }: QRPaymentDialogProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [paymentNote, setPaymentNote] = useState<string>("");
  const [selectedVoucher, setSelectedVoucher] = useState<string | undefined>(undefined);
  const [availableVouchers, setAvailableVouchers] = useState<Voucher[]>([]);
  const [finalAmount, setFinalAmount] = useState<number>(order.totalAmount);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (open && order) {
      // Auto-fill transfer content
      const transferContent = transferContentFor(order.id, order.userId);
      setPaymentNote(transferContent);

      // Load user vouchers
      const extUser = getExtendedUser(order.userId);
      if (extUser && extUser.vouchers) {
        const validVouchers = extUser.vouchers.filter(
          (v) => !v.used && new Date(v.expiredAt) > new Date()
        );
        setAvailableVouchers(validVouchers);
      }

      generateQR();
    }
  }, [open, order]);

  useEffect(() => {
    // Recalculate amount when voucher changes
    let amount = order.totalAmount;
    if (selectedVoucher) {
      const voucher = availableVouchers.find((v) => v.id === selectedVoucher);
      if (voucher) {
        amount = Math.max(0, amount - voucher.amount);
      }
    }
    setFinalAmount(amount);

    // Regenerate QR with new amount
    if (open) {
      generateQR(amount);
    }
  }, [selectedVoucher, order.totalAmount, availableVouchers, open]);

  const generateQR = async (amount?: number) => {
    const amountToUse = amount !== undefined ? amount : finalAmount;
    const payload = `VST|ORDER:${order.id}|AMOUNT:${amountToUse}|USER:${order.userId}`;

    try {
      const dataUrl = await QRCode.toDataURL(payload, {
        width: 300,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      setQrDataUrl(dataUrl);
    } catch (error) {
      console.error("Failed to generate QR code", error);
    }
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;

    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `QR-${order.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Thanh toán đơn hàng</DialogTitle>
          <DialogDescription>Quét mã QR để thanh toán hoặc chuyển khoản theo thông tin bên dưới</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* QR Code */}
          <div className="flex flex-col items-center">
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="QR Code" className="w-64 h-64 border-2 border-gray-200 rounded-lg" />
            ) : (
              <div className="w-64 h-64 border-2 border-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">Đang tạo QR...</p>
              </div>
            )}
            <Button variant="outline" onClick={handleDownloadQR} className="mt-4" disabled={!qrDataUrl}>
              <Download className="h-4 w-4 mr-2" />
              Tải QR Code
            </Button>
          </div>

          {/* Voucher Selection */}
          {availableVouchers.length > 0 && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Tag className="h-4 w-4" />
                Áp dụng voucher
              </Label>
              <div className="space-y-2">
                {availableVouchers.map((voucher) => (
                  <div
                    key={voucher.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedVoucher === voucher.id ? "border-primary bg-primary/5" : "hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedVoucher(selectedVoucher === voucher.id ? undefined : voucher.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{voucher.title}</p>
                        <p className="text-sm text-muted-foreground">{voucher.reason}</p>
                      </div>
                      <Badge variant="secondary">-{formatCurrency(voucher.amount)}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payment Info */}
          <div className="border rounded-lg p-4 space-y-3 bg-gray-50">
            <h3 className="font-semibold">Thông tin chuyển khoản</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ngân hàng:</span>
                <span className="font-semibold">Vietcombank</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Số tài khoản:</span>
                <span className="font-semibold">1234567890</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Chủ tài khoản:</span>
                <span className="font-semibold">VST TRAVEL</span>
              </div>
              {selectedVoucher && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tổng ban đầu:</span>
                    <span>{formatCurrency(order.totalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Giảm giá:</span>
                    <span>-{formatCurrency(order.totalAmount - finalAmount)}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between border-t pt-2">
                <span className="text-muted-foreground font-semibold">Số tiền thanh toán:</span>
                <span className="font-bold text-primary text-lg">{formatCurrency(finalAmount)}</span>
              </div>
            </div>
          </div>

          {/* Payment Note */}
          <div className="space-y-2">
            <Label>Nội dung chuyển khoản (tự động)</Label>
            <Textarea
              value={paymentNote}
              onChange={(e) => setPaymentNote(e.target.value)}
              rows={2}
              className="font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Vui lòng sao chép chính xác nội dung này khi chuyển khoản
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Button onClick={() => onConfirmPayment(paymentNote, selectedVoucher)} className="w-full" size="lg">
              <CheckCircle className="h-5 w-5 mr-2" />
              Tôi đã chuyển khoản
            </Button>
            <Button variant="outline" onClick={onClose} className="w-full">
              Đóng
            </Button>
          </div>

          {/* Note */}
          <p className="text-xs text-muted-foreground text-center">
            Sau khi chuyển khoản, vui lòng nhấn &quot;Tôi đã chuyển khoản&quot; để chúng tôi xác nhận thanh toán của bạn.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

