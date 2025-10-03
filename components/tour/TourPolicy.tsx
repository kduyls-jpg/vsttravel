"use client";

import { Check, X, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TourPolicyProps {
  includes: string[];
  excludes: string[];
}

export function TourPolicy({ includes, excludes }: TourPolicyProps) {
  return (
    <div className="space-y-6">
      {/* Includes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-600">
            <Check className="h-5 w-5" />
            Bao gồm trong tour
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {includes.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Excludes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <X className="h-5 w-5" />
            Không bao gồm
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {excludes.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <X className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Cancellation Policy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-600">
            <AlertCircle className="h-5 w-5" />
            Chính sách hoãn/hủy tour
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <h4 className="font-semibold">Hoãn tour:</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Trước 15 ngày: Hoãn miễn phí 1 lần</li>
              <li>• Trước 7-14 ngày: Phí hoãn 20% tổng giá trị</li>
              <li>• Dưới 7 ngày: Không được hoãn</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">Hủy tour:</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Trước 30 ngày: Hoàn 90% giá trị</li>
              <li>• Trước 15-29 ngày: Hoàn 70% giá trị</li>
              <li>• Trước 7-14 ngày: Hoàn 50% giá trị</li>
              <li>• Dưới 7 ngày: Không hoàn tiền</li>
            </ul>
          </div>

          <div className="bg-orange-50 p-3 rounded-lg text-sm">
            <p className="font-semibold text-orange-900 mb-1">Lưu ý:</p>
            <p className="text-orange-800">
              Chính sách có thể thay đổi tùy theo điều kiện thực tế. Vui lòng liên hệ với chúng tôi để được tư vấn chi tiết.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

