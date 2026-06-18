"use client";

import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

const categoryProducts: { [key: string]: any[] } = {
  beef: [
    { id: 101, name: "Frozen Beef Chuck Roll", price: 4.80, unit: "kilo", origin: "South America", pack: "20kg Box", image: "https://carnetrade.co.uk/uploads/44847_prod_1.svg" },
    { id: 102, name: "Frozen Beef Quarters (Fore/Hind)", price: 4.20, unit: "kilo", origin: "EU / UK", pack: "Hooked / Wrap", image: "https://carnetrade.co.uk/uploads/44847_prod_1.svg" },
    { id: 103, name: "Frozen Beef Trimmings 80/20", price: 3.50, unit: "kilo", origin: "EU / UK", pack: "25kg Carton", image: "https://carnetrade.co.uk/uploads/44847_prod_1.svg" }
  ],
  pork_and_sow: [
    { id: 201, name: "Frozen Pork Carcases", price: 2.10, unit: "kilo", origin: "EU / Germany", pack: "Stockinette", image: "https://carnetrade.co.uk/uploads/70233_prod_2.svg" },
    { id: 202, name: "Frozen Pork Collar Bone-in", price: 2.90, unit: "kilo", origin: "Canada", pack: "15kg Carton", image: "https://carnetrade.co.uk/uploads/70233_prod_2.svg" },
    { id: 203, name: "Frozen Pork Loins Boneless", price: 3.40, unit: "kilo", origin: "EU / Denmark", pack: "20kg Box", image: "https://carnetrade.co.uk/uploads/70233_prod_2.svg" }
  ],
  poultry: [
    { id: 301, name: "Frozen Chicken Mid Joint Wings", price: 2.45, unit: "kilo", origin: "Brazil", pack: "15kg Box", image: "https://carnetrade.co.uk/uploads/33785_prod_3.svg" },
    { id: 302, name: "Frozen Chicken Breast Fillet", price: 3.10, unit: "kilo", origin: "EU / Poland", pack: "10kg Box", image: "https://carnetrade.co.uk/uploads/33785_prod_3.svg" },
    { id: 303, name: "Frozen Turkey Drumsticks", price: 1.95, unit: "kilo", origin: "USA", pack: "20kg Carton", image: "https://carnetrade.co.uk/uploads/33785_prod_3.svg" }
  ],
  coffee: [
    { id: 401, name: "Arabica Coffee Beans Roast", price: 8.50, unit: "kilo", origin: "Brazil / Colombia", pack: "1kg Bag / 10kg Box", image: "https://carnetrade.co.uk/uploads/50041_сщаауу.svg" },
    { id: 402, name: "Robusta green Beans", price: 4.20, unit: "kilo", origin: "Vietnam", pack: "60kg Jute Bag", image: "https://carnetrade.co.uk/uploads/50041_сщаауу.svg" },
    { id: 403, name: "Instant Spray-Dried Coffee", price: 12.00, unit: "kilo", origin: "Ecuador", pack: "25kg Carton", image: "https://carnetrade.co.uk/uploads/50041_сщаауу.svg" }
  ],
  "fish_and__by-products": [
    { id: 501, name: "Frozen Salmon Bellies 2-4 cm", price: 2.60, unit: "kilo", origin: "Norway", pack: "I.W.P. 18kg", image: "https://carnetrade.co.uk/uploads/87824_fish.svg" },
    { id: 502, name: "Frozen Salmon Heads 500+", price: 1.30, unit: "kilo", origin: "Norway / Scotland", pack: "20kg Carton", image: "https://carnetrade.co.uk/uploads/87824_fish.svg" },
    { id: 503, name: "Frozen Pacific Salmon Portions", price: 12.00, unit: "kilo", origin: "Chile", pack: "10kg Box", image: "https://carnetrade.co.uk/uploads/87824_fish.svg" }
  ],
  table_eggs: [
    { id: 601, name: "Fresh Table Eggs Graded Class A", price: 24.50, unit: "case", origin: "EU / UK", pack: "360 Eggs Carton", image: "https://carnetrade.co.uk/uploads/80557_noun_eggs_356592.svg" },
    { id: 602, name: "Liquid Pasteurized Whole Egg", price: 2.20, unit: "kilo", origin: "EU", pack: "10kg Bag-in-Box", image: "https://carnetrade.co.uk/uploads/80557_noun_eggs_356592.svg" }
  ],
  "biltong_&_bacon": [
    { id: 701, name: "Cooper’s Beef Original Biltong 30g", price: 375.00, unit: "box", origin: "UK Production", pack: "Box of 50 packs", image: "/uploads/full/1_HIGH_PROTEIN_BILTONGS.jpg" },
    { id: 702, name: "Lone Star Cooked Bacon", price: 78.00, unit: "box", origin: "UK Production", pack: "10kg Case", image: "/uploads/full/1_HIGH_PROTEIN_BILTONGS.jpg" },
    { id: 703, name: "Cooper’s Drywors 250g", price: 460.00, unit: "box", origin: "UK Production", pack: "Box of 20 packs", image: "/uploads/full/1_HIGH_PROTEIN_BILTONGS.jpg" }
  ]
};

