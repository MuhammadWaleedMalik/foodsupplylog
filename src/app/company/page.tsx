// src/app/company/page.tsx
"use client";

import { FaBuilding, FaBullseye, FaGlobeAmericas, FaAward } from "react-icons/fa";

const values = [
  { title: "Sourcing Integrity", desc: "We source our goods from premium farming regions in South America, North America, the EU, and the UK. We inspect every facility to protect our buyers.", icon: <FaGlobeAmericas /> },
  { title: "operational rigor", desc: "Our teams manage the entire customs and maritime logistics process. We guarantee temperature integrity and EUR1 tariff compliance.", icon: <FaAward /> },
  { title: "Client First Desk", desc: "We draft spot market quotes within 24 business hours, offer container/pallet options, and coordinate shipping directly with your dock manager.", icon: <FaBullseye /> }
];

export default function Company() {
  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[13px] font-black tracking-[0.2em] text-[#947854] uppercase">OUR ENTERPRISE</span>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight">THE COMPANY</h1>
          <div className="h-[2px] bg-[#947854] w-16 mx-auto mt-2"></div>
          <p className="text-gray-500 font-medium text-[15px] max-w-xl mx-auto mt-4">
            Established trade operations delivering high-integrity food commodities and border logistics since 2018.
          </p>
        </div>

        {/* Corporate Summary Card */}
        <div className="bg-white border border-[#e7e5e4] rounded-3xl p-8 md:p-12 shadow-sm mb-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3 text-[#947854]">
              <FaBuilding className="text-2xl" />
              <h2 className="text-xl font-black uppercase text-black">WHOLESALE REDEFINED</h2>
            </div>
            <p className="text-stone-600 text-[14px] leading-relaxed font-medium">
              Food Supply Log has been wholesale distributing top-tier food products fit for human consumption. We connect primary agricultural producers and leading food factories to major retail packers and food distributors in the United Kingdom and Europe.
            </p>
            <p className="text-stone-600 text-[14px] leading-relaxed font-medium">
              By controlling the primary cold chain transit, filing SPS alerts, and arranging UK/Arab-British customs documentation in-house, we eliminate the operational risks and delays that usually hamper global trade.
            </p>
          </div>

          <div className="bg-[#f5f5f4] border border-[#e7e5e4] p-8 rounded-2xl text-center space-y-2.5">
            <span className="text-[40px] font-black text-[#947854] block leading-none">100%</span>
            <span className="text-[11px] font-black tracking-wider text-black block uppercase">Duty-Paid Clearances</span>
            <p className="text-[11px] text-gray-500 font-medium leading-normal">Our Dover and London custom desks settle all import VAT and clearance fees upfront for verified UK partners.</p>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center space-y-4 mb-12">
          <span className="text-[12px] font-black tracking-[0.2em] text-[#947854] uppercase">OUR FOUNDATION</span>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">STRATEGIC PRINCIPLES</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div 
              key={v.title} 
              className="bg-white border border-[#e7e5e4] rounded-2xl p-6 hover:border-[#947854] transition-colors shadow-sm space-y-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#947854]/10 text-[#947854] flex items-center justify-center text-lg">
                {v.icon}
              </div>
              <h3 className="font-black uppercase text-[14px] text-stone-900">{v.title}</h3>
              <p className="text-stone-600 text-[12px] leading-relaxed font-medium">{v.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
