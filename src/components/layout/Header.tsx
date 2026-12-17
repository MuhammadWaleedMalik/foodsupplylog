// src/components/layout/Header.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  FaTelegramPlane, 
  FaFacebookMessenger, 
  FaWhatsapp, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaShoppingCart,
  FaChevronDown,
  FaUser,
  FaSignOutAlt,
  FaLock
} from "react-icons/fa";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { name: "Export Catalogue", href: "/export_catalogue" },
  { name: "Pricing", href: "/pricing" },
  { name: "For UK Customers", href: "/for_uk_customers" },
  { name: "Vacancies", href: "/vacancies" },
  { name: "Buy Online", href: "/buy_online" },
  { name: "Special Offers", href: "/special_offers" },
  { name: "Best seller", href: "/best_seller" },
  { name: "Certification", href: "/certification" },
  { name: "Company", href: "/company" },
  { name: "Get in touch", href: "/get_in_touch" },
];

export default function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [basketCount, setBasketCount] = useState(0);

  const [contactInfo, setContactInfo] = useState({
    email: "contact@foodsupplylog.invalid",
    phone: "+44 7448 651300"
  });

  // Fetch website main contact info dynamically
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
        console.error("Failed to load header settings:", err);
      }
    };
    fetchSettings();
    
    // Poll settings every 10 seconds to sync changes from Admin dashboard live
    const interval = setInterval(fetchSettings, 10000);
    return () => clearInterval(interval);
  }, []);

  // Monitor simple local basket count if the user adds items in the Buy Online portal
  useEffect(() => {
    const checkBasket = () => {
      try {
        const stored = localStorage.getItem("foodsupplylog_basket");
        if (stored) {
          const parsed = JSON.parse(stored);
          setBasketCount(parsed.reduce((acc: number, item: any) => acc + item.qty, 0));
        } else {
          setBasketCount(0);
        }
      } catch (e) {
        setBasketCount(0);
      }
    };
    checkBasket();
    window.addEventListener("storage", checkBasket);
    const interval = setInterval(checkBasket, 1000); // Poll for fast state reactivity
    return () => {
      window.removeEventListener("storage", checkBasket);
      clearInterval(interval);
    };
  }, []);

  const cleanPhoneForTel = contactInfo.phone.replace(/\s+/g, "");
  const cleanPhoneForWa = contactInfo.phone.replace(/[^0-9]/g, "");

  return (
    <header className="relative w-full bg-white z-50 select-none border-b border-stone-100 shadow-sm">
      
      {/* 1. TOP ROW: BRANDING, CONTACTS, SOCIALS & AUTH / BASKET */}
      <div className="container mx-auto px-4 lg:px-8 py-5 flex items-center justify-between">
        
        {/* BRAND LOGO: Clone of CARNE TRADE with FOOD SUPPLY LOG */}
        <Link href="/" className="group flex items-center">
          <div className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              {/* FOOD */}
              <span className="text-[25px] md:text-[28px] font-black tracking-tight leading-none text-black uppercase font-sans">
                FOOD
              </span>
              
              {/* Balance Scale Graphics matching target logo */}
              <div className="flex items-center gap-1.5 w-full justify-center mt-1">
                <div className="h-[1.5px] bg-stone-300 w-4"></div>
                <svg className="w-4 h-3.5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 3v18M6 7h12M6 7l-2 6h4l-2-6M18 7l-2 6h4l-2-6M4 21h16" />
                </svg>
                <div className="h-[1.5px] bg-stone-300 w-4"></div>
              </div>
            </div>
            
            {/* SUPPLY LOG */}
            <span className="text-[25px] md:text-[28px] font-black tracking-tight leading-none text-black uppercase font-sans">
              SUPPLY LOG
            </span>
          </div>
        </Link>

        {/* MIDDLE SECTION: CONTACT STACK + SOCIAL CIRCLES (Desktop Only) */}
        <div className="hidden lg:flex items-start gap-8 xl:gap-12">
          
          {/* Vertical Stack: Mail, Phone, Currency */}
          <div className="flex flex-col text-[12px] font-bold text-stone-600 gap-1.5">
            
            {/* Mail */}
            <a 
              href={`mailto:${contactInfo.email}`} 
              className="flex items-center gap-2.5 hover:text-[#947854] transition-colors leading-none"
            >
              <FaEnvelope className="text-[13px] text-black" />
              <span>{contactInfo.email}</span>
            </a>
            
            {/* Phone */}
            <a 
              href={`tel:${cleanPhoneForTel}`} 
              className="flex items-center gap-2.5 hover:text-[#947854] transition-colors leading-none"
            >
              <FaPhoneAlt className="text-[12px] text-black" />
              <span>{contactInfo.phone}</span>
            </a>

            {/* Currency Dropdown in Gold */}
            <div className="relative flex items-center gap-1.5 cursor-pointer leading-none">
              <span className="text-stone-500">CURRENCY :</span>
              <button 
                onClick={() => setCurrencyOpen(!currencyOpen)}
                className="text-[#947854] font-black flex items-center gap-1 hover:opacity-80 transition-opacity uppercase"
              >
                £ GBP <FaChevronDown className="text-[9px]" />
              </button>

              <AnimatePresence>
                {currencyOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-5 left-16 bg-white border border-[#e7e5e4] shadow-md rounded-xl py-1.5 w-24 z-50"
                  >
                    <button onClick={() => setCurrencyOpen(false)} className="block w-full text-left px-3 py-1 hover:bg-[#f5f5f4] hover:text-[#947854] font-bold text-[11px]">£ GBP</button>
                    <button onClick={() => setCurrencyOpen(false)} className="block w-full text-left px-3 py-1 hover:bg-[#f5f5f4] hover:text-[#947854] font-bold text-[11px]">$ USD</button>
                    <button onClick={() => setCurrencyOpen(false)} className="block w-full text-left px-3 py-1 hover:bg-[#f5f5f4] hover:text-[#947854] font-bold text-[11px]">€ EUR</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Social Icons row (Lined up horizontally with the email line) */}
          <div className="flex items-center gap-2 pt-0.5">
            <a 
              href="https://t.me/foodsupplylog" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-7 h-7 rounded-full bg-black text-white hover:bg-[#947854] transition-colors duration-200"
              aria-label="Telegram"
            >
              <FaTelegramPlane className="text-[13px]" />
            </a>
            <a 
              href="https://m.me/foodsupplylog" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-7 h-7 rounded-full bg-black text-white hover:bg-[#947854] transition-colors duration-200"
              aria-label="Messenger"
            >
              <FaFacebookMessenger className="text-[12px]" />
            </a>
            <a 
              href={`https://wa.me/${cleanPhoneForWa}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-7 h-7 rounded-full bg-black text-white hover:bg-[#947854] transition-colors duration-200"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="text-[13px]" />
            </a>
            <a 
              href={`mailto:${contactInfo.email}`} 
              className="flex items-center justify-center w-7 h-7 rounded-full bg-black text-white hover:bg-[#947854] transition-colors duration-200"
              aria-label="Email"
            >
              <FaEnvelope className="text-[12px]" />
            </a>
          </div>

        </div>

        {/* RIGHT SECTION: AUTH STATE, GOLD OVAL BASKET BUTTON & MOBILE TOGGLE */}
        <div className="flex items-center gap-4">
          
          {/* Desktop Authentication Integration */}
          <div className="hidden lg:flex items-center gap-3.5 pr-2 border-r border-[#e7e5e4]">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end">
                  <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Account</span>
                  <span className="text-[13px] font-black text-stone-900 flex items-center gap-1.5 leading-none">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    {user.name}
                  </span>
                </div>
                
                {user.role === "admin" ? (
                  <Link 
                    href="/admin" 
                    className="h-8 px-4 border border-[#947854] text-[#947854] text-[11px] font-black uppercase tracking-wider rounded-full hover:bg-[#947854] hover:text-white flex items-center justify-center transition-all shadow-sm"
                  >
                    Control Panel
                  </Link>
                ) : (
                  user.subscription && user.subscription.plan && user.subscription.active && (
                    <span className="bg-[#947854]/10 text-[#947854] border border-[#947854]/20 text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase">
                      👑 {user.subscription.plan}
                    </span>
                  )
                )}

                <button 
                  onClick={logout}
                  className="h-8 w-8 rounded-full border border-stone-200 text-stone-600 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50/50 flex items-center justify-center transition-all cursor-pointer"
                  title="Secure Logout"
                >
                  <FaSignOutAlt className="text-[12px]" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3.5">
                <Link 
                  href="/login" 
                  className="text-[12.5px] font-bold text-stone-600 hover:text-black transition-colors"
                >
                  Sign In
                </Link>
                <Link 
                  href="/register" 
                  className="h-8.5 px-4.5 bg-[#947854] hover:bg-[#836947] text-white text-[12px] font-bold uppercase tracking-wider rounded-full shadow-sm flex items-center justify-center transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Oval Basket Button: Basket [cart icon] | [count] */}
          <Link 
            href="/buy_online" 
            className="flex items-center gap-3.5 bg-[#947854] hover:bg-[#836947] transition-colors duration-300 rounded-full px-5 py-2 md:px-6 md:py-2.5 text-white shadow-sm"
          >
            <span className="text-[13px] md:text-[14px] font-bold">Basket</span>
            <FaShoppingCart className="text-[13px] md:text-[14px]" />
            <span className="text-white/40 font-light text-[14px] leading-none">|</span>
            {basketCount > 0 ? (
              <span className="text-white text-[13px] font-black">{basketCount}</span>
            ) : (
              <span className="w-1"></span>
            )}
          </Link>

          {/* Mobile Hamburg Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-black hover:text-[#947854] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

        </div>

      </div>

      {/* 2. BOTTOM ROW: NAVIGATION & NEWSLETTER (Desktop Only) */}
      <div className="border-t border-[#e7e5e4] border-b border-[#e7e5e4] hidden lg:block bg-white">
        <div className="container mx-auto px-4 lg:px-8 py-3.5 flex items-center justify-between">
          
          {/* Horizontal Nav Links */}
          <nav className="flex items-center gap-x-5 xl:gap-x-7">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`text-[13.5px] font-bold tracking-wide hover:text-[#947854] transition-colors duration-200 ${
                    active ? "text-[#947854]" : "text-black"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Newsletter Subscribe right element */}
          <div className="flex items-center gap-4 pl-4">
            <span className="text-[12px] font-black tracking-wider text-black font-sans">
              FOR UP TO DATE OFFERS
            </span>
            <Link 
              href="/pricing"
              className="inline-flex h-9 items-center justify-center rounded-full border border-[#947854] text-[#947854] px-6 text-[13px] font-bold hover:bg-[#947854] hover:text-white transition-colors duration-300"
            >
              Subscribe
            </Link>
          </div>

        </div>
      </div>

      {/* 3. MOBILE MENU DRAWER OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-white border-t border-[#e7e5e4] shadow-inner overflow-hidden absolute top-full left-0 z-40"
          >
            <div className="px-4 py-6 space-y-6">
              
              {/* Mobile Auth Actions */}
              <div className="border-b border-stone-100 pb-4">
                {user ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-stone-400 font-bold uppercase block">Accredited Partner</span>
                      <span className="text-[14px] font-black text-stone-900">{user.name}</span>
                    </div>
                    <div className="flex gap-2">
                      {user.role === "admin" && (
                        <Link 
                          href="/admin" 
                          onClick={() => setMobileMenuOpen(false)}
                          className="h-8 px-3.5 bg-stone-900 text-white rounded-full text-[11px] font-bold flex items-center justify-center"
                        >
                          Admin
                        </Link>
                      )}
                      <button 
                        onClick={() => {
                          logout();
                          setMobileMenuOpen(false);
                        }}
                        className="h-8 px-3.5 border border-rose-200 text-rose-600 rounded-full text-[11px] font-bold flex items-center justify-center cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link 
                      href="/login" 
                      onClick={() => setMobileMenuOpen(false)}
                      className="h-10 border border-stone-200 rounded-xl text-[13px] font-bold flex items-center justify-center text-black"
                    >
                      Sign In
                    </Link>
                    <Link 
                      href="/register" 
                      onClick={() => setMobileMenuOpen(false)}
                      className="h-10 bg-[#947854] text-white rounded-xl text-[13px] font-bold flex items-center justify-center"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Contacts */}
              <div className="flex flex-col gap-2.5 text-[12px] font-bold text-stone-600 border-b border-stone-100 pb-4">
                <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2">
                  <FaEnvelope className="text-black" /> {contactInfo.email}
                </a>
                <a href={`tel:${cleanPhoneForTel}`} className="flex items-center gap-2">
                  <FaPhoneAlt className="text-black" /> {contactInfo.phone}
                </a>
                <div className="flex items-center gap-1.5">
                  <span className="text-stone-500">CURRENCY :</span>
                  <span className="text-[#947854] font-black">£ GBP</span>
                </div>
              </div>

              {/* Mobile Nav Links */}
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-[14px] font-bold text-black hover:text-[#947854] py-0.5 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              
              {/* Mobile Offer & Subscription */}
              <div className="pt-4 border-t border-[#e7e5e4] flex flex-col gap-3">
                <p className="text-[12px] font-black text-black tracking-wider text-center">
                  FOR UP TO DATE OFFERS
                </p>
                <Link 
                  href="/pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex h-10 items-center justify-center rounded-full border border-[#947854] text-[#947854] text-[13px] font-bold hover:bg-[#947854] hover:text-white transition-all shadow-sm"
                >
                  Subscribe
                </Link>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
