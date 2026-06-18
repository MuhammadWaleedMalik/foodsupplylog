// src/app/cookie_policy/page.tsx
"use client";

import { FaCookie, FaInfoCircle } from "react-icons/fa";

export default function CookiePolicy() {
  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Title */}
        <div className="space-y-4 mb-12 border-b border-[#e7e5e4] pb-8">
          <span className="text-[12px] font-black tracking-[0.2em] text-[#947854] uppercase">WEBSITE USAGE</span>
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">COOKIE POLICY</h1>
          <p className="text-gray-500 font-medium text-[14px]">
            Disclosure of cookie sessions utilized on Food Supply Log digital interfaces.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white border border-[#e7e5e4] rounded-3xl p-8 md:p-10 shadow-sm space-y-6 text-[13px] font-medium text-stone-600 leading-relaxed">
          
          <div className="flex gap-4 items-start">
            <div className="text-[#947854] text-2xl mt-1"><FaCookie /></div>
            <div className="space-y-2">
              <h2 className="text-lg font-black uppercase text-black">WHAT ARE COOKIES?</h2>
              <p>
                Cookies are small text documents written onto your computer browser when you visit websites. They act as a memory log, helping the browser recall your logged-in session, preferred currency options (£ GBP), and items loaded inside the shopping basket.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start border-t border-gray-100 pt-6">
            <div className="text-[#947854] text-2xl mt-1"><FaInfoCircle /></div>
            <div className="space-y-2">
              <h2 className="text-lg font-black uppercase text-black">HOW WE USE COOKIES</h2>
              <p>
                We use cookies strictly to manage essential portal features:
              </p>
              <ul className="list-disc pl-5 space-y-2 font-bold text-[12px] text-stone-700">
                <li>Basket Preservation (preserving selected pallet lots during product search).</li>
                <li>Session Identifiers (keeping verified purchasers logged in securely).</li>
                <li>Preference Setting (preserving the GBP, USD, or EUR currency dropdown preferences).</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <p className="text-[11px] text-stone-400">
              By using Food Supply Log, you consent to our use of these essential functional cookies. You can manage or disable cookie settings in your browser at any time.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
