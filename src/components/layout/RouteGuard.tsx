// src/components/layout/RouteGuard.tsx
"use client";

import Link from "next/link";
import { FaLock, FaCheckCircle, FaChevronRight } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

interface RouteGuardProps {
  children: React.ReactNode;
}

export default function RouteGuard({ children }: RouteGuardProps) {
  const { user, loading } = useAuth();

  // Loading state during authentication check
  if (loading) {
    return (
      <div className="w-full min-h-[400px] flex items-center justify-center bg-[#fcfbf9] text-[#947854] font-bold select-none">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#947854]/20 border-t-[#947854] animate-spin"></div>
          <span>Verifying B2B Credentials...</span>
        </div>
      </div>
    );
  }

  // 1. Admin gets instant access to everything
  // 2. Regular user gets access if they have an active subscription
  if (user && (user.role === "admin" || (user.subscription && user.subscription.active))) {
    return <>{children}</>;
  }

  // Not Subscribed or Not Logged In: render gorgeous lock screen
  return (
    <div className="w-full bg-[#fcfbf9] py-16 px-4 md:px-8 min-h-[600px] flex items-center justify-center select-none">
      <div className="max-w-xl w-full bg-white border border-[#e7e5e4] rounded-3xl p-8 md:p-12 shadow-lg text-center relative overflow-hidden">
        
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-black tracking-widest px-5 py-1.5 rounded-bl-xl uppercase flex items-center gap-1">
          <FaLock className="text-[8px]" /> Locked Area
        </div>

        {/* Big gold padlock */}
        <div className="w-16 h-16 rounded-full bg-[#947854]/10 text-[#947854] flex items-center justify-center mx-auto mb-6 text-2xl shadow-sm border border-[#947854]/20 animate-pulse">
          <FaLock />
        </div>

        <div className="space-y-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] text-[#947854] uppercase">RESTRICTED SERVICE</span>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-stone-900 tracking-tight leading-tight">
            SUBSCRIBER ACCESS REQUIRED
          </h2>
          <p className="text-gray-500 font-medium text-[13px] leading-relaxed max-w-sm mx-auto">
            {!user 
              ? "Please authenticate your profile to access our premium B2B catalog and online dispatch system."
              : "This premium B2B catalog is restricted to registered partners with active premium site plans."}
          </p>
        </div>

        {/* Benefits list */}
        <div className="bg-[#fcfbf9] border border-[#e7e5e4] rounded-2xl p-5 mb-8 text-left space-y-2.5">
          <span className="text-[11px] font-black text-black tracking-wider block uppercase mb-1">UNLOCKED WITH PREMIUM PLANS:</span>
          <div className="flex items-center gap-2.5 text-[12px] font-semibold text-stone-600">
            <FaCheckCircle className="text-[#947854]" /> Complete export commodity price logs
          </div>
          <div className="flex items-center gap-2.5 text-[12px] font-semibold text-stone-600">
            <FaCheckCircle className="text-[#947854]" /> Direct online e-commerce checkout & split-pallet reservations
          </div>
          <div className="flex items-center gap-2.5 text-[12px] font-semibold text-stone-600">
            <FaCheckCircle className="text-[#947854]" /> Full EUR1 custom certificates and Arab-British Chamber sheets
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {!user ? (
            <>
              <Link 
                href="/login"
                className="h-12 bg-[#947854] hover:bg-[#836947] text-white rounded-full px-8 text-[13px] font-bold shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Sign In Profile <FaChevronRight className="text-[10px]" />
              </Link>
              <Link 
                href="/register"
                className="h-12 border border-[#e7e5e4] hover:border-[#947854] text-stone-600 hover:text-black rounded-full px-8 text-[13px] font-bold flex items-center justify-center transition-colors"
              >
                Register Business
              </Link>
            </>
          ) : (
            <>
              <Link 
                href="/pricing"
                className="h-12 bg-[#947854] hover:bg-[#836947] text-white rounded-full px-8 text-[13px] font-bold shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                View Pricing Plans <FaChevronRight className="text-[10px]" />
              </Link>
              <Link 
                href="/"
                className="h-12 border border-[#e7e5e4] hover:border-[#947854] text-stone-600 hover:text-black rounded-full px-8 text-[13px] font-bold flex items-center justify-center transition-colors"
              >
                Return Home
              </Link>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
