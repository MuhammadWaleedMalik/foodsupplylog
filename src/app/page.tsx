"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaShoppingCart, FaEnvelope, FaTelegram, FaFacebookMessenger, FaWhatsapp, FaPhone, FaInfoCircle, FaMapPin, FaFacebookSquare } from "react-icons/fa";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("3");
  const [basketCount, setBasketCount] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideInterval = useRef<NodeJS.Timeout | null>(null);
  const [showCookiePopup, setShowCookiePopup] = useState(false);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [showSubscribeForm1, setShowSubscribeForm1] = useState(false);
  const [showSubscribeForm3, setShowSubscribeForm3] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    company: "",
    subject: "",
  });
  const [subscribeForm, setSubscribeForm] = useState({
    email: "",
    name: "",
    phone: "",
    socCh: [] as string[],
  });

  // Slider images
  const sliderImages = [
    "https://carnetrade.co.uk/uploads/full/0_1.jpg",
    "https://carnetrade.co.uk/uploads/full/2.jpg",
    "https://carnetrade.co.uk/uploads/full/3.jpg",
  ];

  // Product categories
  const productCategories = [
    {
      id: "beef",
      name: "BEEF",
      img: "/uploads/44847_prod_1.svg",
      subcategories: ["BONELESS", "OFFALS", "TRIMMINGS", "BONE-IN"],
    },
    {
      id: "pork",
      name: "PORK AND SOW",
      img: "/uploads/70233_prod_2.svg",
      subcategories: ["BONE-IN", "BONELESS", "BELLIES", "OFFALS", "FATS", "TRIMMINGS", "SKINS", "MINCE"],
    },
    {
      id: "poultry",
      name: "POULTRY",
      img: "/uploads/33785_prod_3.svg",
      subcategories: ["CHICKEN", "DUCK", "GOOSE", "POUSSIN", "HEN", "QUAIL", "TURKEY"],
    },
    {
      id: "lamb",
      name: "LAMB & MUTTON",
      img: "/uploads/86227_prod_4.svg",
      subcategories: [],
    },
    {
      id: "horse",
      name: "HORSE MEAT",
      img: "/uploads/44387_prod_5.svg",
      subcategories: ["BONELESS", "OFFALS"],
    },
    {
      id: "veal",
      name: "VEAL",
      img: "/uploads/23326_prod_6.svg",
      subcategories: ["BONELESS", "OFFALS"],
    },
    {
      id: "coffee",
      name: "COFFEE",
      img: "/uploads/50041_сщаауу.svg",
      subcategories: ["SOLUBLE COFFEE"],
    },
    {
      id: "oils",
      name: "Vegetable Oils",
      img: "/uploads/96500_oil.svg",
      subcategories: [],
    },
    {
      id: "seafood",
      name: "SEAFOOD",
      img: "/uploads/35416_seafood.svg",
      subcategories: [],
    },
    {
      id: "fish",
      name: "Fish and By-products",
      img: "/uploads/87824_fish.svg",
      subcategories: ["Salmon By-Products"],
    },
    {
      id: "dairy",
      name: "DAIRY",
      img: "/uploads/34391_dairy.svg",
      subcategories: [],
    },
    {
      id: "eggs",
      name: "TABLE EGGS",
      img: "/uploads/80557_noun_eggs_356592.svg",
      subcategories: [],
    },
    {
      id: "sugar",
      name: "SUGAR",
      img: "/uploads/19998_80557_noun_eggs_356592.svg",
      subcategories: [],
    },
    {
      id: "biltong",
      name: "BILTONG & BACON",
      img: "/uploads/full/1_HIGH_PROTEIN_BILTONGS.jpg",
      subcategories: [],
    },
  ];

  // Special offers products
  const specialOffers = [
    {
      id: 1,
      name: "Cooper's Beef Original Biltong 30g",
      price: "375",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/coopers_original_biltong_copy.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Original_Biltong_30g/",
    },
    {
      id: 2,
      name: "Cooper's Beef Original Biltong 250g",
      price: "460",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/0_coopers_original_biltong_copy.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Original_Biltong_250g/",
    },
    {
      id: 3,
      name: "Cooper's Beef Garlic Biltong 30g",
      price: "375",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/Coopers_Garlic_Biltong_copy.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Garlic_Biltong_30g/",
    },
    {
      id: 4,
      name: "Cooper's Beef Garlic Biltong 250g",
      price: "460",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/0_Coopers_Garlic_Biltong_copy.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Garlic_Biltong_250g/",
    },
    {
      id: 5,
      name: "Cooper's Beef Chilli Biltong 30g",
      price: "375",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/Cooper’s_Chilli_Biltong_copy.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Chilli_Biltong_30g/",
    },
    {
      id: 6,
      name: "Cooper's Beef Chilli Biltong 250g",
      price: "460",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/0_Cooper’s_Chilli_Biltong_copy.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Beef_Chilli_Biltong_250g/",
    },
    {
      id: 7,
      name: "Cooper's Chilli Stix 200g",
      price: "540",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/WhatsApp_Image_2024-06-03_at_08.58.49_0395a036.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Chilli_Stix_200g/",
    },
    {
      id: 8,
      name: "Lone Star Cooked Bacon",
      price: "78",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/Lone_Star_Bacon_image.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Lone_Star_Cooked_Bacon/",
    },
    {
      id: 9,
      name: "Cooper's Drywors",
      price: "460",
      currency: "£",
      unit: "box",
      img: "/uploads/thumb/WhatsApp_Image_2024-06-03_at_08.51.20_73ec51ce.jpg",
      link: "/en/catalog_uk/biltong_&_bacon/Cooper’s_Drywors/",
    },
  ];

  // Auto-slider effect
  useEffect(() => {
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => {
      if (slideInterval.current) clearInterval(slideInterval.current);
    };
  }, [sliderImages.length]);

  // Check cookie consent
  useEffect(() => {
    const cookieConsent = document.cookie.includes("cookiePopup=true");
    if (!cookieConsent) {
      setShowCookiePopup(true);
    }
  }, []);

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCurrency(e.target.value);
    // In a real implementation, this would trigger a currency conversion API
  };

  const acceptCookies = () => {
    document.cookie = "cookiePopup=true; path=/; max-age=" + 60 * 60 * 24 * 500;
    setShowCookiePopup(false);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubscribeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      if (checked) {
        setSubscribeForm({ ...subscribeForm, socCh: [...subscribeForm.socCh, value] });
      } else {
        setSubscribeForm({ ...subscribeForm, socCh: subscribeForm.socCh.filter((item) => item !== value) });
      }
    } else {
      setSubscribeForm({ ...subscribeForm, [name]: value });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send the form data to an API
    alert("Thank you for your message. We will contact you shortly.");
    setFormData({ name: "", email: "", phone: "", message: "", company: "", subject: "" });
  };

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing. We will be in touch with you using your preferred means of communication.");
    setSubscribeForm({ email: "", name: "", phone: "", socCh: [] });
    setShowSubscribeForm1(false);
  };

  const handleSimpleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing to our newsletter.");
    setShowSubscribeForm3(false);
  };

  return (
    <div className="min-h-screen bg-white">



      {/* Image Slider */}
      <div className="relative w-full overflow-hidden">
        <div className="relative h-96 md:h-[500px]">
          {sliderImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === index ? "opacity-100" : "opacity-0"}`}
            >
              <img src={img} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        {/* Slider dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {sliderImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full ${currentSlide === index ? "bg-gold-500" : "bg-white"}`}
            />
          ))}
        </div>
      </div>

      {/* Subscription Block */}
      <section className="py-12 bg-[#8C7444] text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="md:w-1/2">
              <h2 className="text-2xl font-bold mb-2">Subscribe for new offers</h2>
              <h3 className="text-lg">Subscribe to the newsletter of price offers for your region</h3>
            </div>
            <div className="md:w-1/2 space-y-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setShowSubscribeForm1(true);
                    setShowSubscribeForm3(false);
                  }}
                  className="flex-1 bg-transparent border border-white text-white py-2 px-4 rounded hover:bg-white hover:text-gold-500 transition text-sm"
                >
                  Discuss potential interest in markets and in relevant products
                </button>
                <button className="text-white hover:text-gray-200">
                  <FaInfoCircle />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    window.open("https://forms.gle/JBP7S9PbU96jR8Ck8", "_blank");
                  }}
                  className="flex-1 bg-transparent border border-white text-white py-2 px-4 rounded hover:bg-white hover:text-gold-500 transition text-sm"
                >
                  Quick subscription form specifying your preferred markets and products
                </button>
                <button className="text-white hover:text-gray-200">
                  <FaInfoCircle />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setShowSubscribeForm3(true);
                    setShowSubscribeForm1(false);
                  }}
                  className="flex-1 bg-transparent border border-white text-white py-2 px-4 rounded hover:bg-white hover:text-gold-500 transition text-sm"
                >
                  Subscribe to all most up to date offers
                </button>
                <button className="text-white hover:text-gray-200">
                  <FaInfoCircle />
                </button>
              </div>
              <p className="text-xs text-white/80 mt-2">
                Should you change your mind to either modify your options or to unsubscribe please notify us by clicking here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">GET IN TOUCH</h2>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Office Info */}
            <div className="lg:w-1/3">
              <h3 className="text-xl font-semibold mb-4">Head office</h3>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-start gap-3 mb-4">
                  <FaMapPin className="text-gold-500 mt-1" />
                  <div>
                    London, United Kingdom<br />
                    63-66 Hatton Garden, LONDON EC1N 8LE
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <FaPhone className="text-gold-500" />
                  <a href="tel:12345678" className="hover:text-gold-500">+ 44 (0) 203 4885949</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-gold-500" />
                  <a href="mailto:contact@foodsupplylog.invalid" className="hover:text-gold-500">contact@foodsupplylog.invalid</a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <h3 className="text-xl font-semibold mb-4">Mail us</h3>
              <form onSubmit={handleContactSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Your name"
                    className="border rounded px-3 py-2 w-full"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="E-mail"
                    required
                    className="border rounded px-3 py-2 w-full"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="Phone number"
                    required
                    className="border rounded px-3 py-2 w-full"
                  />
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleFormChange}
                    placeholder="Subject"
                    required
                    className="border rounded px-3 py-2 w-full"
                  />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleFormChange}
                    placeholder="Company"
                    required
                    className="border rounded px-3 py-2 w-full md:col-span-2"
                  />
                </div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  placeholder="Message"
                  required
                  rows={5}
                  className="border rounded px-3 py-2 w-full mb-4"
                />
                <div className="mb-4 text-sm">
                  I confirm my agreement for using my personal data in accordance with Carnetrade's{" "}
                  <Link href="/en/data_protection/" className="text-gold-500 hover:underline">
                    Data protection
                  </Link>
                  .
                </div>
                <button type="submit" className="bg-gold-500 text-white px-6 py-2 rounded hover:bg-gold-600 transition">
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-footer with payment icons */}
      <div className="bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-100">
            <div className="text-center">
              <img src="https://carnetrade.co.uk/img/ico/1.svg" alt="Invoicing" className="w-16 mx-auto mb-2" />
              <div>Invoicing</div>
            </div>
            <div className="text-center">
              <img src="https://carnetrade.co.uk/img/ico/2.svg" alt="Bank card" className="w-16 mx-auto mb-2" />
              <div>Bank card</div>
            </div>
            <div className="text-center">
              <img src="https://carnetrade.co.uk/img/ico/3.svg" alt="Phone payments" className="w-16 mx-auto mb-2" />
              <div>Phone payments</div>
            </div>
          </div>
        </div>
      </div>

    
    
      {/* Cookie Consent Popup */}
      {showCookiePopup && (
        <div className="fixed bottom-0 left-0 right-0 bg-yellow-100 border-t border-yellow-300 p-4 shadow-lg z-50">
          <div className="container mx-auto text-center">
            <p className="text-sm mb-3">
              We inform you that Cookies are used on this website. The cookie saves data about the site's visit. The data is anonymous and helps to provide content that is relevant to you. By continuing to use this site, you agree that we will accumulate and use cookies in your device. You can revoke your consent at any time by deleting stored cookies.
            </p>
            <div className="flex justify-center gap-3">
              <button onClick={acceptCookies} className="bg-blue-600 text-white px-4 py-1 rounded text-sm hover:bg-blue-700">
                Agree
              </button>
              <Link href="/en/cookie_policy/" className="bg-gray-300 text-gray-800 px-4 py-1 rounded text-sm hover:bg-gray-400">
                Learn more
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Subscribe Modal Form 1 */}
      {showSubscribeForm1 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Discuss potential interest</h3>
              <button onClick={() => setShowSubscribeForm1(false)} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>
            <form onSubmit={handleSubscribeSubmit}>
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  value={subscribeForm.email}
                  onChange={handleSubscribeChange}
                  placeholder="Email"
                  required
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  name="name"
                  value={subscribeForm.name}
                  onChange={handleSubscribeChange}
                  placeholder="Name"
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div className="mb-3">
                <input
                  type="tel"
                  name="phone"
                  value={subscribeForm.phone}
                  onChange={handleSubscribeChange}
                  placeholder="Phone number"
                  required
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div className="mb-4">
                <p className="text-sm mb-2">I am on:</p>
                <div className="flex flex-wrap gap-3">
                  <label className="flex items-center gap-1 text-sm">
                    <input type="checkbox" value="Whatsapp" onChange={handleSubscribeChange} /> Whatsapp
                  </label>
                  <label className="flex items-center gap-1 text-sm">
                    <input type="checkbox" value="Viber" onChange={handleSubscribeChange} /> Viber
                  </label>
                  <label className="flex items-center gap-1 text-sm">
                    <input type="checkbox" value="Facebook Messanger" onChange={handleSubscribeChange} /> Facebook Messanger
                  </label>
                  <label className="flex items-center gap-1 text-sm">
                    <input type="checkbox" value="WeChat" onChange={handleSubscribeChange} /> WeChat
                  </label>
                </div>
              </div>
              <div className="mb-4 text-xs text-gray-600">
                I confirm my agreement for using my personal data in accordance with Carnetrade's{" "}
                <Link href="/en/data_protection/" className="text-gold-500">Data protection</Link>.
              </div>
              <button type="submit" className="w-full bg-gold-500 text-white py-2 rounded hover:bg-gold-600">
                Send
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Subscribe Modal Form 3 */}
      {showSubscribeForm3 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Subscribe to receive all offers</h3>
              <button onClick={() => setShowSubscribeForm3(false)} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>
            <form onSubmit={handleSimpleSubscribe}>
              <div className="mb-3">
                <input
                  type="email"
                  placeholder="Please enter your e-mail"
                  required
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <button type="submit" className="w-full bg-gold-500 text-white py-2 rounded hover:bg-gold-600">
                Subscribe now
              </button>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .bg-gold-500 {
          background-color: #b8860b;
        }
        .bg-gold-600 {
          background-color: #a07608;
        }
        .text-gold-500 {
          color: #b8860b;
        }
        .border-gold-500 {
          border-color: #b8860b;
        }
        .hover\\:bg-gold-500:hover {
          background-color: #b8860b;
        }
        .hover\\:text-gold-500:hover {
          color: #b8860b;
        }
      `}</style>
    </div>
  );
}