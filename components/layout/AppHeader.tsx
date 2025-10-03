"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plane, Hotel, Users, ShoppingBag, User, LogOut, MapPin } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { getExtendedUser } from "@/lib/user-extensions";

export function AppHeader() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const extUser = user ? getExtendedUser(user.id) : null;

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavigation("/app")}
          className="flex items-center gap-2 font-bold text-xl hover:text-primary transition-colors"
        >
          <MapPin className="h-6 w-6 text-primary" />
          VST Travel
        </button>

        {/* Navigation Menu */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {/* Tour with submenu */}
            <NavigationMenuItem>
              <NavigationMenuTrigger>Tour</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-3 p-4">
                  <li>
                    <NavigationMenuLink asChild>
                      <button
                        onClick={() => handleNavigation("/app?type=domestic")}
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground w-full text-left"
                      >
                        <div className="text-sm font-medium leading-none">Tour Nội địa</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Khám phá Việt Nam
                        </p>
                      </button>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <button
                        onClick={() => handleNavigation("/app?type=international")}
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground w-full text-left"
                      >
                        <div className="text-sm font-medium leading-none">Tour Quốc tế</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Du lịch thế giới
                        </p>
                      </button>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Flights */}
            <NavigationMenuItem>
              <button
                onClick={() => handleNavigation("/flights")}
                className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
              >
                <Plane className="h-4 w-4 mr-2" />
                Vé máy bay
              </button>
            </NavigationMenuItem>

            {/* Hotels */}
            <NavigationMenuItem>
              <button
                onClick={() => handleNavigation("/hotels")}
                className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
              >
                <Hotel className="h-4 w-4 mr-2" />
                Khách sạn
              </button>
            </NavigationMenuItem>

            {/* Community */}
            <NavigationMenuItem>
              <button
                onClick={() => handleNavigation("/app")}
                className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
              >
                <Users className="h-4 w-4 mr-2" />
                Cộng đồng
              </button>
            </NavigationMenuItem>

            {/* Orders */}
            <NavigationMenuItem>
              <button
                onClick={() => handleNavigation("/orders")}
                className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Đơn hàng
              </button>
            </NavigationMenuItem>

            {/* Profile */}
            <NavigationMenuItem>
              <button
                onClick={() => handleNavigation("/profile")}
                className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
              >
                <User className="h-4 w-4 mr-2" />
                Tài khoản
              </button>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* User Dropdown */}
        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={extUser?.avatar || user.avatar} alt={user.fullName || "User"} />
                  <AvatarFallback>{user.fullName?.charAt(0) || "U"}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <div className="flex items-center justify-start gap-2 p-2">
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium text-sm">{user.fullName}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleNavigation("/profile")}>
                <User className="mr-2 h-4 w-4" />
                Tài khoản
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleNavigation("/orders")}>
                <ShoppingBag className="mr-2 h-4 w-4" />
                Đơn hàng
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Đăng xuất
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}

