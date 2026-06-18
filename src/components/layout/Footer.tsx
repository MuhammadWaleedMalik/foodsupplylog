// src/components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white pt-10 pb-8 text-[12px] border-t border-[#2d2d2d]">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* TOP SECTION: BADGES, SOCIAL, PAYMENTS */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-[#2d2d2d] pb-8 mb-8">
          
          {/* Top Left: Business Membership Cards */}
          <div className="flex items-center gap-3">
            
            {/* FSB Card */}
            <div className="bg-white text-[#0f2d59] px-3.5 py-1.5 rounded flex flex-col items-center justify-center h-10 w-[78px] font-sans shadow-sm select-none">
              <span className="text-[14px] font-black leading-none tracking-tighter">fsb</span>
              <span className="text-[7px] font-bold uppercase tracking-[0.12em] leading-none mt-1 text-[#0ea5e9]">
                Member
              </span>
            </div>

            {/* LCCI Card */}
            <div className="bg-black/90 text-white border border-[#2d2d2d] px-3.5 py-1 rounded flex flex-col justify-center items-start h-10 w-[84px] font-serif shadow-sm select-none">
              <span className="text-[6px] tracking-wide uppercase leading-none opacity-60">Member of</span>
              <span className="text-[13px] font-black tracking-widest leading-none mt-0.5 text-white">LCCI</span>
            </div>

          </div>

          {/* Top Center: Facebook Button */}
          <div className="flex items-center justify-center">
            <a 
              href="https://facebook.com/foodsupplylog" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-7 h-7 bg-white text-black hover:bg-[#947854] hover:text-white transition-colors duration-200 rounded"
              aria-label="Facebook"
            >
              <FaFacebookF className="text-[13px]" />
            </a>
          </div>

          {/* Top Right: Payment Card Logos */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* VISA */}
            <div className="bg-white rounded px-2.5 py-1.5 h-8 w-12 flex items-center justify-center shadow-sm select-none">
              <span className="text-[#1a1f71] font-black italic text-[11px] tracking-tighter">VISA</span>
            </div>

            {/* Mastercard */}
            <div className="bg-white rounded px-2 py-1.5 h-8 w-12 flex items-center justify-center gap-[2px] shadow-sm select-none">
              <div className="w-3.5 h-3.5 rounded-full bg-[#eb001b]"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f00] -ml-2 opacity-90"></div>
            </div>

            {/* AMEX */}
            <div className="bg-[#0070cd] rounded px-2 py-1 h-8 w-12 flex flex-col items-center justify-center shadow-sm select-none text-[6px] font-bold text-white uppercase leading-none">
              <span>American</span>
              <span className="tracking-widest">Express</span>
            </div>

            {/* PayPal */}
            <div className="bg-white rounded px-2.5 py-1.5 h-8 w-12 flex items-center justify-center shadow-sm select-none">
              <span className="text-[#003087] font-black italic text-[10px] tracking-tight">Pay</span>
              <span className="text-[#0079c1] font-black italic text-[10px] tracking-tight">Pal</span>
            </div>

          </div>

        </div>

        {/* MIDDLE SECTION: CORE INFO & LINKS */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 text-[#9e9e9e] mb-8">
          
          {/* Partner links */}
          <div className="flex items-center gap-1 font-medium">
            <span>Partners:</span>
            <Link 
              href="/vacancies" 
              className="text-[#947854] hover:underline"
            >
              Jobs in UK
            </Link>
          </div>

          {/* Footer Page Links Grid (Secondary Sitemap) */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[#9e9e9e] font-sans text-[11px] leading-relaxed max-w-4xl">
            <Link href="/export_catalogue" className="hover:text-white transition-colors">Export Catalogue</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/for_uk_customers" className="hover:text-white transition-colors">For UK Customers</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/vacancies" className="hover:text-white transition-colors">Vacancies</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/data_protection" className="hover:text-white transition-colors">Data protection</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/returns_and_refunds" className="hover:text-white transition-colors">RETURNS AND REFUNDS</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/buy_online" className="hover:text-white transition-colors">Buy Online</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/special_offers" className="hover:text-white transition-colors">Special Offers</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/best_seller" className="hover:text-white transition-colors">Best seller</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/cookie_policy" className="hover:text-white transition-colors">Cookie Policy</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/certification" className="hover:text-white transition-colors">Certification</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/company" className="hover:text-white transition-colors">Company</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/logistics" className="hover:text-white transition-colors">Logistics</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/operations_markets" className="hover:text-white transition-colors">Operations Markets</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/get_in_touch" className="hover:text-white transition-colors">Get in touch</Link>
            <span className="text-[#5a5a5a] select-none">•</span>
            <Link href="/terms_and_conditions" className="hover:text-white transition-colors">Terms and Conditions</Link>
          </div>

        </div>

        {/* BOTTOM SECTION: COPYRIGHT, AGENCY & GOOGLE DISCLAIMER */}
        <div className="border-t border-[#2d2d2d] pt-8 flex flex-col items-center gap-4 text-center text-[#757575] font-medium">
          
          {/* Copyright */}
          <div>
            <p className="tracking-wide text-[#b3b3b3]">
              Copyright © 2026 FOOD SUPPLY LOG LLP.
            </p>
            <p className="mt-0.5">All Rights Reserved</p>
          </div>

          {/* Agency Tag */}
          <div className="text-[10px] tracking-[0.2em] font-semibold text-[#8a8a8a] uppercase select-none">
            WEBSITE IS BUILT IN{" "}
            <span className="text-[#947854] font-black tracking-[0.1em] hover:text-white transition-colors duration-200 cursor-pointer">
              DIVIZION AGENCY
            </span>
          </div>

          {/* Google disclaimer */}
          <p className="max-w-[480px] text-[10px] leading-relaxed text-[#5a5a5a] mt-2">
            This site is protected by reCAPTCHA and the Google{" "}
            <Link href="/data_protection" className="text-[#757575] hover:text-white transition-colors underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms_and_conditions" className="text-[#757575] hover:text-white transition-colors underline">
              Terms of Service
            </Link>{" "}
            apply.
          </p>

        </div>

      </div>
    </footer>
  );
}
