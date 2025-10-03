"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { loginSchema, pinLoginSchema, type LoginFormData, type PinLoginFormData } from "@/lib/types";
import { useAuth } from "@/lib/auth-store";
import { Loader2, LogIn, Plane } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginWithPin } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register: registerCredentials,
    handleSubmit: handleSubmitCredentials,
    formState: { errors: credentialsErrors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: registerPin,
    handleSubmit: handleSubmitPin,
    formState: { errors: pinErrors },
  } = useForm<PinLoginFormData>({
    resolver: zodResolver(pinLoginSchema),
  });

  const onSubmitCredentials = async (data: LoginFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const success = await login(data.username, data.password);
      if (success) {
        router.push("/app");
      } else {
        setError("Tên đăng nhập hoặc mật khẩu không đúng");
      }
    } catch (error) {
      setError("Đã xảy ra lỗi. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmitPin = async (data: PinLoginFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const success = await loginWithPin(data.pin);
      if (success) {
        router.push("/app");
      } else {
        setError("PIN không đúng");
      }
    } catch (error) {
      setError("Đã xảy ra lỗi. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold text-primary">
            <Plane className="h-8 w-8" />
            <span>VST Travel</span>
          </Link>
          <p className="text-muted-foreground">
            Khám phá thế giới cùng chúng tôi
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Đăng nhập</CardTitle>
            <CardDescription>
              Chào mừng bạn đến với VST Travel
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="credentials" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="credentials">Tài khoản</TabsTrigger>
                <TabsTrigger value="pin">PIN nhanh</TabsTrigger>
              </TabsList>

              <TabsContent value="credentials">
                <form onSubmit={handleSubmitCredentials(onSubmitCredentials)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Tên đăng nhập</Label>
                    <Input
                      id="username"
                      {...registerCredentials("username")}
                      placeholder="demo"
                      disabled={isLoading}
                    />
                    {credentialsErrors.username && (
                      <p className="text-sm text-red-500">{credentialsErrors.username.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Mật khẩu</Label>
                    <Input
                      id="password"
                      type="password"
                      {...registerCredentials("password")}
                      placeholder="••••••"
                      disabled={isLoading}
                    />
                    {credentialsErrors.password && (
                      <p className="text-sm text-red-500">{credentialsErrors.password.message}</p>
                    )}
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                      {error}
                    </div>
                  )}

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Đang đăng nhập...
                      </>
                    ) : (
                      <>
                        <LogIn className="mr-2 h-4 w-4" />
                        Đăng nhập
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="pin">
                <form onSubmit={handleSubmitPin(onSubmitPin)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="pin">PIN 4 số</Label>
                    <Input
                      id="pin"
                      {...registerPin("pin")}
                      placeholder="1234"
                      maxLength={4}
                      disabled={isLoading}
                    />
                    {pinErrors.pin && (
                      <p className="text-sm text-red-500">{pinErrors.pin.message}</p>
                    )}
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                      {error}
                    </div>
                  )}

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Đang đăng nhập...
                      </>
                    ) : (
                      <>
                        <LogIn className="mr-2 h-4 w-4" />
                        Đăng nhập nhanh
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-4 text-center text-sm">
              <Link href="/forgot-password" className="text-primary hover:underline">
                Quên mật khẩu?
              </Link>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col space-y-2">
            <div className="text-sm text-muted-foreground text-center">
              Chưa có tài khoản?{" "}
              <Link href="/register" className="text-primary hover:underline font-medium">
                Đăng ký ngay
              </Link>
            </div>
            <div className="text-xs text-muted-foreground text-center">
              Demo: <code className="bg-muted px-1 py-0.5 rounded">demo / demo123</code> hoặc PIN: <code className="bg-muted px-1 py-0.5 rounded">1234</code>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

