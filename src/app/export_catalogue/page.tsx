// src/app/export_catalogue/page.tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import Link from "next/link";
import { FaFilePdf, FaSearch, FaFilter } from "react-icons/fa";
import RouteGuard from "@/components/layout/RouteGuard";

const products = [
  { name: "Frozen Beef Chuck Roll", cat: "beef", origin: "South America", pack: "20kg Box", code: "BF-CR-01" },
  { name: "Frozen Beef Quarters (Fore/Hind)", cat: "beef", origin: "EU / UK", pack: "Hooked / Wrap", code: "BF-Q-02" },
  { name: "Frozen Pork Carcases", cat: "pork", origin: "EU / Germany", pack: "Stockinette", code: "PK-C-01" },
  { name: "Frozen Pork Collar Bone-in", cat: "pork", origin: "Canada", pack: "15kg Carton", code: "PK-CO-02" },
  { name: "Frozen Lamb Legs Double", cat: "lamb", origin: "New Zealand", pack: "I.W.P. 18kg", code: "LM-L-01" },
  { name: "Frozen Mutton Carcases", cat: "lamb", origin: "UK / Ireland", pack: "Stockinette", code: "MT-C-02" },
  { name: "Frozen Chicken Mid Joint Wings", cat: "poultry", origin: "Brazil", pack: "15kg Box", code: "PL-MJW-01" },
  { name: "Frozen Turkey Drumsticks", cat: "poultry", origin: "USA", pack: "20kg Carton", code: "PL-TDK-02" },
  { name: "Frozen Sunflower Oil Refined", cat: "oils", origin: "Ukraine / EU", pack: "1L/5L Bottle / Flexitank", code: "VO-SFO-01" },
  { name: "Extra Virgin Olive Oil", cat: "oils", origin: "Spain / Italy", pack: "1L Glass / IBC", code: "VO-EVO-02" },
  { name: "Whole Milk Powder 26%", cat: "dairy", origin: "New Zealand", pack: "25kg Bag", code: "DY-WMP-01" },
  { name: "Refined White Sugar ICUMSA 45", cat: "sugar", origin: "Brazil", pack: "50kg Polybag", code: "SG-IC-45" },
  { name: "Frozen Black Tiger Prawns", cat: "seafood", origin: "India / Vietnam", pack: "10x1kg Box", code: "SF-BTP-01" },
  { name: "Fresh Table Eggs Graded", cat: "eggs", origin: "EU / UK", pack: "360 Eggs Carton", code: "EG-F-01" },
];

function CatalogueContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams ? searchParams.get("cat") || "all" : "all";
  const [activeCat, setActiveCat] = useState(initialCat);
  const [search, setSearch] = useState("");

  const addToCart = (product: any) => {
    try {
      const basket = JSON.parse(localStorage.getItem("foodsupplylog_basket") || "[]");
      const existingIndex = basket.findIndex((item: any) => item.code === product.code);
      if (existingIndex >= 0) {
        basket[existingIndex].qty += 1;
      } else {
        basket.push({
          id: product.code,
          code: product.code,
          name: product.name,
          price: 450.00, // standard wholesale B2B price per unit/pack
          qty: 1,
          image: "https://carnetrade.co.uk/img/logo.svg"
        });
      }
      localStorage.setItem("foodsupplylog_basket", JSON.stringify(basket));
      // Trigger header sync
      window.dispatchEvent(new Event("storage"));
      alert(`Wholesale lot for ${product.name} (Code: ${product.code}) successfully added to B2B basket!`);
    } catch (e) {}
  };

  const filtered = products.filter(p => {
    const matchesCat = activeCat === "all" || p.cat === activeCat;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.origin.toLowerCase().includes(search.toLowerCase()) ||
                          p.code.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Page Title & Catalogue Download */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-[#e7e5e4] pb-8 mb-10">
          <div className="space-y-2">
            <span className="text-[12px] font-black tracking-[0.2em] text-[#947854] uppercase">EXPORT DIVISION</span>
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">EXPORT CATALOGUE</h1>
            <p className="text-gray-500 font-medium text-[14px]">
              Complete commodity specifications for bulk global delivery. Custom shipping terms (FOB, CIF, CFR) available on request.
            </p>
          </div>
          
          <button 
            onClick={() => alert("Downloading PDF catalogue...")}
            className="h-12 inline-flex items-center justify-center bg-[#947854] hover:bg-[#836947] transition-all rounded-full px-6 text-[13px] font-bold text-white shadow-sm gap-2"
          >
            <FaFilePdf /> Download Full PDF Specification Sheet
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <div className="bg-white border border-[#e7e5e4] rounded-2xl p-6 space-y-6 h-fit shadow-sm">
            <div className="flex items-center gap-2 text-[#947854] font-black uppercase text-[13px] border-b border-gray-100 pb-3">
              <FaFilter /> Category Filter
            </div>
            
            <div className="flex flex-col gap-1.5">
              {[
                { id: "all", label: "SHOW ALL COMMODITIES" },
                { id: "beef", label: "BEEF PRODUCTS" },
                { id: "pork", label: "PORK AND SOW" },
                { id: "lamb", label: "LAMB & MUTTON" },
                { id: "poultry", label: "POULTRY DIVISION" },
                { id: "oils", label: "VEGETABLE OILS" },
                { id: "dairy", label: "DAIRY RANGE" },
                { id: "sugar", label: "SUGAR COMMODITY" },
                { id: "seafood", label: "SEAFOOD & PRWNS" },
                { id: "eggs", label: "TABLE EGGS" },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={`h-10 text-left px-4 text-[12px] font-bold rounded-lg transition-colors ${
                    activeCat === cat.id 
                      ? "bg-[#947854]/10 text-[#947854] border-l-4 border-[#947854]" 
                      : "text-stone-600 hover:bg-[#f5f5f4] hover:text-[#947854]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main Table Grid */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Search Input */}
            <div className="relative">
              <input 
                type="text"
                placeholder="Search commodities by name, origin or code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-12 bg-white border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-12 pr-4 text-[14px] font-medium shadow-sm transition-colors"
              />
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 text-[15px]" />
            </div>

            {/* List */}
            {filtered.length === 0 ? (
              <div className="bg-white border border-[#e7e5e4] rounded-2xl p-12 text-center text-gray-500 font-medium">
                No matching commodities found. Please refine your filter.
              </div>
            ) : (
              <div className="bg-white border border-[#e7e5e4] rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="bg-[#f5f5f4] text-black font-black uppercase border-b border-[#e7e5e4]">
                        <th className="p-4 pl-6">Code</th>
                        <th className="p-4">Commodity Description</th>
                        <th className="p-4">Origin Region</th>
                        <th className="p-4">Wholesale Pack</th>
                        <th className="p-4 pr-6 text-right">Inquiry</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e7e5e4] font-medium text-stone-700">
                      {filtered.map(p => (
                        <tr key={p.code} className="hover:bg-gray-50 transition-colors">
                          <td className="p-4 pl-6 font-bold text-black">{p.code}</td>
                          <td className="p-4 font-bold text-stone-900">{p.name}</td>
                          <td className="p-4">{p.origin}</td>
                          <td className="p-4">{p.pack}</td>
                          <td className="p-4 pr-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => addToCart(p)}
                                className="inline-flex h-8 items-center justify-center rounded-full bg-[#947854] hover:bg-[#836947] text-white px-3 text-[11px] font-bold transition-colors cursor-pointer"
                              >
                                Add to Basket
                              </button>
                              <Link 
                                href="/get_in_touch" 
                                className="inline-flex h-8 items-center justify-center rounded-full border border-stone-200 text-stone-600 hover:text-black hover:border-black px-3.5 text-[11px] font-bold transition-colors"
                              >
                                Request
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Quality Standard Note */}
            <div className="bg-white border border-[#e7e5e4] rounded-2xl p-6 space-y-3 shadow-sm">
              <h3 className="font-black uppercase text-[13px] text-[#947854]">✔ PREFERENTIAL CUSTOMS COMPLIANCE</h3>
              <p className="text-[12px] text-gray-500 leading-relaxed font-medium">
                All commodities listed above are accompanied by United Kingdom or Arab-British Certificates of Origin and EUR1 certificates to secure duty-free or preferential tariff imports inside receiving territories.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default function ExportCatalogue() {
  return (
    <RouteGuard>
      <Suspense fallback={
        <div className="w-full min-h-screen flex items-center justify-center bg-[#fcfbf9] text-[#947854] font-bold">
          Loading Catalogue...
        </div>
      }>
        <CatalogueContent />
      </Suspense>
    </RouteGuard>
  );
}
