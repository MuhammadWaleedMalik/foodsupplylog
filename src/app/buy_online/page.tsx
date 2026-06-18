"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaShoppingCart, FaEnvelope, FaTelegram, FaFacebookMessenger, FaWhatsapp, FaPhone, FaInfoCircle, FaMapPin, FaFacebookSquare } from "react-icons/fa";
import RouteGuard from "@/components/layout/RouteGuard";

// Mock product data for Buy Online page
const products = [
  {
    id: 1,
    name: "Frozen Salmon Bellies 2-4 cm",
    price: 2.60,
    unit: "kilo",
    image: "/uploads/thumb/0_Salmon_bellies_2-4_2.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_BELLIES_2-4_CM-2/",
    category: "Salmon By-Products"
  },
  {
    id: 2,
    name: "Frozen Salmon Bellies 3+ cm",
    price: 6.00,
    unit: "kilo",
    image: "/uploads/thumb/0_Salmon_Bellies_3+_cm_1.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_BELLIES_3_CM-2/",
    category: "Salmon By-Products"
  },
  {
    id: 3,
    name: "Frozen Salmon Bellies 1-3 cm",
    price: 2.20,
    unit: "kilo",
    image: "/uploads/thumb/0_Salmon_bellies.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_BELLIES_1-3_CM-2/",
    category: "Salmon By-Products"
  },
  {
    id: 4,
    name: "Frozen Salmon Trimmings",
    price: 1.10,
    unit: "kilo",
    image: "/uploads/thumb/0_Salmon_trimmings_4.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_TRIMMINGS/",
    category: "Salmon By-Products"
  },
  {
    id: 5,
    name: "Frozen Salmon Frames",
    price: 1.00,
    unit: "kilo",
    image: "/uploads/thumb/1_Salmon_Frames_1.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_FRAMES-2/",
    category: "Salmon By-Products"
  },
  {
    id: 6,
    name: "Frozen Salmon Heads 400+",
    price: 1.10,
    unit: "kilo",
    image: "/uploads/thumb/2_Salmon_Heads_400+_1.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_HEADS_400-2/",
    category: "Salmon By-Products"
  },
  {
    id: 7,
    name: "Frozen Salmon Bits and Pieces",
    price: 6.50,
    unit: "kilo",
    image: "/uploads/thumb/0_Salmon_Bits_and_Pieces_4.JPG",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_BITS_AND_PIECES-2/",
    category: "Salmon By-Products"
  },
  {
    id: 8,
    name: "Frozen Salmon Mince",
    price: 1.25,
    unit: "kilo",
    image: "/uploads/thumb/Salmon_Mince_1.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_MINCE/",
    category: "Salmon By-Products"
  },
  {
    id: 9,
    name: "Frozen Salmon Cubes",
    price: 15.50,
    unit: "kilo",
    image: "/uploads/thumb/Afbeelding_van_WhatsApp_op_2023-08-29_om_15.10.17.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_CUBES/",
    category: "Salmon By-Products"
  },
  {
    id: 10,
    name: "Frozen Salmon Off-Cuts",
    price: 2.00,
    unit: "kilo",
    image: "/uploads/thumb/Salmon_Offcuts_1.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_OFF-CUTS/",
    category: "Salmon By-Products"
  },
  {
    id: 11,
    name: "Frozen Salmon Trimmings F-Grade Smoked",
    price: 6.10,
    unit: "kilo",
    image: "/uploads/thumb/0_Smoked_Salmon_Trimming_F_bagged_5.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_TRIMMINGS_F-GRADE_SMOKED-2/",
    category: "Salmon By-Products"
  },
  {
    id: 12,
    name: "Frozen Salmon Trimmings A-Grade Smoked",
    price: 16.50,
    unit: "kilo",
    image: "/uploads/thumb/0_Smoked_Salmon_Trimmings_'A'_2.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_TRIMMINGS_A-GRADE_SMOKED-2/",
    category: "Salmon By-Products"
  },
  {
    id: 13,
    name: "Frozen Salmon Scraped Meat",
    price: 8.05,
    unit: "kilo",
    image: "/uploads/thumb/Salmon_Scrape_Meat_3.jpg",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_SCRAPED_MEAT/",
    category: "Salmon By-Products"
  },
  {
    id: 14,
    name: "Frozen Salmon Heads 500+",
    price: 1.30,
    unit: "kilo",
    image: "/uploads/thumb/Salmon_heads_500+_V-Cut_11.JPG",
    link: "/en/catalog/fish_and__by-products/salmon_by-products/FROZEN_SALMON_HEADS_500/",
    category: "Salmon By-Products"
  },
  {
    id: 15,
    name: "Frozen Pacific Salmon Portions (Coho)",
    price: 12.00,
    unit: "kilo",
    image: "/uploads/thumb/IMG-20240501-WA0002.jpg",
    link: "/en/catalog/fish_and__by-products/FROZEN_PACIFIC_SALMON_PORTIONS_(COHO_SALMON)/",
    category: "Salmon"
  },
  {
    id: 16,
    name: "Frozen Pacific Salmon Fillets E-Trim (Coho)",
    price: 12.00,
    unit: "kilo",
    image: "/uploads/thumb/Coho_fillets_E-Trim_2.jpg",
    link: "/en/catalog/fish_and__by-products/FROZEN_PACIFIC_SALMON_FILLETS_E-TRIM_(COHO_SALMON)/",
    category: "Salmon"
  },
  {
    id: 17,
    name: "Frozen Pacific Salmon Fillets D-Trim (Coho)",
    price: 11.00,
    unit: "kilo",
    image: "/uploads/thumb/Coho_fillets_D-Trim_2.jpg",
    link: "/en/catalog/fish_and__by-products/FROZEN_PACIFIC_SALMON_FILLETS_D-TRIM_(COHO_SALMON)/",
    category: "Salmon"
  },
  {
    id: 18,
    name: "Cooper’s Beef Original Biltong 30g",
    price: 375.00,
    unit: "box",
    image: "/uploads/thumb/coopers_original_biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Original_Biltong_30g/",
    category: "Biltong"
  },
  {
    id: 19,
    name: "Cooper’s Beef Original Biltong 250g",
    price: 460.00,
    unit: "box",
    image: "/uploads/thumb/0_coopers_original_biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Original_Biltong_250g/",
    category: "Biltong"
  },
  {
    id: 20,
    name: "Cooper’s Beef Garlic Biltong 30g",
    price: 375.00,
    unit: "box",
    image: "/uploads/thumb/Coopers_Garlic_Biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Garlic_Biltong_30g/",
    category: "Biltong"
  }
];