const ForUkCustomersPage = () => {
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [modalEmail, setModalEmail] = useState('');
  const [activeCategoryModal, setActiveCategoryModal] = useState<any | null>(null);

  // Category data from the HTML
  const categories = [
    { id: 1, name: "BEEF", slug: "beef", image: "https://carnetrade.co.uk/uploads/44847_prod_1.svg" },
    { id: 2, name: "PORK AND SOW", slug: "pork_and_sow", image: "https://carnetrade.co.uk/uploads/70233_prod_2.svg" },
    { id: 3, name: "POULTRY", slug: "poultry", image: "https://carnetrade.co.uk/uploads/33785_prod_3.svg" },
    { id: 4, name: "COFFEE", slug: "coffee", image: "https://carnetrade.co.uk/uploads/50041_сщаауу.svg" },
    { id: 5, name: "Fish and By-products", slug: "fish_and__by-products", image: "https://carnetrade.co.uk/uploads/87824_fish.svg" },
    { id: 6, name: "TABLE EGGS", slug: "table_eggs", image: "https://carnetrade.co.uk/uploads/80557_noun_eggs_356592.svg" },
    { id: 7, name: "BILTONG & BACON", slug: "biltong_&_bacon", image: "/uploads/full/1_HIGH_PROTEIN_BILTONGS.jpg" },
  ];

  const addToCart = (product: any) => {
    try {
      const basket = JSON.parse(localStorage.getItem("foodsupplylog_basket") || "[]");
      const existingIndex = basket.findIndex((item: any) => item.id === product.id);
      if (existingIndex >= 0) {
        basket[existingIndex].qty += 1;
      } else {
        basket.push({
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
          image: product.image
        });
      }
      localStorage.setItem("foodsupplylog_basket", JSON.stringify(basket));
      // Trigger header sync
      window.dispatchEvent(new Event("storage"));
      alert(`${product.name} successfully added to B2B basket!`);
    } catch (e) {}
  };

  const handleSubscribe = () => {
    console.log({ email, name, phone, selectedApps });
    setShowDetailModal(false);
    setEmail('');
    setName('');
    setPhone('');
    setSelectedApps([]);
  };

  const handleEmailSubscribe = () => {
    console.log({ modalEmail });
    setShowEmailModal(false);
    setModalEmail('');
  };

  const toggleAppSelection = (app: string) => {
    if (selectedApps.includes(app)) {
      setSelectedApps(selectedApps.filter(a => a !== app));
    } else {
      setSelectedApps([...selectedApps, app]);
    }
  };

  return (
    <>
      <Head>
        <title>For UK Customers | CARNE TRADE LLP</title>
        <meta name="description" content="Products for UK customers - GREAT VARIETY OF CHOICES TO MEET YOUR DEMAND. Beef, Pork, Poultry, Coffee, Fish, Eggs and more from CARNE TRADE LLP" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="page" id="top">
        {/* Catalogue / Products for UK Customers Section */}
        <div className="cataglogue py-12">
          <div className="container mx-auto px-4">
            <div className="title-wrap text-center mb-12">
              <h1 className="text-4xl font-bold mb-2">Products for UK customers</h1>
              <h2 className="text-xl text-gray-600">GREAT VARIETY OF CHOICES TO MEET YOUR DEMAND</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-6">
              {categories.map((category) => (
                <div key={category.id} className="cateogry-image text-center mb-6">
                  <button 
                    onClick={() => setActiveCategoryModal(category)}
                    className="block w-full text-center group cursor-pointer"
                  >
                    <div className="bg-white rounded-lg p-4 transition-all duration-300 hover:shadow-lg border border-[#e7e5e4] hover:border-[#947854]/40">
                      <img 
                        src={category.image} 
                        alt={category.name} 
                        className="w-full h-24 md:h-32 object-contain mx-auto mb-3 transition-transform duration-300 group-hover:scale-105"
                      />
                      <h3 className="text-xs md:text-sm font-semibold text-gray-800 group-hover:text-[#947854] transition-colors uppercase tracking-tight">
                        {category.name}
                      </h3>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subscribe Button Section (replacing the header's subscribe button since header is omitted) */}
        <div className="text-center py-6 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <span className="text-sm font-semibold">FOR UP TO DATE OFFERS</span>
              <button 
                onClick={() => setShowSubscribeModal(true)} 
                className="btn btn-gold-outline border-2 border-amber-500 text-amber-500 px-6 py-2 rounded-full hover:bg-amber-500 hover:text-white transition duration-300 font-semibold"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Prefooter - Payment Methods */}
        <div className="prefooter bg-gray-100 py-8 font-semibold">
          <div className="container mx-auto px-4 text-center">
            <div className="flex flex-wrap justify-center gap-100">
              <div className="text-center">
                <img width="70" src="https://carnetrade.co.uk/img/ico/1.svg" alt="Invoicing" className="mx-auto mb-2" />
                <span>Invoicing</span>
              </div>
              <div className="text-center">
                <img width="70" src="https://carnetrade.co.uk/img/ico/2.svg" alt="Bank card" className="mx-auto mb-2" />
                <span>Bank card</span>
              </div>
              <div className="text-center">
                <img width="70" src="https://carnetrade.co.uk/img/ico/3.svg" alt="Phone payments" className="mx-auto mb-2" />
                <span>Phone payments</span>
              </div>
            </div>
          </div>
        </div>

  
  
        {/* Subscribe Modal */}
        {showSubscribeModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Subscribe for new offers</h3>
                <button onClick={() => setShowSubscribeModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
              </div>
              <div className="space-y-3">
                <button 
                  onClick={() => { setShowSubscribeModal(false); setShowDetailModal(true); }} 
                  className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50 transition"
                >
                  Discuss potential interest in markets and in relevant products
                </button>
                <button 
                  onClick={() => window.open('https://forms.gle/JBP7S9PbU96jR8Ck8', '_blank')} 
                  className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50 transition"
                >
                  Quick subscription form specifying your preferred markets and products
                </button>
                <button 
                  onClick={() => { setShowSubscribeModal(false); setShowEmailModal(true); }} 
                  className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50 transition"
                >
                  Subscribe to all most up to date offers
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-4">Should you change your mind to either modify your options or to unsubscribe please notify us by clicking here.</p>
            </div>
          </div>
        )}

        {/* Detail Subscription Modal */}
        {showDetailModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex justify-end">
                <button onClick={() => setShowDetailModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
              </div>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                />
                <input 
                  type="tel" 
                  placeholder="Phone number" 
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                />
                <div className="space-y-2">
                  <p className="font-medium">I am on:</p>
                  <div className="flex flex-wrap gap-3">
                    {['Whatsapp', 'Viber', 'Facebook Messanger', 'WeChat'].map(app => (
                      <label key={app} className="flex items-center gap-2">
                        <input type="checkbox" value={app} checked={selectedApps.includes(app)} onChange={() => toggleAppSelection(app)} className="rounded" />
                        <span className="text-sm">{app}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  I confirm my agreement for using my personal data in accordance with Carnetrade's <a href="/en/data_protection/" className="text-amber-500">Data protection</a>.
                </p>
                <button onClick={handleSubscribe} className="w-full bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600 transition">Send</button>
                <button onClick={() => { setShowDetailModal(false); setShowSubscribeModal(true); }} className="w-full text-gray-500 text-sm py-2 hover:text-gray-700">back</button>
              </div>
            </div>
          </div>
        )}

        {/* Email Subscription Modal */}
        {showEmailModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Subscribe to receive all offers</h3>
                <button onClick={() => setShowEmailModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
              </div>
              <input 
                type="email" 
                placeholder="Please enter your e-mail" 
                className="w-full border rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-amber-500" 
                value={modalEmail}
                onChange={(e) => setModalEmail(e.target.value)}
              />
              <button onClick={handleEmailSubscribe} className="w-full bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600 transition">Subscribe now</button>
              <button onClick={() => { setShowEmailModal(false); setShowSubscribeModal(true); }} className="w-full text-gray-500 text-sm py-2 mt-2 hover:text-gray-700">back</button>
            </div>
          </div>
        )}
        {/* Category Products Modal */}
        {activeCategoryModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white border border-[#e7e5e4] rounded-3xl p-6 md:p-8 max-w-4xl w-full shadow-2xl relative max-h-[85vh] overflow-y-auto">
              
              {/* Close Button */}
              <button 
                onClick={() => setActiveCategoryModal(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-black text-2xl cursor-pointer"
              >
                &times;
              </button>

              <div className="space-y-1.5 mb-6 text-left">
                <span className="text-[10px] font-black tracking-widest text-[#947854] uppercase">UK CUSTOM COMMODITIES</span>
                <h2 className="text-xl md:text-2xl font-black uppercase text-stone-900">
                  {activeCategoryModal.name} DIVISION
                </h2>
                <p className="text-[12px] text-gray-500 font-medium leading-relaxed">
                  Select premium wholesale cargo lots below. Standard duty-paid cold dispatch routes active.
                </p>
              </div>

              {/* Products Table */}
              <div className="bg-white border border-[#e7e5e4] rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="bg-[#f5f5f4] text-black font-black uppercase border-b border-[#e7e5e4]">
                        <th className="p-4 pl-6">Commodity</th>
                        <th className="p-4">Origin</th>
                        <th className="p-4">Wholesale Pack</th>
                        <th className="p-4">B2B Price</th>
                        <th className="p-4 pr-6 text-right">Dispatch Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e7e5e4] font-medium text-stone-700">
                      {(categoryProducts[activeCategoryModal.slug] || []).map(p => (
                        <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                          <td className="p-4 pl-6 font-bold text-stone-900">{p.name}</td>
                          <td className="p-4">{p.origin}</td>
                          <td className="p-4">{p.pack}</td>
                          <td className="p-4 text-[#947854] font-bold">£{p.price.toFixed(2)} / {p.unit}</td>
                          <td className="p-4 pr-6 text-right">
                            <button
                              onClick={() => addToCart(p)}
                              className="inline-flex h-8 items-center justify-center rounded-full bg-[#947854] hover:bg-[#836947] text-white px-4 text-[11px] font-bold transition-colors cursor-pointer"
                            >
                              Add to Basket
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ForUkCustomersPage;