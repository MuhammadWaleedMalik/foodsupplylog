// src/app/terms_and_conditions/page.tsx
"use client";

import { FaGavel, FaHandshake, FaShieldAlt } from "react-icons/fa";

export default function TermsAndConditions() {
  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Title */}
        <div className="space-y-4 mb-12 border-b border-[#e7e5e4] pb-8">
          <span className="text-[12px] font-black tracking-[0.2em] text-[#947854] uppercase">LEGAL STANDARDS</span>
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">TERMS AND CONDITIONS</h1>
          <p className="text-gray-500 font-medium text-[14px]">
            Commercial trading guidelines governing wholesale operations, pricing, and shipping responsibilities.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white border border-[#e7e5e4] rounded-3xl p-8 md:p-10 shadow-sm space-y-8 text-[13px] font-medium text-stone-600 leading-relaxed">
          
          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaHandshake className="text-[#947854]" /> 1. WHOLESALE FRAMEWORKS
            </h2>
            <p>
              Food Supply Log LLP operates strictly as a business-to-business (B2B) trade platform. 
              All product sales, spot deals, and catalog inquiries represent commercial transactions. 
              We do not distribute products directly to retail individual end-consumers. Minimum order quantities (MOQ) apply to all quotes.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaShieldAlt className="text-[#947854]" /> 2. INCOTERMS & DELIVERIES
            </h2>
            <p>
              Trade quotes are drafted under ICC Incoterms (specifically FOB, CIF, or CFR). 
              Our responsibility for the shipment transfer aligns strictly with the Incoterm specified in the commercial sales contract. 
              Cold chain preservation and temperature parameters are guaranteed until the transfer point.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaGavel className="text-[#947854]" /> 3. JURISDICTION
            </h2>
            <p>
              Any disputes, claims, or contract issues arising from trades conducted with Food Supply Log LLP are subject strictly to the laws and courts of England and Wales.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
