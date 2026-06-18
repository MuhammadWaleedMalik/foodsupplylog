// src/app/returns_and_refunds/page.tsx
"use client";

import { FaUndo, FaFileInvoice, FaShieldAlt } from "react-icons/fa";

export default function ReturnsAndRefunds() {
  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Title */}
        <div className="space-y-4 mb-12 border-b border-[#e7e5e4] pb-8">
          <span className="text-[12px] font-black tracking-[0.2em] text-[#947854] uppercase">OPERATIONAL GUARANTEES</span>
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">RETURNS AND REFUNDS</h1>
          <p className="text-gray-500 font-medium text-[14px]">
            Quality assurance policies, cargo inspection, and commercial claim resolution guidelines.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white border border-[#e7e5e4] rounded-3xl p-8 md:p-10 shadow-sm space-y-8 text-[13px] font-medium text-stone-600 leading-relaxed">
          
          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaShieldAlt className="text-[#947854]" /> 1. CARGO INSPECTION ON DISCHARGE
            </h2>
            <p>
              As a wholesale commercial broker, Food Supply Log LLP guarantees that all shipments leave dispatch depots in Grade-A condition with complete veterinary and health compliance certificates. 
              Upon arrival at the destination port or distribution center, the buyer must perform an immediate inspection of the cold chain seals and temperature recorders.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaFileInvoice className="text-[#947854]" /> 2. FILING QUALITY CLAIMS
            </h2>
            <p>
              Any claims regarding product quality, temperature deviation, or packing damage must be filed in writing within 48 hours of cargo discharge. 
              Claims must be supported by an official independent surveyor report, temperature log recordings, and high-resolution visual evidence of the defects.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-black flex items-center gap-2">
              <FaUndo className="text-[#947854]" /> 3. RESOLUTION AND REFUNDS
            </h2>
            <p>
              Once a survey report is validated by our insurance and compliance underwriters, Food Supply Log LLP will initiate cargo replacements or issue a credit note refund within 5 business days, ensuring our buyers are fully protected.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
