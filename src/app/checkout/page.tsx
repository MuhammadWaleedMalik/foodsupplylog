// src/app/checkout/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { FaCreditCard, FaLock, FaChevronLeft, FaCheckCircle } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

function CheckoutContent() {
  const { user, refreshUser, showToast } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const planName = searchParams ? searchParams.get("plan") || "Standard" : "Standard";
  
  const [cardholder, setCardholder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  useEffect(() => {
    // Redirect if not logged in
    if (!user) {
      showToast("Authentication required to access checkout.", "error");
      router.push("/login");
    }
  }, [user, router, showToast]);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Format card number with spaces (e.g. 4000 1234 5678 9010)
    const val = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = val.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(" "));
    } else {
      setCardNumber(val);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Format expiry MM/YY
    const val = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (val.length >= 2) {
      setExpiry(val.substring(0, 2) + " / " + val.substring(2, 4));
    } else {
      setExpiry(val);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setCvc(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardholder || !cardNumber || !expiry || !cvc) {
      showToast("Please fill in all card details.", "error");
      return;
    }

    setStatus("processing");

    try {
      const response = await fetch("/api/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: planName,
          cardholder,
          cardNumber,
          expiry,
          cvc,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        showToast(`B2B Clearance activated on your profile for ${planName} Plan!`, "success");
        await refreshUser();
      } else {
        showToast(data.error || "Payment authentication failed.", "error");
        setStatus("idle");
      }
    } catch (err) {
      showToast("Network failure. Payment gateway node unreachable.", "error");
      setStatus("idle");
    }
  };

  if (!user) {
    return (
      <div className="w-full min-h-screen bg-[#fcfbf9] flex items-center justify-center text-[#947854] font-bold">
        Checking credentials...
      </div>
    );
  }

  const planPrices: Record<string, number> = {
    Basic: 30,
    Standard: 50,
    Premium: 100,
  };
  const price = planPrices[planName] || 50;

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16 flex justify-center items-center select-none">
      <div className="w-full max-w-md bg-white border border-[#e7e5e4] rounded-3xl p-8 shadow-md relative overflow-hidden">
        
        {/* Accent Top Line */}
        <div className="absolute top-0 left-0 w-full h-[4px] bg-[#947854]"></div>

        {status === "processing" && (
          <div className="text-center py-16 space-y-6">
            <div className="w-12 h-12 rounded-full border-4 border-[#947854]/20 border-t-[#947854] animate-spin mx-auto"></div>
            <div className="space-y-2">
              <h3 className="font-black uppercase text-stone-900 text-[14px]">AUTHORIZING SETTLEMENT...</h3>
              <p className="text-[12px] text-gray-500 font-medium">Securing merchant bank credentials and preparing border clearance API...</p>
            </div>
          </div>
        )}

        {status === "success" && (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#947854]/10 text-[#947854] border border-[#947854]/30 flex items-center justify-center text-3xl mx-auto shadow-sm">
              <FaCheckCircle />
            </div>
            <div className="space-y-2.5">
              <h3 className="font-black uppercase text-[#947854] text-[16px]">CLEARANCE SYSTEM ACTIVE!</h3>
              <p className="text-[12px] text-stone-600 font-medium leading-relaxed">
                Thank you! Your profile has been assigned standard digital clearances. You have immediate access to all premium B2B wholesale systems.
              </p>
            </div>
            <div className="pt-4 flex flex-col gap-2">
              <Link 
                href="/export_catalogue"
                className="w-full h-11 bg-[#947854] hover:bg-[#836947] text-white font-bold rounded-xl text-[12px] uppercase tracking-wider shadow flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Access Premium Catalogue
              </Link>
            </div>
          </div>
        )}

        {status === "idle" && (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Header / Back Link */}
            <div className="flex items-center gap-2">
              <Link href="/pricing" className="text-stone-400 hover:text-black transition-colors text-sm">
                <FaChevronLeft />
              </Link>
              <div className="flex-1">
                <span className="text-[10px] font-black tracking-widest text-[#947854] uppercase">Secure Merchant Gate</span>
                <h2 className="text-xl font-black uppercase text-stone-900 flex items-center gap-2">
                  <FaCreditCard className="text-[#947854]" /> B2B CHECKOUT
                </h2>
              </div>
            </div>

            <div className="bg-[#fcfbf9] border border-[#e7e5e4] rounded-2xl p-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-black tracking-wider text-gray-400 block uppercase">Selected Tier</span>
                <span className="text-[14px] font-black text-black uppercase">{planName} Plan</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black tracking-wider text-gray-400 block uppercase">Price</span>
                <span className="text-[16px] font-black text-stone-900">${price} / month</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="cardholder">Cardholder Name</label>
                <input 
                  type="text" 
                  id="cardholder"
                  required
                  value={cardholder}
                  onChange={(e) => setCardholder(e.target.value)}
                  className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl px-4 text-[13px] font-medium transition-colors"
                  placeholder="e.g. John Doe"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="cardno">Card Number</label>
                <input 
                  type="text" 
                  id="cardno"
                  required
                  maxLength={19}
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl px-4 text-[13px] font-medium transition-colors"
                  placeholder="4000 1234 5678 9010"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="expiry">Expiry Date</label>
                  <input 
                    type="text" 
                    id="expiry"
                    required
                    maxLength={7}
                    value={expiry}
                    onChange={handleExpiryChange}
                    placeholder="MM / YY"
                    className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl px-4 text-[13px] font-medium text-center transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="cvc">CVC Security</label>
                  <input 
                    type="password" 
                    id="cvc"
                    required
                    maxLength={3}
                    value={cvc}
                    onChange={handleCvcChange}
                    placeholder="•••"
                    className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl px-4 text-[13px] font-medium text-center transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-stone-100 flex flex-col gap-3">
              <button 
                type="submit"
                className="w-full h-12 bg-[#947854] hover:bg-[#836947] text-white font-bold rounded-xl text-[12px] uppercase tracking-wider shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FaLock className="text-[10px]" /> Settle Subscription Payment
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                🔒 SSL Accredited 256-bit Encrypted node
              </div>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="w-full min-h-screen bg-[#fcfbf9] flex items-center justify-center text-[#947854] font-bold">
        Loading checkout form...
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
