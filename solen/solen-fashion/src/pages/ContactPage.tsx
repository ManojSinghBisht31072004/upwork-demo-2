import React, { useState } from 'react';
import { Check, Mail, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const FAQS = [
  {
    q: 'How is this prototype structured for Shopify migration?',
    a: 'Product models, variants, pricing, and cart state follow Shopify Storefront API conventions. Connecting a live Shopify store only requires supplying VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN and swapping the data loader.',
  },
  {
    q: 'Are payments or customer accounts active in this prototype?',
    a: 'No. Shopping bag persistence uses browser localStorage and checkout displays a simulated confirmation state so stakeholders can evaluate the complete UX safely before going live.',
  },
  {
    q: 'Can the provisional brand name be changed?',
    a: 'Yes. All brand copy, domain email, social handle, and palette tokens live in src/config/brand.ts so updating the brand name propagates globally.',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Client Care & Sizing');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
          Client Care & Inquiries
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#1C1B19]">
          Connect with Our Studio
        </h1>
        <p className="text-base text-[#575148]">
          Reach out regarding Capsule 01 sizing, press lookbooks, retail stockist
          partnerships, or brand prototype feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Studio Details & FAQs */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#EDE8DF] border border-[#1C1B19]/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#A8844C] shrink-0 mt-1" />
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1C1B19]">
                  Design Studio
                </p>
                <p className="text-sm text-[#4A453E] mt-1">
                  {BRAND_CONFIG.studioAddress}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#A8844C] shrink-0 mt-1" />
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1C1B19]">
                  Direct Concierge
                </p>
                <p className="text-sm text-[#4A453E] mt-1">
                  {BRAND_CONFIG.contactEmail}
                </p>
                <p className="text-xs text-[#8C8275] mt-0.5">
                  Press & Partnerships: {BRAND_CONFIG.pressEmail}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-editorial text-2xl text-[#1C1B19]">
              Prototype Notes & FAQ
            </h2>
            <div className="divide-y divide-[#1C1B19]/10 border-y border-[#1C1B19]/10">
              {FAQS.map((faq) => (
                <div key={faq.q} className="py-4 space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#1C1B19]">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#575148] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="lg:col-span-7 bg-[#EDE8DF]/50 border border-[#1C1B19]/10 p-6 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4 max-w-md mx-auto">
              <Check className="w-10 h-10 text-[#4F5E4E] mx-auto" />
              <h2 className="font-editorial text-3xl text-[#1C1B19]">
                Note Received
              </h2>
              <p className="text-sm text-[#575148] leading-relaxed">
                Thank you, {name}. This interactive form demonstrates the client
                inquiry flow—in production, messages route directly to your support
                inbox ({BRAND_CONFIG.contactEmail}).
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="px-6 py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#575148] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Taylor"
                    className="w-full bg-[#F7F5F0] border border-[#1C1B19]/20 px-4 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1C1B19] min-h-[44px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#575148] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@domain.com"
                    className="w-full bg-[#F7F5F0] border border-[#1C1B19]/20 px-4 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1C1B19] min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#575148] mb-2"
                >
                  Subject
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#F7F5F0] border border-[#1C1B19]/20 px-4 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1C1B19] min-h-[44px]"
                >
                  <option>Client Care & Sizing</option>
                  <option>Wholesale & Showroom</option>
                  <option>Press & Editorial Pulls</option>
                  <option>Community & Wellness Partnerships</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#575148] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our Laguna Beach team assist you?"
                  className="w-full bg-[#F7F5F0] border border-[#1C1B19]/20 px-4 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1C1B19]"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#2B2B2B] transition-colors cursor-pointer min-h-[44px]"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