export default function BuyOnlinePage() {
  const [selectedCurrency, setSelectedCurrency] = useState("3");
  const [basketCount, setBasketCount] = useState(0);
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    // Load basket from localStorage
    const stored = localStorage.getItem("foodsupplylog_basket");
    if (stored) {
      const basket = JSON.parse(stored);
      const total = basket.reduce((sum: number, item: any) => sum + (item.qty || 0), 0);
      setBasketCount(total);
    }
  }, []);

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCurrency(e.target.value);
    // In a real app, you'd convert prices
  };

  const updateQuantity = (productId: number, delta: number) => {
    setQuantities(prev => {
      const current = prev[productId] || 1;
      const newQty = Math.max(1, current + delta);
      return { ...prev, [productId]: newQty };
    });
  };

  const addToCart = (product: typeof products[0]) => {
    const qty = quantities[product.id] || 1;
    const basket = JSON.parse(localStorage.getItem("foodsupplylog_basket") || "[]");
    const existingIndex = basket.findIndex((item: any) => item.id === product.id);
    if (existingIndex >= 0) {
      basket[existingIndex].qty += qty;
    } else {
      basket.push({ id: product.id, name: product.name, price: product.price, qty: qty, image: product.image });
    }
    localStorage.setItem("foodsupplylog_basket", JSON.stringify(basket));
    const newTotal = basket.reduce((sum: number, item: any) => sum + item.qty, 0);
    setBasketCount(newTotal);
    alert(`${product.name} added to basket!`);
  };

  const getPriceDisplay = (price: number) => {
    let symbol = "£";
    if (selectedCurrency === "1") symbol = "$";
    else if (selectedCurrency === "2") symbol = "€";
    else if (selectedCurrency === "4") symbol = "¥";
    return `${symbol}${price.toFixed(2)}`;
  };

  return (
    <RouteGuard>
      <div className="min-h-screen bg-white">


        {/* Main Buy Online Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold">Buy Online</h1>
            <h2 className="text-xl text-gray-600 mt-2">GREAT VARIETY OF CHOICES TO MEET YOUR DEMAND</h2>
          </div>
       
        </div>

        {/* Pre-footer */}
        <div className="bg-gray-100 py-8">
          <div className="container mx-auto px-4">
            <div className="flex justify-center gap-100">
              <div className="text-center"><img src="https://carnetrade.co.uk/img/ico/1.svg" alt="Invoicing" className="w-16 mx-auto mb-2" /><div>Invoicing</div></div>
              <div className="text-center"><img src="https://carnetrade.co.uk/img/ico/2.svg" alt="Bank card" className="w-16 mx-auto mb-2" /><div>Bank card</div></div>
              <div className="text-center"><img src="https://carnetrade.co.uk/img/ico/3.svg" alt="Phone payments" className="w-16 mx-auto mb-2" /><div>Phone payments</div></div>
            </div>
          </div>
        </div>



        <style jsx>{`
          .bg-gold-500 { background-color: #b8860b; }
          .bg-gold-600 { background-color: #a07608; }
          .text-gold-500 { color: #b8860b; }
          .hover\\:bg-gold-600:hover { background-color: #a07608; }
          .hover\\:text-gold-500:hover { color: #b8860b; }
        `}</style>
      </div>
    </RouteGuard>
  );
}