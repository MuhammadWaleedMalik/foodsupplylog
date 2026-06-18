"use client";

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import RouteGuard from "@/components/layout/RouteGuard";

const SpecialOffersPage = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [modalEmail, setModalEmail] = useState('');
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [currency, setCurrency] = useState('3'); // GBP default

  // Product data from the HTML
  const products = [
    {
      id: 1,
      name: "Cooper’s Beef Original Biltong 30g",
      price: "375",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/coopers_original_biltong_copy.jpg",
      slug: "coopers-beef-original-biltong-30g",
      category: "biltong_bacon"
    },
    {
      id: 2,
      name: "Lone Star Cooked Bacon",
      price: "78",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/Lone_Star_Bacon_image.jpg",
      slug: "lone-star-cooked-bacon",
      category: "biltong_bacon"
    },
    {
      id: 3,
      name: "Cooper’s Drywors",
      price: "460",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/WhatsApp_Image_2024-06-03_at_08.51.20_73ec51ce.jpg",
      slug: "coopers-drywors",
      category: "biltong_bacon"
    },
    {
      id: 4,
      name: "Cooper’s Chilli Stix 200g",
      price: "540",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/WhatsApp_Image_2024-06-03_at_08.58.49_0395a036.jpg",
      slug: "coopers-chilli-stix-200g",
      category: "biltong_bacon"
    },
    {
      id: 5,
      name: "Cooper’s Beef Original Biltong 250g",
      price: "460",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/0_coopers_original_biltong_copy.jpg",
      slug: "coopers-beef-original-biltong-250g",
      category: "biltong_bacon"
    },
    {
      id: 6,
      name: "Cooper’s Beef Garlic Biltong 30g",
      price: "375",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/Coopers_Garlic_Biltong_copy.jpg",
      slug: "coopers-beef-garlic-biltong-30g",
      category: "biltong_bacon"
    },
    {
      id: 7,
      name: "Cooper’s Beef Garlic Biltong 250g",
      price: "460",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/0_Coopers_Garlic_Biltong_copy.jpg",
      slug: "coopers-beef-garlic-biltong-250g",
      category: "biltong_bacon"
    },
    {
      id: 8,
      name: "Cooper’s Beef Chilli Biltong 30g",
      price: "375",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/Cooper’s_Chilli_Biltong_copy.jpg",
      slug: "coopers-beef-chilli-biltong-30g",
      category: "biltong_bacon"
    },
    {
      id: 9,
      name: "Cooper’s Beef Chilli Biltong 250g",
      price: "460",
      unit: "£/ box",
      image: "https://carnetrade.co.uk/uploads/thumb/0_Cooper’s_Chilli_Biltong_copy.jpg",
      slug: "coopers-beef-chilli-biltong-250g",
      category: "biltong_bacon"
    }
  ];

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
    <RouteGuard>
      <>
     
     
        <div className="page" id="top">
  
  
          {/* Catalogue / Special Offers Section */}
          <div className="cataglogue py-12">
            <div className="container mx-auto px-4">
              <div className="title-wrap text-center mb-12">
                <h1 className="text-4xl font-bold mb-2">Special Offers</h1>
                <h2 className="text-xl text-gray-600">GREAT VARIETY OF CHOICES TO MEET YOUR DEMAND</h2>
              </div>
  
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Link key={product.id} href={`/en/catalog_uk/${product.category}/${product.slug}/`} className="block group">
                    <div className="thumbnail bg-white border rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
                      <div className="thumb-list-img h-48 overflow-hidden bg-gray-100">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="caption p-4">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
                        <div className="price" style={{ color: '#8c7444', fontWeight: 600, fontSize: '30px', marginBottom: '10px' }}>
                          {product.price}
                          <span className="smaller text-sm ml-1">{product.unit}</span>
                        </div>
                        <span className="btn btn-xs btn-primary bg-amber-500 text-white px-3 py-1 rounded text-sm hover:bg-amber-600 inline-block">
                          More info
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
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
                    className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50"
                  >
                    Discuss potential interest in markets and in relevant products
                  </button>
                  <button 
                    onClick={() => window.open('https://forms.gle/JBP7S9PbU96jR8Ck8', '_blank')} 
                    className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50"
                  >
                    Quick subscription form specifying your preferred markets and products
                  </button>
                  <button 
                    onClick={() => { setShowSubscribeModal(false); setShowEmailModal(true); }} 
                    className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50"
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
        </div>
      </>
    </RouteGuard>
  );
};

export default SpecialOffersPage;