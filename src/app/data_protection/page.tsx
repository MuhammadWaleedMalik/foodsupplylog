// src/app/data_protection/page.tsx
"use client";

import { useState, useEffect } from "react";
import { FaLock, FaUserShield, FaClipboardList } from "react-icons/fa";

export default function DataProtection() {
  const [email, setEmail] = useState("contact@foodsupplylog.invalid");

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.email) {
          setEmail(data.email);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16 select-none">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Title */}
        <div className="space-y-4 mb-12 border-b border-[#e7e5e4] pb-8">
          <span className="text-[12px] font-black tracking-[0.2em] text-[#947854] uppercase">LEGAL PROTOCOLS</span>
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">DATA PROTECTION & PRIVACY POLICY</h1>
          <p className="text-gray-500 font-medium text-[14px]">
            How we protect customer databases, purchase registers, and shipment records under United Kingdom GDPR standards.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white border border-[#e7e5e4] rounded-3xl p-8 md:p-10 shadow-sm space-y-8 text-[13px] font-medium text-stone-600 leading-relaxed">
          
          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaUserShield className="text-[#947854]" /> 1. DATA COLLECTION SCOPE
            </h2>
            <p>
              Food Supply Log LLP processes corporate partner data strictly to conduct wholesale commercial trades, clear customs import clearances, and coordinate cold chain transportation. The data we collect includes business registrations, VAT and EORI codes, work emails, corporate telephone lines, and delivery dock destinations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaLock className="text-[#947854]" /> 2. ENCRYPTION & DATA STORAGE
            </h2>
            <p>
              All trade specifications, client communication portals, and financial document filings are stored inside secure, encrypted servers. Data transfer operates strictly under HTTPS (SSL) protocols, protecting digital transactions from malicious interception. We do not sell corporate records or purchaser catalogs to third-party databases.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaClipboardList className="text-[#947854]" /> 3. PARTNER RIGHTS
            </h2>
            <p>
              Under the UK General Data Protection Regulation (UK GDPR), our trading partners retain full rights to request complete lists of stored records, demand updates to address fields, or request total database scrubbing upon contract completion.
            </p>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <p className="text-[11px] text-stone-400">
              For any legal questions regarding GDPR, data storage, or custom encryption protocols, please write to our compliance desk at <a href={`mailto:${email}`} className="text-[#947854] hover:underline font-bold">{email}</a>.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
