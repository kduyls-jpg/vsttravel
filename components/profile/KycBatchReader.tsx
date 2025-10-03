"use client";

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Download, X, CheckCircle, XCircle, UserPlus } from "lucide-react";
import { parseCCCDQR, normalizeDateDDMMYYYY, normalizeKycResult, sortBatchResults, type CCCDBatchResult } from "@/lib/cccd";

interface KycBatchReaderProps {
  onAddToFamily?: (results: CCCDBatchResult[]) => void;
}

export default function KycBatchReader({ onAddToFamily }: KycBatchReaderProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [results, setResults] = useState<CCCDBatchResult[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    // Filter valid images
    const validFiles = files.filter((f) => {
      const isImage = f.type.startsWith("image/");
      const isValidSize = f.size <= 10 * 1024 * 1024; // 10MB
      return isImage && isValidSize;
    });

    if (validFiles.length > 50) {
      alert("Tối đa 50 ảnh. Chỉ lấy 50 ảnh đầu tiên.");
      setSelectedFiles(validFiles.slice(0, 50));
    } else {
      setSelectedFiles(validFiles);
    }

    if (files.length > validFiles.length) {
      alert(`Đã loại bỏ ${files.length - validFiles.length} file không hợp lệ (không phải ảnh hoặc >10MB)`);
    }
  };

  const handleCancel = () => {
    setSelectedFiles([]);
    setResults([]);
    setProgress({ current: 0, total: 0 });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleReadImages = async () => {
    if (selectedFiles.length === 0) return;

    setProcessing(true);
    setProgress({ current: 0, total: selectedFiles.length });
    const batchResults: CCCDBatchResult[] = [];

    // Lazy import jsQR
    const jsQR = (await import("jsqr")).default;

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      setProgress({ current: i + 1, total: selectedFiles.length });

      try {
        // Read image
        const imageData = await readImageData(file);
        
        // Decode QR
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (!code || !code.data) {
          batchResults.push({
            fileName: file.name,
            ok: false,
            error: "Không tìm thấy mã QR",
          });
          continue;
        }

        // Parse CCCD data
        const cccdData = parseCCCDQR(code.data);

        if (!cccdData) {
          batchResults.push({
            fileName: file.name,
            ok: false,
            error: "Không đọc được dữ liệu CCCD",
          });
          continue;
        }

        batchResults.push({
          fileName: file.name,
          ok: true,
          fullName: cccdData.fullName,
          cccd: cccdData.cccd,
          dob: cccdData.dob,
          gender: cccdData.gender,
          birthplace: cccdData.birthplace,
          issueDate: cccdData.issueDate,
        });
      } catch (error) {
        batchResults.push({
          fileName: file.name,
          ok: false,
          error: error instanceof Error ? error.message : "Lỗi không xác định",
        });
      }
    }

    // Normalize and sort results
    const normalizedResults = batchResults.map(normalizeKycResult);
    const sortedResults = sortBatchResults(normalizedResults);

    setResults(sortedResults);
    setProcessing(false);

    // Save to sessionStorage for booking import
    if (typeof window !== "undefined") {
      sessionStorage.setItem("vst_kyc_batch", JSON.stringify(sortedResults));
    }
  };

  const readImageData = (file: File): Promise<ImageData> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Cannot get canvas context"));
            return;
          }
          ctx.drawImage(img, 0, 0);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          resolve(imageData);
        };
        img.onerror = () => reject(new Error("Cannot load image"));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error("Cannot read file"));
      reader.readAsDataURL(file);
    });
  };

  const handleExportExcel = async () => {
    // Lazy import xlsx
    const XLSX = await import("xlsx");

    const successData = results
      .filter((r) => r.ok)
      .map((r) => ({
        "Tên ảnh": r.fileName,
        "Họ tên": r.fullName,
        "Số CCCD": r.cccd,
        "Ngày sinh": r.dob,
        "Giới tính": r.gender,
        "Nơi sinh": r.birthplace,
        "Ngày cấp": r.issueDate,
      }));

    const failData = results
      .filter((r) => !r.ok)
      .map((r) => ({
        "Tên ảnh": r.fileName,
        "Lỗi": r.error,
      }));

    const wb = XLSX.utils.book_new();
    const wsSuccess = XLSX.utils.json_to_sheet(successData);
    const wsFail = XLSX.utils.json_to_sheet(failData);

    XLSX.utils.book_append_sheet(wb, wsSuccess, "ThanhCong");
    XLSX.utils.book_append_sheet(wb, wsFail, "ThatBai");

    const now = new Date();
    const fileName = `KYC_KetQua_${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}.xlsx`;

    XLSX.writeFile(wb, fileName);
  };

  const handleAddSuccessToFamily = () => {
    const successResults = results.filter((r) => r.ok);
    if (onAddToFamily) {
      onAddToFamily(successResults);
    }
  };

  const successCount = results.filter((r) => r.ok).length;
  const failCount = results.filter((r) => !r.ok).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Batch đọc ảnh CCCD (QR)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Upload section */}
        <div className="space-y-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png"
            multiple
            onChange={handleFileSelect}
            disabled={processing}
            className="hidden"
            id="kyc-batch-upload"
          />
          <label htmlFor="kyc-batch-upload">
            <Button asChild disabled={processing}>
              <span className="cursor-pointer">
                <Upload className="h-4 w-4 mr-2" />
                Chọn ảnh (tối đa 50)
              </span>
            </Button>
          </label>

          {selectedFiles.length > 0 && (
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Đã chọn: {selectedFiles.length} ảnh</Badge>
              <Button onClick={handleReadImages} disabled={processing} size="sm">
                Đọc ảnh
              </Button>
              <Button onClick={handleCancel} disabled={processing} variant="outline" size="sm">
                <X className="h-4 w-4 mr-1" />
                Hủy
              </Button>
            </div>
          )}

          {processing && (
            <div className="text-sm text-muted-foreground">
              Đang xử lý: {progress.current}/{progress.total}
            </div>
          )}
        </div>

        {/* Results table */}
        {results.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge variant="default" className="flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Thành công: {successCount}
                </Badge>
                <Badge variant="destructive" className="flex items-center gap-1">
                  <XCircle className="h-3 w-3" />
                  Thất bại: {failCount}
                </Badge>
              </div>
              <div className="flex gap-2">
                {successCount > 0 && (
                  <Button onClick={handleAddSuccessToFamily} size="sm" variant="outline">
                    <UserPlus className="h-4 w-4 mr-1" />
                    Thêm vào danh sách
                  </Button>
                )}
                <Button onClick={handleExportExcel} size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  Tải Excel
                </Button>
              </div>
            </div>

            <div className="border rounded-lg overflow-auto max-h-96">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="p-2 text-left">Tên ảnh</th>
                    <th className="p-2 text-left">Họ tên</th>
                    <th className="p-2 text-left">Số CCCD</th>
                    <th className="p-2 text-left">Ngày sinh</th>
                    <th className="p-2 text-left">Giới tính</th>
                    <th className="p-2 text-left">Nơi sinh</th>
                    <th className="p-2 text-left">Ngày cấp</th>
                    <th className="p-2 text-left">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result, idx) => (
                    <tr key={idx} className="border-t">
                      <td className="p-2">{result.fileName}</td>
                      <td className="p-2">{result.fullName || "-"}</td>
                      <td className="p-2">{result.cccd || "-"}</td>
                      <td className="p-2">{result.dob || "-"}</td>
                      <td className="p-2">{result.gender || "-"}</td>
                      <td className="p-2">{result.birthplace || "-"}</td>
                      <td className="p-2">{result.issueDate || "-"}</td>
                      <td className="p-2">
                        {result.ok ? (
                          <Badge variant="default" className="text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            OK
                          </Badge>
                        ) : (
                          <Badge variant="destructive" className="text-xs">
                            <XCircle className="h-3 w-3 mr-1" />
                            {result.error}
                          </Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

