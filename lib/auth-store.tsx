"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

import type { Booking } from "./types";

export interface User {
  id: string;
  username: string;
  email: string;
  pin: string;
  avatar?: string;
  verified?: boolean;
  bookings?: Booking[];
  fullName?: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  loginWithPin: (pin: string) => Promise<boolean>;
  register: (username: string, password: string, email: string, pin: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  verifyAccount: () => void;
  addBooking: (booking: Booking) => void;
  updateUserProfile: (data: { fullName?: string; phone?: string; email?: string; avatar?: string }) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database in localStorage
const USERS_KEY = "vst_users";
const CURRENT_USER_KEY = "vst_current_user";

function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(USERS_KEY);
  if (!data) {
    // Initialize with demo users
    const demoUsers: User[] = [
      {
        id: "1",
        username: "demo",
        email: "demo@vsttravel.com",
        pin: "1234",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      },
      {
        id: "2",
        username: "admin",
        email: "admin@vsttravel.com",
        pin: "9999",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
      },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));
    return demoUsers;
  }
  return JSON.parse(data);
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
}

function setCurrentUser(user: User | null) {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load current user from localStorage
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setIsLoaded(true);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    const users = getUsers();
    // Mock password check (in real app, compare hashed passwords)
    const foundUser = users.find(
      (u) => u.username === username && password === "demo123" // Mock password
    );

    if (foundUser) {
      setUser(foundUser);
      setCurrentUser(foundUser);
      return true;
    }
    return false;
  };

  const loginWithPin = async (pin: string): Promise<boolean> => {
    const users = getUsers();
    const foundUser = users.find((u) => u.pin === pin);

    if (foundUser) {
      setUser(foundUser);
      setCurrentUser(foundUser);
      return true;
    }
    return false;
  };

  const register = async (
    username: string,
    password: string,
    email: string,
    pin: string
  ): Promise<boolean> => {
    const users = getUsers();

    // Check if username or email already exists
    if (users.some((u) => u.username === username || u.email === email)) {
      return false;
    }

    // Check if PIN already exists
    if (users.some((u) => u.pin === pin)) {
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      username,
      email,
      pin,
      avatar: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000)}?w=100&h=100&fit=crop`,
    };

    users.push(newUser);
    saveUsers(users);
    return true;
  };

  const logout = () => {
    setUser(null);
    setCurrentUser(null);
  };

  const verifyAccount = () => {
    if (!user) return;
    const updatedUser = { ...user, verified: true };
    setUser(updatedUser);
    setCurrentUser(updatedUser);

    // Update in users list
    const users = getUsers();
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    saveUsers(updatedUsers);
  };

  const addBooking = (booking: Booking) => {
    if (!user) return;
    const bookings = user.bookings || [];
    const updatedUser = { ...user, bookings: [...bookings, booking] };
    setUser(updatedUser);
    setCurrentUser(updatedUser);

    // Update in users list
    const users = getUsers();
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    saveUsers(updatedUsers);
  };

  const updateUserProfile = (data: { fullName?: string; phone?: string; email?: string; avatar?: string }) => {
    if (!user) return;
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    setCurrentUser(updatedUser);

    // Update in users list
    const users = getUsers();
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    saveUsers(updatedUsers);
  };

  if (!isLoaded) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        loginWithPin,
        register,
        logout,
        isAuthenticated: !!user,
        verifyAccount,
        addBooking,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Password reset functions (mock)
export function sendPasswordResetEmail(email: string): Promise<{ success: boolean; token?: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const token = Math.random().toString(36).substring(7);
      resolve({ success: true, token });
    }, 500);
  });
}

export function resetPassword(token: string, newPassword: string, newPin: string): Promise<boolean> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real app, verify token and update user
      // For mock, just return success
      resolve(true);
    }, 500);
  });
}

