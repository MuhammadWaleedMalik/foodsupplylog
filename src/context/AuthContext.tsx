"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export interface UserSubscription {
  plan: "Basic" | "Standard" | "Premium" | null;
  active: boolean;
  cardInfo?: {
    cardholder: string;
    cardNumber: string;
    expiry: string;
    cvc: string;
  };
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  fullName?: string;
  description?: string;
  experience?: number;
  age?: number;
  role: "user" | "admin";
  subscription: UserSubscription;
}

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  toasts: ToastMessage[];
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (userData: any) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  showToast: (message: string, type: ToastType) => void;
  removeToast: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const router = useRouter();

  // Load user profile on mount
  const refreshUser = async () => {
    try {
      const response = await fetch("/api/auth/me");
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Error loading user profile:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const showToast = (message: string, type: ToastType) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        showToast("Welcome back! Login authorized successfully.", "success");
        if (data.user.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/export_catalogue");
        }
        return { success: true };
      } else {
        showToast(data.error || "Login failed. Please verify credentials.", "error");
        return { success: false, error: data.error };
      }
    } catch (err) {
      showToast("Network failure. Connection to login node failed.", "error");
      return { success: false, error: "Network error occurred." };
    }
  };

  const signup = async (userData: any) => {
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        showToast("Registration successful! Welcome to Food Supply Log.", "success");
        router.push("/login");
        return { success: true };
      } else {
        showToast(data.error || "Registration failed.", "error");
        return { success: false, error: data.error };
      }
    } catch (err) {
      showToast("Network failure during registration.", "error");
      return { success: false, error: "Network error occurred." };
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      showToast("Logged out successfully. Secure session terminated.", "info");
      router.push("/");
    } catch (err) {
      showToast("Error clearing credentials. Please try again.", "error");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        toasts,
        login,
        signup,
        logout,
        refreshUser,
        showToast,
        removeToast,
      }}
    >
      {children}
      
      {/* Dynamic Glassmorphic Toast Notifications Overlay */}
      <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none select-none">
        {toasts.map((toast) => {
          const typeColors = {
            success: "border-emerald-500/30 bg-emerald-50/80 text-emerald-900 shadow-emerald-100",
            error: "border-rose-500/30 bg-rose-50/80 text-rose-900 shadow-rose-100",
            info: "border-amber-500/30 bg-amber-50/80 text-amber-950 shadow-amber-100",
          };

          const icons = {
            success: "✅",
            error: "❌",
            info: "ℹ️",
          };

          return (
            <div
              key={toast.id}
              className={`p-4 rounded-2xl border backdrop-blur-md shadow-xl flex items-start gap-3 transition-all duration-300 pointer-events-auto animate-slide-in ${
                typeColors[toast.type]
              }`}
            >
              <span className="text-lg shrink-0">{icons[toast.type]}</span>
              <div className="flex-1 text-[13px] font-bold leading-normal">
                {toast.message}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-stone-400 hover:text-stone-900 transition-colors font-bold text-base leading-none shrink-0"
              >
                &times;
              </button>
            </div>
          );
        })}
      </div>

      {/* Embedded Slide-in Styles */}
      <style jsx global>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slide-in {
          animation: slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
