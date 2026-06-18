// src/app/sitemap/page.tsx
"use client";

import Link from "next/link";
import { FaSitemap, FaChevronRight } from "react-icons/fa";

const sitemapLinks = [
  {
    title: "PRIMARY NAVIGATION",
    links: [
      { name: "Home Dashboard", href: "/" },
      { name: "Export Catalogue", href: "/export_catalogue" },
      { name: "For UK Customers", href: "/for_uk_customers" },
      { name: "Vacancies Desk", href: "/vacancies" },
      { name: "Buy Online Portal", href: "/buy_online" },
      { name: "Special Offers", href: "/special_offers" },
      { name: "Best Sellers", href: "/best_seller" },
      { name: "Quality Certifications", href: "/certification" },
      { name: "The Company Profile", href: "/company" },
      { name: "Get In Touch", href: "/get_in_touch" }
    ]
  },
  {
    title: "COMPLIANCE & UTILITIES",
    links: [
      { name: "Data Protection (GDPR)", href: "/data_protection" },
      { name: "Cookie Usage Policy", href: "/cookie_policy" },
      { name: "Terms & Conditions", href: "/terms_and_conditions" },
      { name: "Returns & Refund Claims", href: "/returns_and_refunds" },
      { name: "Cold Chain Logistics", href: "/logistics" },
      { name: "Operations Markets", href: "/operations_markets" },
      { name: "Site Index Map", href: "/sitemap" }
    ]
  },
  {
    title: "MEMBER LOGIN",
    links: [
      { name: "Account Login", href: "/login" },
      { name: "Account Registration", href: "/register" }
    ]
  }
];

export default function Sitemap() {
  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Title */}
        <div className="flex items-center gap-3 border-b border-[#e7e5e4] pb-6 mb-12">
          <FaSitemap className="text-3xl text-[#947854]" />
          <div className="space-y-1">
            <span className="text-[12px] font-black tracking-[0.2em] text-[#947854] uppercase">SITE MAP INDEX</span>
            <h1 className="text-3xl font-black uppercase tracking-tight leading-none">FOOD SUPPLY LOG SITEMAP</h1>
          </div>
        </div>

        {/* Directory Map */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sitemapLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h2 className="text-[13px] font-black tracking-wider text-black border-b border-[#e7e5e4] pb-2 uppercase">
                {section.title}
              </h2>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="flex items-center gap-1.5 text-[12px] font-semibold text-stone-600 hover:text-[#947854] transition-colors py-0.5"
                    >
                      <FaChevronRight className="text-[8px] opacity-40" />
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
