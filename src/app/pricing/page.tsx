// src/app/pricing/page.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaCheck, FaCrown, FaUnlockAlt, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

const plans = [
  {
    name: "Basic",
    price: 30,
    period: "month",
    desc: "Perfect for spot retail buyers requiring simple customs templates and baseline catalogue lookup.",
    features: [
      "Access to full Export Catalogue list",
      "Baseline animal/commodity grades guide",
      "Email support operational tickets",
      "EUR.1 custom clearance filing guide"
    ]
  },
  {
    name: "Standard",
    price: 50,
    period: "month",
    desc: "Our most popular tier. Designed for wholesale distributors needing active spot market quotes.",
    features: [
      "Access to full Export Catalogue list",
      "Immediate pallet dispatch reservations",
      "Priority spot discount deals desk access",
      "Complete UK/Arab-British custom certifications",
      "24/7 client dispatch ticketing support"
    ],
    popular: true
  },
  {
    name: "Premium",
    price: 100,
    period: "month",
    desc: "Engineered for high-volume factories requiring full cold chain telemetry logs and container lot charters.",
    features: [
      "Access to full Export Catalogue list",
      "Unlimited container reservations & charters",
      "Integrated sea/road telemetry cold-chain logs",
      "24-hour priority response from Dov/Lon customs agents",
      "Assigned trade procurement account manager"
    ]
  }
];

export default function Pricing() {
  const { user, showToast } = useAuth();
  const router = useRouter();

  const handleSubscribeClick = (planName: string) => {
    if (!user) {
      showToast("Please log in to your business profile to subscribe.", "info");
      router.push("/login");
      return;
    }

    if (user.role === "admin") {
      showToast("Admin profiles cannot purchase subscription packages.", "error");
      return;
    }

    // Redirect to checkout page
    router.push(`/checkout?plan=${planName}`);
  };

  const hasActiveSub = user && user.subscription && user.subscription.plan && user.subscription.active;

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16 select-none">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[13px] font-black tracking-[0.2em] text-[#947854] uppercase">B2B PLANS</span>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight">PREMIUM WEB OFFERS</h1>
          <div className="h-[2px] bg-[#947854] w-16 mx-auto mt-2"></div>
          <p className="text-gray-500 font-medium text-[15px] max-w-xl mx-auto mt-4">
            Select a tailored wholesale tier to unlock real-time spot commodity markets, online pallet purchasing, and customs documents filing.
          </p>
        </div>

        {/* Active subscription display from Backend state */}
        {user && user.subscription && user.subscription.plan && (
          <div className="max-w-md mx-auto mb-12">
            {user.subscription.active ? (
              <div className="bg-emerald-50 border border-emerald-500/20 rounded-3xl p-6 text-center space-y-3 shadow-sm">
                <span className="text-2xl">⚡</span>
                <h3 className="font-black uppercase text-emerald-950 text-[14px]">ACTIVE B2B SUBSCRIPTION</h3>
                <p className="text-[12px] text-emerald-900 font-medium">
                  Your business profile has active **{user.subscription.plan}** digital clearance privileges.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <Link 
                    href="/export_catalogue" 
                    className="h-9 px-5 bg-[#947854] hover:bg-[#836947] text-white text-[11px] font-black uppercase rounded-full shadow flex items-center justify-center cursor-pointer transition-colors"
                  >
                    Access Catalogue
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-rose-50 border border-rose-500/25 rounded-3xl p-6 text-center space-y-3 shadow-sm">
                <span className="text-2xl"><FaExclamationTriangle className="mx-auto text-rose-500" /></span>
                <h3 className="font-black uppercase text-rose-950 text-[14px]">SUBSCRIPTION SUSPENDED</h3>
                <p className="text-[12px] text-rose-900 font-medium">
                  Your **{user.subscription.plan}** clearance package has been temporarily seized by the administrator. Please contact billing.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const isCurrentPlan = user?.subscription?.plan === plan.name;
            const isActive = user?.subscription?.active;

            return (
              <div 
                key={plan.name}
                className={`bg-white border rounded-3xl p-8 relative flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                  plan.popular 
                    ? "border-[#947854] shadow-md scale-102 md:scale-105" 
                    : "border-[#e7e5e4] shadow-sm hover:border-[#947854]/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#947854] text-white text-[10px] font-black tracking-widest px-4 py-1.5 rounded-full uppercase flex items-center gap-1 shadow-sm">
                    <FaCrown className="text-[8px]" /> Most Popular
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-black uppercase text-stone-900">{plan.name} Plan</h3>
                    <p className="text-[11px] text-gray-500 font-semibold mt-1 leading-relaxed min-h-[44px]">
                      {plan.desc}
                    </p>
                  </div>

                  <div className="flex items-baseline">
                    <span className="text-[36px] font-black text-stone-900 leading-none">${plan.price}</span>
                    <span className="text-stone-400 font-bold text-[13px] ml-1">/ {plan.period}</span>
                  </div>

                  <ul className="space-y-3 pt-4 border-t border-stone-100">
                    {plan.features.map(feat => (
                      <li key={feat} className="flex items-start gap-2.5 text-[12px] font-medium text-stone-600 leading-normal">
                        <FaCheck className="text-[#947854] text-[10px] mt-1 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  {isCurrentPlan && isActive ? (
                    <div className="w-full h-11 bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 rounded-xl text-[12px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5">
                      <FaCheckCircle /> Your Active Plan
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSubscribeClick(plan.name)}
                      className={`w-full h-11 rounded-xl text-[12px] tracking-wider font-bold uppercase transition-all cursor-pointer ${
                        plan.popular
                          ? "bg-[#947854] text-white hover:bg-[#836947] shadow-md"
                          : "bg-[#f5f5f4] text-stone-700 border border-[#e7e5e4] hover:border-[#947854]/40 hover:text-black"
                      }`}
                    >
                      Subscribe Now
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
