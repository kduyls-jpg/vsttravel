import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plane, MapPin, Users, Star } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-cyan-500 via-teal-500 to-blue-600">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center text-white space-y-6 px-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Plane className="h-16 w-16" />
            <h1 className="text-6xl font-bold">VST Travel</h1>
          </div>
          <p className="text-2xl font-light max-w-2xl mx-auto">
            Khám phá thế giới cùng chúng tôi
          </p>
          <p className="text-lg max-w-xl mx-auto opacity-90">
            Chuyên tổ chức tour du lịch trong và ngoài nước với giá tốt nhất
          </p>
          <div className="flex items-center justify-center gap-4 pt-8">
            <Link href="/login">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Đăng nhập
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 hover:bg-white/20 text-white border-white">
                Đăng ký
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Tại sao chọn VST Travel?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <MapPin className="h-12 w-12 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold">Đa dạng điểm đến</h3>
              <p className="text-muted-foreground">
                Hơn 100+ tour trong và ngoài nước với nhiều lựa chọn phong phú
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Users className="h-12 w-12 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold">Cộng đồng sôi động</h3>
              <p className="text-muted-foreground">
                Kết nối với hàng ngàn người yêu du lịch, chia sẻ trải nghiệm
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Star className="h-12 w-12 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold">Giá tốt nhất</h3>
              <p className="text-muted-foreground">
                Cam kết giá tốt nhất thị trường, nhiều ưu đãi hấp dẫn
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container text-center space-y-6">
          <h2 className="text-4xl font-bold">Bắt đầu hành trình của bạn ngay hôm nay</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Đăng ký tài khoản để khám phá các tour du lịch tuyệt vời và kết nối với cộng đồng
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="text-lg px-12">
              Đăng ký miễn phí
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-white">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} VST Travel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

