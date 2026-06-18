// src/app/operations_markets/page.tsx
"use client";

import Link from "next/link";
import { FaGlobe, FaMapMarkedAlt, FaChevronRight } from "react-icons/fa";

const markets = [
  { region: "UNITED KINGDOM (DOMESTIC)", hubs: "London Gateway, Dover, Belfast, Liverpool", status: "Active - Duty Paid Deliveries", detail: "Serving major retail chains, meat packers, and wholesale depots throughout England, Scotland, Wales, and Northern Ireland." },
  { region: "EUROPEAN UNION (EU-27)", hubs: "Rotterdam (NL), Antwerp (BE), Hamburg (DE)", status: "Active - EUR.1 Preference", detail: "Coordinating customs-bonded transits, veterinary checks, and zero-tariff clearances within the single market pipeline." },
  { region: "SOUTH AMERICA (ORIGIN HUBS)", hubs: "Santos (BR), Montevideo (UY), Buenos Aires (AR)", status: "Active - Sourcing Division", detail: "Audited agricultural slaughterhouses and crop refineries supply premium beef, poultry, vegetable oils, and cane sugar." }
];

export default function OperationsMarkets() {
  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[13px] font-black tracking-[0.2em] text-[#947854] uppercase">GLOBAL BORDER NETWORK</span>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight">OPERATIONS MARKETS</h1>
          <div className="h-[2px] bg-[#947854] w-16 mx-auto mt-2"></div>
          <p className="text-gray-500 font-medium text-[15px] max-w-xl mx-auto mt-4">
            Audited sourcing nodes and cleared destination terminals connecting South America, the EU, and the United Kingdom.
          </p>
        </div>

        {/* Markets cards */}
        <div className="space-y-6 mb-16">
          {markets.map((m) => (
            <div 
              key={m.region} 
              className="bg-white border border-[#e7e5e4] hover:border-[#947854] rounded-3xl p-6 md:p-8 transition-colors shadow-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-50 pb-3">
                <div className="flex items-center gap-2.5 text-black">
                  <FaGlobe className="text-[#947854] text-lg" />
                  <h2 className="text-md font-black uppercase tracking-wide">{m.region}</h2>
                </div>
                <span className="bg-[#947854]/10 text-[#947854] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {m.status}
                </span>
              </div>
              
              <p className="text-stone-600 text-[13px] leading-relaxed font-medium">
                {m.detail}
              </p>
              
              <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500 uppercase">
                <FaMapMarkedAlt className="text-[12px] text-[#947854]" />
                <span>Major Terminals: <strong className="text-stone-800">{m.hubs}</strong></span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-stone-900 text-white rounded-3xl p-8 md:p-12 text-center space-y-6 select-none relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#947854_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
          
          <h2 className="text-xl md:text-2xl font-black uppercase text-[#947854] tracking-tight">EXPANDING YOUR GLOBAL SOURCING</h2>
          <p className="text-stone-300 text-[14px] max-w-xl mx-auto font-medium">
            Are you an accredited agricultural factory or certified customs agent? Contact our global operations division to link your assets with our logistics network.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/get_in_touch" 
              className="h-11 inline-flex items-center justify-center bg-[#947854] hover:bg-[#836947] text-white font-bold text-[13px] px-8 rounded-full shadow-md gap-1"
            >
              Contact Operations Desk <FaChevronRight className="text-[9px]" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
