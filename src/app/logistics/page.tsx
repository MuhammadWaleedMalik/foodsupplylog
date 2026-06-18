// src/app/logistics/page.tsx
"use client";

import { FaShip, FaSnowflake, FaRoute, FaMapMarkedAlt } from "react-icons/fa";

const steps = [
  { title: "REFRIGERATED CONTAINERS (REEFERS)", desc: "We utilize high-grade marine reefers to preserve product temperature ranges down to -25°C. Continuous remote telemetry tracks reefer status during ocean passage.", icon: <FaSnowflake /> },
  { title: "PORT-TO-PORT CUSTOMS ROUTING", desc: "Our logistics desk maps optimal sea routes to reduce transit days. Customs pre-alerts ensure containers bypass cargo quarantine holds upon port arrival.", icon: <FaRoute /> },
  { title: "INTERCONTINENTAL DISPATCH CHARTERS", desc: "For large bulk commodities, we coordinate full vessel charters, cargo bookings, and customs-bonded road haulage directly to destination distribution centers.", icon: <FaShip /> }
];

export default function Logistics() {
  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[13px] font-black tracking-[0.2em] text-[#947854] uppercase">SUPPLY GRID</span>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight">COLD CHAIN LOGISTICS</h1>
          <div className="h-[2px] bg-[#947854] w-16 mx-auto mt-2"></div>
          <p className="text-gray-500 font-medium text-[15px] max-w-xl mx-auto mt-4">
            Securing temperature integrity, customs bond transits, and rapid road/ocean freight coordinates globally.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((s) => (
            <div 
              key={s.title} 
              className="bg-white border border-[#e7e5e4] rounded-2xl p-6 hover:border-[#947854] transition-colors shadow-sm space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#947854]/10 text-[#947854] flex items-center justify-center text-xl">
                {s.icon}
              </div>
              <h2 className="text-[15px] font-black uppercase text-black">{s.title}</h2>
              <p className="text-stone-600 text-[12px] leading-relaxed font-medium">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Map panel */}
        <div className="bg-stone-900 text-white rounded-3xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-8 items-center select-none">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5 text-[#947854]">
              <FaMapMarkedAlt className="text-3xl" />
              <h3 className="text-xl font-black uppercase tracking-tight">Bonded Logistics Depots</h3>
            </div>
            <p className="text-stone-300 text-[14px] leading-relaxed font-medium">
              We manage cargo nodes across principal trade ports: London Gateway, Dover, Rotterdam, Santos (Brazil), and Montevideo (Uruguay). 
              Our partner facilities include veterinary border checkpoints to clear sanitary items immediately.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-2">
            <span className="text-[30px] font-black text-[#947854] block">24/7</span>
            <span className="text-[10px] font-black text-stone-400 block uppercase">Logistics Radar</span>
            <p className="text-[10px] text-stone-400 font-medium">Continuous transit updates and health alerts filed via advanced border systems.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
