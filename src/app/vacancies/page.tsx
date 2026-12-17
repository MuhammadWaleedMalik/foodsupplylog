"use client";

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

const VaccanciesPage = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  const vacancies = [
    {
      id: 1,
      title: "Sales and purchasing executive, sourcing specialists",
      slug: "sales-and-purchasing-executive-sourcing-specialists",
      description: "This role is accountable for direct sales, purchasing and developing the sales as well as purchasing strategy within specific Protein accounts in the UK, with a view to securing and increasing sales. Responsible for delivering the protein sales budget, providing direction and a customer centric culture predicated on growth, innovation, talent, and disciplined processes. Implementation of appropriate sales strategies, tactical goals, and targets to deliver orders plan. Success in this role will require strong commercial competencies, a blend of effective sales and negotiation skills and motivation for self-development in the field."
    },
    {
      id: 2,
      title: "Sales_Admin",
      slug: "sales-admin",
      description: ""
    }
  ];

  const handleSubscribe = () => {
    // Handle subscription logic
    console.log({ email, name, phone, selectedApps });
    setShowSubscribeModal(false);
    setEmail('');
    setName('');
    setPhone('');
    setSelectedApps([]);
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


      <div className="page" id="top">
        {/* First Slide / Header Section */}


        {/* About Section / Vacancies Content */}
        <section className="page-section py-16">
          <div className="container relative mx-auto px-4">
            <div className="section-text">
              <div className="row">
                <div className="col-sm-12">
                  <div className="title-wrap text-center mb-8">
                    <h1 className="text-4xl font-bold">Vacancies</h1>
                  </div>
                  <div className="row text-center mb-10">
                    <div className="col-sm-8 mx-auto">
                      <p className="mb-2">If you are passionate about frozen and fresh meat and poultry as well as about fish and seafood.</p>
                      <p className="mb-2">Should you have proven track of records in the sector? Your customers and/or suppliers are actively trading?</p>
                      <p className="mb-2">Email CV to <a href="mailto:contact@foodsupplylog.invalid" className="text-amber-500 hover:underline">contact@foodsupplylog.invalid</a></p>
                    </div>
                  </div>

                  {/* Vacancies List */}
                  <div className="vacancies-list max-w-3xl mx-auto">
                    <div className="space-y-6">
                      {vacancies.map(vacancy => (
                        <div key={vacancy.id} className="panel panel-default border rounded-lg shadow-sm overflow-hidden">
                          <div className="panel-heading bg-gray-100 p-4 border-b">
                            <Link href={`./${vacancy.slug}`} className="text-lg font-semibold text-gold-600 hover:underline">
                              {vacancy.title}
                            </Link>
                          </div>
                          <div className="panel-body p-4">
                            {vacancy.description && (
                              <div className="short-description mb-4">
                                <p className="text-gray-700">{vacancy.description}</p>
                              </div>
                            )}

                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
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

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap">
            <div className="w-full text-center mb-6">
              <ul className="flex flex-wrap justify-center gap-4 text-sm">
                <li><Link href="/en/export_catalogue/" className="hover:text-amber-400">Export Catalogue</Link></li>
                <li><Link href="/en/for_uk_customers/" className="hover:text-amber-400">For UK Customers</Link></li>
                <li><Link href="/en/vacancies/" className="hover:text-amber-400">Vacancies</Link></li>
                <li><Link href="/en/data_protection/" className="hover:text-amber-400">Data protection</Link></li>
                <li><Link href="/en/returns_and_refunds/" className="hover:text-amber-400">RETURNS AND REFUNDS</Link></li>
                <li><Link href="/en/buy_online/" className="hover:text-amber-400">Buy Online</Link></li>
                <li><Link href="/en/special_offers/" className="hover:text-amber-400">Special Offers</Link></li>
                <li><Link href="/en/best_seller/" className="hover:text-amber-400">Best seller</Link></li>
                <li><Link href="/en/cookie_policy/" className="hover:text-amber-400">Cookie Policy</Link></li>
                <li><Link href="/en/certification/" className="hover:text-amber-400">Certification</Link></li>
                <li><Link href="/en/company/" className="hover:text-amber-400">Company</Link></li>
                <li><Link href="/en/logistics/" className="hover:text-amber-400">Logistics</Link></li>
                <li><Link href="/en/operations_markets/" className="hover:text-amber-400">Operations Markets</Link></li>
                <li><Link href="/en/get_in_touch/" className="hover:text-amber-400">Get in touch</Link></li>
                <li><Link href="/en/terms_and_conditions/" className="hover:text-amber-400">Terms and Conditions</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex flex-col gap-2">
              <div className="partners flex gap-4">
                <a href="https://www.fsb.org.uk/" target="_blank" rel="nofollow">
                  <img height="40" src="/img/fsb-member.png" alt="FSB Member" className="h-10" />
                </a>
                <a href="https://www.londonchamber.co.uk/" target="_blank" rel="nofollow">
                  <img height="40" src="/img/lcci-footer.png" alt="LCCI" className="h-10" />
                </a>
              </div>
              <div className="partners">
                <b>Partners</b>: <a href="https://uk.jobsora.com/" rel="nofollow" target="_blank" className="hover:text-amber-400">Jobs in UK</a>
              </div>
            </div>
            <div className="soc">
              <a href="tg://resolve?domain=CarneTrade" rel="nofollow" target="_blank" className="text-white hover:text-amber-400">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 448 512">
                  <path d="M448 80v352c0 26.5-21.5 48-48 48h-85.3V302.8h60.6l8.7-67.6h-69.3V192c0-19.6 5.4-32.9 33.5-32.9H384V98.7c-6.2-.8-27.4-2.7-52.2-2.7-51.6 0-87 31.5-87 89.4v49.9H184v67.6h60.9V480H48c-26.5 0-48-21.5-48-48V80c0-26.5 21.5-48 48-48h352c26.5 0 48 21.5 48 48z" />
                </svg>
              </a>
            </div>
            <div className="weaccept flex gap-2">
              <img height="40" src="/img/payments/1.png" alt="Payment" className="h-10" />
              <img height="40" src="/img/payments/2.png" alt="Payment" className="h-10" />
              <img height="40" src="/img/payments/4.png" alt="Payment" className="h-10" />
              <img height="40" src="/img/payments/5.png" alt="Payment" className="h-10" />
            </div>
          </div>
          <div className="text-center mt-8 text-sm text-gray-400">
            Copyright © 2026 CARNE TRADE LLP. <br />
            All Rights Reserved
            <div id="divizion" className="mt-2">
              Website is built in <a href="http://divizion.eu" rel="nofollow" target="_blank" className="hover:text-amber-400">divizion.agency</a>
            </div>
            <div className="mt-4">
              <p>This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank" className="text-white hover:text-amber-400">Privacy Policy</a> and <a href="https://policies.google.com/terms" rel="noopener noreferrer" target="_blank" className="text-white hover:text-amber-400">Terms of Service</a> apply.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Subscribe Modal */}
      {showSubscribeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Subscribe for new offers</h3>
              <button onClick={() => setShowSubscribeModal(false)} className="text-gray-500 hover:text-gray-700">&times;</button>
            </div>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50">
                Discuss potential interest in markets and in relevant products
              </button>
              <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50">
                Quick subscription form specifying your preferred markets and products
              </button>
              <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50">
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
              <button onClick={() => setShowDetailModal(false)} className="text-gray-500 hover:text-gray-700">&times;</button>
            </div>
            <div className="space-y-3">
              <input type="email" placeholder="Email" className="w-full border rounded-lg px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input type="text" placeholder="Name" className="w-full border rounded-lg px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} />
              <input type="tel" placeholder="Phone number" className="w-full border rounded-lg px-3 py-2" value={phone} onChange={(e) => setPhone(e.target.value)} />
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
              <p className="text-xs text-gray-500">I confirm my agreement for using my personal data in accordance with Carnetrade's <a href="/en/data_protection/" className="text-amber-500">Data protection</a>.</p>
              <button onClick={handleSubscribe} className="w-full bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600">Send</button>
              <button onClick={() => { setShowDetailModal(false); setShowSubscribeModal(true); }} className="w-full text-gray-500 text-sm py-2">back</button>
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
              <button onClick={() => setShowEmailModal(false)} className="text-gray-500 hover:text-gray-700">&times;</button>
            </div>
            <input type="email" placeholder="Please enter your e-mail" className="w-full border rounded-lg px-3 py-2 mb-3" />
            <button className="w-full bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600">Subscribe now</button>
            <button onClick={() => { setShowEmailModal(false); setShowSubscribeModal(true); }} className="w-full text-gray-500 text-sm py-2 mt-2">back</button>
          </div>
        </div>
      )}
    </>
  );
};

export default VaccanciesPage;