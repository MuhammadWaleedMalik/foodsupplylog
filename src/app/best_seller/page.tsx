"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaShoppingCart, FaEnvelope, FaTelegram, FaFacebookMessenger, FaWhatsapp, FaPhone, FaInfoCircle, FaMapPin, FaFacebookSquare } from "react-icons/fa";
import RouteGuard from "@/components/layout/RouteGuard";

// Best seller products extracted from the HTML
const bestSellerProducts = [
  {
    id: 1,
    name: "FROZEN SALMON BELLIES 2-4 CM",
    price: 2.60,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Salmon_bellies_2-4_2.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_bellies_2-4_cm-2/",
    category: "Salmon"
  },
  {
    id: 2,
    name: "FROZEN SALMON HEADS 500+",
    price: 1.30,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/Salmon_heads_500+_V-Cut_11.JPG",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_heads_500/",
    category: "Salmon"
  },
  {
    id: 3,
    name: "FROZEN PACIFIC SALMON PORTIONS (COHO SALMON)",
    price: 12.00,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/IMG-20240501-WA0002.jpg",
    link: "/en/catalog_uk/fish_and__by-products/frozen_pacific_salmon_portions_(coho_salmon)/",
    category: "Salmon"
  },
  {
    id: 4,
    name: "FROZEN PACIFIC SALMON FILLETS E-TRIM (COHO SALMON)",
    price: 12.00,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/Coho_fillets_E-Trim_2.jpg",
    link: "/en/catalog_uk/fish_and__by-products/frozen_pacific_salmon_fillets_e-trim_(coho_salmon)/",
    category: "Salmon"
  },
  {
    id: 5,
    name: "FROZEN PACIFIC SALMON FILLETS D-TRIM (COHO SALMON)",
    price: 11.00,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/Coho_fillets_D-Trim_2.jpg",
    link: "/en/catalog_uk/fish_and__by-products/frozen_pacific_salmon_fillets_d-trim_(coho_salmon)/",
    category: "Salmon"
  },
  {
    id: 6,
    name: "Cooper’s Beef Original Biltong 30g",
    price: 375.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/coopers_original_biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/cooper’s_beef_original_biltong_30g/",
    category: "Biltong"
  },
  {
    id: 7,
    name: "Lone Star Cooked Bacon",
    price: 78.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/Lone_Star_Bacon_image.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/lone_star_cooked_bacon/",
    category: "Bacon"
  },
  {
    id: 8,
    name: "Cooper’s Drywors",
    price: 460.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/WhatsApp_Image_2024-06-03_at_08.51.20_73ec51ce.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/cooper’s_drywors/",
    category: "Biltong"
  },
  {
    id: 9,
    name: "FROZEN SALMON BELLIES 3+ CM",
    price: 6.00,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Salmon_Bellies_3+_cm_1.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_bellies_3_cm-2/",
    category: "Salmon"
  },
  {
    id: 10,
    name: "Cooper’s Chilli Stix 200g",
    price: 540.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/WhatsApp_Image_2024-06-03_at_08.58.49_0395a036.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/cooper’s_chilli_stix_200g/",
    category: "Biltong"
  },
  {
    id: 11,
    name: "FROZEN SALMON BELLIES 1-3 CM",
    price: 2.20,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Salmon_bellies.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_bellies_1-3_cm-2/",
    category: "Salmon"
  },
  {
    id: 12,
    name: "Cooper’s Beef Original Biltong 250g",
    price: 460.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/0_coopers_original_biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/cooper’s_beef_original_biltong_250g/",
    category: "Biltong"
  },
  {
    id: 13,
    name: "FROZEN SALMON TRIMMINGS",
    price: 1.10,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Salmon_trimmings_4.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_trimmings/",
    category: "Salmon"
  },
  {
    id: 14,
    name: "Cooper’s Beef Garlic Biltong 30g",
    price: 375.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/Coopers_Garlic_Biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/cooper’s_beef_garlic_biltong_30g/",
    category: "Biltong"
  },
  {
    id: 15,
    name: "FROZEN SALMON FRAMES",
    price: 1.00,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/1_Salmon_Frames_1.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_frames-2/",
    category: "Salmon"
  },
  {
    id: 16,
    name: "Cooper’s Beef Garlic Biltong 250g",
    price: 460.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Coopers_Garlic_Biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/cooper’s_beef_garlic_biltong_250g/",
    category: "Biltong"
  },
  {
    id: 17,
    name: "FROZEN SALMON HEADS 400+",
    price: 1.10,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/2_Salmon_Heads_400+_1.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_heads_400-2/",
    category: "Salmon"
  },
  {
    id: 18,
    name: "Cooper’s Beef Chilli Biltong 30g",
    price: 375.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/Cooper’s_Chilli_Biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/cooper’s_beef_chilli_biltong_30g/",
    category: "Biltong"
  },
  {
    id: 19,
    name: "FROZEN SALMON BITS AND PIECES",
    price: 6.50,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Salmon_Bits_and_Pieces_4.JPG",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_bits_and_pieces-2/",
    category: "Salmon"
  },
  {
    id: 20,
    name: "Cooper’s Beef Chilli Biltong 250g",
    price: 460.00,
    unit: "box",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Cooper’s_Chilli_Biltong_copy.jpg",
    link: "/en/catalog_uk/biltong_&_bacon/cooper’s_beef_chilli_biltong_250g/",
    category: "Biltong"
  },
  {
    id: 21,
    name: "FROZEN SALMON MINCE",
    price: 1.25,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/Salmon_Mince_1.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_mince/",
    category: "Salmon"
  },
  {
    id: 22,
    name: "FROZEN SALMON CUBES",
    price: 15.50,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/Afbeelding_van_WhatsApp_op_2023-08-29_om_15.10.17.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_cubes/",
    category: "Salmon"
  },
  {
    id: 23,
    name: "FROZEN SALMON OFF-CUTS",
    price: 2.00,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/Salmon_Offcuts_1.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_off-cuts/",
    category: "Salmon"
  },
  {
    id: 24,
    name: "FROZEN SALMON TRIMMINGS F-GRADE SMOKED",
    price: 6.10,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Smoked_Salmon_Trimming_F_bagged_5.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_trimmings_f-grade_smoked-2/",
    category: "Salmon"
  },
  {
    id: 25,
    name: "FROZEN SALMON TRIMMINGS A-GRADE SMOKED",
    price: 16.50,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/0_Smoked_Salmon_Trimmings_''A''_2.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_trimmings_a-grade_smoked-2/",
    category: "Salmon"
  },
  {
    id: 26,
    name: "FROZEN SALMON SCRAPED MEAT",
    price: 8.05,
    unit: "kilo",
    image: "https://carnetrade.co.uk/uploads/thumb/Salmon_Scrape_Meat_3.jpg",
    link: "/en/catalog_uk/fish_and__by-products/salmon_by-products/frozen_salmon_scraped_meat/",
    category: "Salmon"
  }
];

export default function BestSellerPage() {
  const [selectedCurrency, setSelectedCurrency] = useState("3");
  const [basketCount, setBasketCount] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("basket");
    if (stored) {
      const basket = JSON.parse(stored);
      const total = basket.reduce((sum: number, item: any) => sum + (item.quantity || 0), 0);
      setBasketCount(total);
    }
  }, []);

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCurrency(e.target.value);
    // In a real app, you would convert prices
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
    
    
        {/* Main Best Seller Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold">Best seller</h1>
            <h2 className="text-2xl font-bold text-gray-600 mt-2">GREAT VARIETY OF CHOICES TO MEET YOUR DEMAND</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {bestSellerProducts.map((product) => (
              <div key={product.id} className="border rounded-lg p-4 hover:shadow-lg transition">
                <Link href={product.link}>
                  <img src={product.image} alt={product.name} className="w-full h-48 object-contain mb-4" />
                  <h3 className="font-semibold text-center mb-2">{product.name}</h3>
                </Link>
                <div className="text-center text-gold-600 font-bold text-lg mb-2">
                  {getPriceDisplay(product.price)} <span className="text-sm font-normal text-gray-500">/ {product.unit}</span>
                </div>
             
              </div>
            ))}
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