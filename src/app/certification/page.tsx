// src/app/certification/page.tsx
"use client";

import { FaFileSignature, FaCertificate, FaShieldAlt, FaBriefcase } from "react-icons/fa";

const certs = [
  {
    title: "Movement Certificate EUR.1",
    desc: "Certified movement sheets allowing UK and European importers to bypass standard customs tariffs. Enables preferential duty rates on trade channels between the UK, EU, and associated territories.",
    icon: <FaFileSignature />
  },
  {
    title: "Arab-British Certificate of Origin",
    desc: "Officially certified Arab-British chamber documentation required to facilitate preferential clearance into Middle Eastern agricultural buyer markets.",
    icon: <FaCertificate />
  },
  {
    title: "DEFRA & IPAFFS Border Clearing",
    desc: "Pre-arrival Sanitary and Phytosanitary (SPS) registrations filed under DEFRA and the Import of Products, Animals, Food and Feed System (IPAFFS) to assure unhampered post-Brexit customs checking.",
    icon: <FaShieldAlt />
  },
  {
    title: "BRC Global Food Safety",
    desc: "Our supplying producers and packaging cold stores are fully accredited under BRC Grade-A guidelines, assuring high quality hygiene, cold chain management, and complete product safety.",
    icon: <FaBriefcase />
  }
];

export default function Certification() {
  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[13px] font-black tracking-[0.2em] text-[#947854] uppercase">GLOBAL COMPLIANCE</span>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight">CERTIFICATIONS & ACCREDITATIONS</h1>
          <div className="h-[2px] bg-[#947854] w-16 mx-auto mt-2"></div>
          <p className="text-gray-500 font-medium text-[15px] max-w-xl mx-auto mt-4">
            We handle all Sanitary (SPS) border filings, Preferential Customs movement forms, and Chamber of Commerce Origin certifications.
          </p>
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {certs.map((c) => (
            <div 
              key={c.title} 
              className="bg-white border border-[#e7e5e4] rounded-2xl p-8 hover:border-[#947854] transition-colors shadow-sm space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#947854]/10 text-[#947854] flex items-center justify-center text-xl">
                {c.icon}
              </div>
              
              <h2 className="text-lg font-black uppercase text-black">{c.title}</h2>
              <p className="text-stone-600 text-[13px] leading-relaxed font-medium">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Compliance info block */}
        <div className="bg-stone-900 text-white rounded-3xl p-8 md:p-12 text-center space-y-6 select-none">
          <h2 className="text-xl md:text-2xl font-black uppercase text-[#947854] tracking-tight">GUARANTEED BORDER clearance</h2>
          <p className="text-stone-300 text-[14px] leading-relaxed max-w-2xl mx-auto font-medium">
            Food Supply Log employs in-house post-Brexit customs compliance coordinators. We oversee every movement document, ensure perfect filing, and mitigate any risk of delays, custom hold-ups, or tariff surcharges for our wholesale buyers.
          </p>
        </div>

      </div>
    </div>
  );
}
