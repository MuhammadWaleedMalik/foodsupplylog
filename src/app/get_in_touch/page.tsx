// src/app/get_in_touch/page.tsx
"use client";

import { useState, useEffect } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaTelegram, FaWhatsapp } from "react-icons/fa";

export default function GetInTouch() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    email: "contact@foodsupplylog.invalid",
    phone: "+44 7448 651300"
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/settings");
        if (res.ok) {
          const data = await res.json();
          if (data.email && data.phone) {
            setContactInfo({ email: data.email, phone: data.phone });
          }
        }
      } catch (err) {
        console.error("Failed to load settings on contact page:", err);
      }
    };
    fetchSettings();
  }, []);

  const cleanPhoneForTel = contactInfo.phone.replace(/\s+/g, "");
  const cleanPhoneForWa = contactInfo.phone.replace(/[^0-9]/g, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16 select-none">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[13px] font-black tracking-[0.2em] text-[#947854] uppercase">OPERATIONAL CENTERS</span>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight">GET IN TOUCH</h1>
          <div className="h-[2px] bg-[#947854] w-16 mx-auto mt-2"></div>
          <p className="text-gray-500 font-medium text-[15px] max-w-xl mx-auto mt-4">
            Direct operational hotlines to our logistics brokers, custom specialists, and procurement desk.
          </p>
        </div>

        {/* Info & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          
          {/* Left Column: Contacts */}
          <div className="lg:col-span-1 space-y-4">
            
            <div className="bg-white border border-[#e7e5e4] rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="font-black uppercase text-[13px] text-black border-b border-gray-100 pb-2">LONDON MAIN OFFICE</h2>
              <div className="space-y-3.5 text-[12px] font-medium text-stone-600">
                <div className="flex items-start gap-2.5">
                  <FaMapMarkerAlt className="text-[#947854] text-[14px] mt-0.5" />
                  <span>
                    Food Supply Log LLP<br />
                    10 Old Bailey, London<br />
                    EC4M 7NG, United Kingdom
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FaPhoneAlt className="text-[#947854] text-[13px]" />
                  <a href={`tel:${cleanPhoneForTel}`} className="hover:text-[#947854] transition-colors">{contactInfo.phone}</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <FaEnvelope className="text-[#947854] text-[13px]" />
                  <a href={`mailto:${contactInfo.email}`} className="hover:text-[#947854] transition-colors">{contactInfo.email}</a>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#e7e5e4] rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="font-black uppercase text-[13px] text-black border-b border-gray-100 pb-2">DIGITAL HELP DESK</h2>
              <div className="grid grid-cols-1 gap-2.5">
                <a 
                  href="https://t.me/foodsupplylog" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="h-10 rounded-xl bg-[#0088cc]/10 border border-[#0088cc]/20 text-[#0088cc] hover:bg-[#0088cc]/20 transition-all flex items-center justify-center gap-2 text-[12px] font-bold"
                >
                  <FaTelegram /> Telegram Operations
                </a>
                <a 
                  href={`https://wa.me/${cleanPhoneForWa}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="h-10 rounded-xl bg-[#25d366]/10 border border-[#25d366]/20 text-[#25d366] hover:bg-[#25d366]/20 transition-all flex items-center justify-center gap-2 text-[12px] font-bold"
                >
                  <FaWhatsapp /> WhatsApp Operations
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Custom Message Form */}
          <div className="lg:col-span-2 bg-white border border-[#e7e5e4] rounded-3xl p-8 shadow-sm">
            
            {formSubmitted ? (
              <div className="bg-[#947854]/10 border border-[#947854]/30 rounded-2xl p-8 text-center space-y-3 text-[#947854] h-full flex flex-col justify-center items-center">
                <span className="text-4xl">📨</span>
                <h3 className="text-lg font-black uppercase">MESSAGE TRANSMITTED!</h3>
                <p className="text-gray-600 text-[13px] max-w-sm">
                  Our duty operations desk has registered your transmission and will follow up within 4 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-black uppercase text-[14px] text-black mb-2">SEND AN OPERATIONAL TICKET</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    required 
                    placeholder="Purchaser Name"
                    className="h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl px-4 text-[13px] font-medium"
                  />
                  <input 
                    type="email" 
                    required 
                    placeholder="Work Email Address"
                    className="h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl px-4 text-[13px] font-medium"
                  />
                </div>
                <input 
                  type="text" 
                  placeholder="Subject / Commodity Type"
                  className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl px-4 text-[13px] font-medium"
                />
                <textarea 
                  required 
                  rows={5}
                  placeholder="Draft your operational inquiry (specs, target delivery, ports of discharge etc.). Our customs and transport coordinators will formulate a response."
                  className="w-full bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl p-4 text-[13px] font-medium resize-none"
                ></textarea>
                
                <button 
                  type="submit" 
                  className="h-11 bg-[#947854] hover:bg-[#836947] text-white px-8 rounded-full text-[13px] font-bold shadow-sm transition-colors cursor-pointer"
                >
                  Submit Message Ticket
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
