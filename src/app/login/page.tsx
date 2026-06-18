// src/app/login/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { FaUserAlt, FaLock, FaSignInAlt } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setSubmitting(true);
    const result = await login(email, password);
    if (!result.success) {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-20 flex justify-center items-center select-none">
      <div className="w-full max-w-md bg-white border border-[#e7e5e4] rounded-3xl p-8 shadow-md relative overflow-hidden">
        
        {/* Accent Top Line */}
        <div className="absolute top-0 left-0 w-full h-[4px] bg-[#947854]"></div>

        <div className="text-center space-y-2 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] text-[#947854] uppercase">B2B SECURE ENTRY</span>
          <h1 className="text-2xl font-black uppercase tracking-tight text-stone-900">BUYER LOGIN</h1>
          <p className="text-[12px] text-gray-500 font-medium leading-relaxed">
            Enter your accredited purchaser credentials to access localized spot deals and contract logs.
          </p>
        </div>

        {submitting ? (
          <div className="bg-[#947854]/10 border border-[#947854]/30 rounded-2xl p-6 text-center space-y-3 text-[#947854]">
            <div className="w-8 h-8 rounded-full border-2 border-[#947854]/20 border-t-[#947854] animate-spin mx-auto"></div>
            <h3 className="font-bold text-[14px] uppercase tracking-wider">AUTHENTICATING...</h3>
            <p className="text-[12px] text-gray-600">Connecting to secure trade credentials node. Please wait...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="email">Work Email</label>
              <div className="relative">
                <input 
                  type="email" 
                  required 
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                  placeholder="purchaser@company.co.uk"
                />
                <FaUserAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="password">Security Password</label>
                <Link href="#" className="text-[10px] text-[#947854] font-bold hover:underline">Forgot?</Link>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  required 
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                  placeholder="••••••••••••"
                />
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full h-11 bg-[#947854] hover:bg-[#836947] text-white font-bold rounded-xl text-[12px] uppercase tracking-wider shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FaSignInAlt /> Authenticate Profile
            </button>

            <div className="border-t border-gray-100 pt-5 text-center text-[11px] text-gray-500">
              New wholesale buyer? <Link href="/register" className="text-[#947854] font-bold hover:underline">Register your business</Link>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
