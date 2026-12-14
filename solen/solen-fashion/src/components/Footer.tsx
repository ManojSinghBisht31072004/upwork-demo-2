import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandWordmark } from './BrandMark';

type PolicyKey = 'shipping' | 'returns' | 'privacy' | null;

const POLICY_COPY: Record<
  Exclude<PolicyKey, null>,
  { title: string; body: string[] }
> = {
  shipping: {
    title: 'Shipping & Delivery',
    body: [
      `Orders over $${BRAND_CONFIG.freeShippingThreshold} qualify for complimentary ground shipping across the continental United States.`,
      'Every SOLEN parcel ships plastic-free from our Laguna Beach fulfillment studio in recycled linen-textured mailers within 2 business days.',
    ],
  },
  returns: {
    title: 'Returns & Exchanges',
    body: [
      'Unworn, unwashed garments with interior affirmation tags intact may be returned or exchanged within 30 days of delivery.',
      'Size exchanges within the US are complimentary so you can find the drape that feels most grounded on you.',
    ],
  },
  privacy: {
    title: 'Privacy & Prototype Notice',
    body: [
      BRAND_CONFIG.demoNotice,
      'Newsletter signups and shopping bag selections entered in this prototype are stored locally in your browser and are not transmitted to external marketing servers.',
    ],
  },
};

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1C1B19] text-[#F7F5F0] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Summary & Newsletter */}
          <div className="lg:col-span-5 space-y-6">
            <BrandWordmark variant="inline" theme="light" />
            <p className="text-sm text-[#A69C8D] leading-relaxed max-w-md">
              {BRAND_CONFIG.tagline} Designed in {BRAND_CONFIG.location}. 1% of
              every seasonal capsule supports community mental wellness programs
              across Southern California.
            </p>

            <div className="pt-2">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#DDD5C7] mb-3">
                Join the Quiet List · 15% Pre-Launch Privilege
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-sm text-[#DDD5C7] bg-white/5 border border-white/10 px-4 py-3">
                  <Check className="w-4 h-4 text-[#A8844C]" />
                  <span>
                    Welcome to {BRAND_CONFIG.name}. Your founding access code is{' '}
                    <strong className="font-mono text-white">SOLEN15</strong>.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-2 max-w-md"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="flex-1 bg-white/5 border border-white/15 px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#8C8275] focus:outline-none focus:border-[#A8844C] min-h-[44px]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#F7F5F0] text-[#1C1B19] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#DDD5C7] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DDD5C7] mb-4 font-sans">
                Collection
              </h3>
              <ul className="space-y-2.5 text-sm text-[#A69C8D]">
                <li>
                  <Link to="/shop" className="hover:text-[#F7F5F0] transition-colors">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Tees"
                    className="hover:text-[#F7F5F0] transition-colors"
                  >
                    Heavyweight Tees
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Hoodies+%26+Crewnecks"
                    className="hover:text-[#F7F5F0] transition-colors"
                  >
                    Fleece & Crewnecks
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Lounge+Sets"
                    className="hover:text-[#F7F5F0] transition-colors"
                  >
                    Lounge Sets
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Essentials"
                    className="hover:text-[#F7F5F0] transition-colors"
                  >
                    Daily Essentials
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DDD5C7] mb-4 font-sans">
                The House
              </h3>
              <ul className="space-y-2.5 text-sm text-[#A69C8D]">
                <li>
                  <Link to="/story" className="hover:text-[#F7F5F0] transition-colors">
                    Our Story & Mission
                  </Link>
                </li>
                <li>
                  <Link to="/launch" className="hover:text-[#F7F5F0] transition-colors">
                    Pre-Launch Capsule 01
                  </Link>
                </li>
                <li>
                  <Link to="/brand" className="hover:text-[#F7F5F0] transition-colors">
                    Brand Guidelines
                  </Link>
                </li>
                <li>
                  <Link
                    to="/brand?tab=social"
                    className="hover:text-[#F7F5F0] transition-colors"
                  >
                    Instagram & Canva Kit
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#F7F5F0] transition-colors">
                    Contact Studio
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DDD5C7] mb-4 font-sans">
                Client Care
              </h3>
              <ul className="space-y-2.5 text-sm text-[#A69C8D]">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('shipping')}
                    className="hover:text-[#F7F5F0] transition-colors cursor-pointer text-left"
                  >
                    Shipping & Delivery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('returns')}
                    className="hover:text-[#F7F5F0] transition-colors cursor-pointer text-left"
                  >
                    Returns & Exchanges
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('privacy')}
                    className="hover:text-[#F7F5F0] transition-colors cursor-pointer text-left"
                  >
                    Privacy & Demo Terms
                  </button>
                </li>
                <li className="pt-2 text-xs text-[#8C8275]">
                  {BRAND_CONFIG.socialHandle}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8C8275]">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.legalName} ·{' '}
            {BRAND_CONFIG.location}
          </p>
          <p className="max-w-md sm:text-right">{BRAND_CONFIG.demoNotice}</p>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="policy-modal-title"
            className="bg-[#F7F5F0] text-[#1C1B19] max-w-lg w-full p-6 sm:p-8 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              aria-label="Close policy dialog"
              className="absolute top-4 right-4 p-2 text-[#8C8275] hover:text-[#1C1B19] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h4
              id="policy-modal-title"
              className="font-editorial text-2xl text-[#1C1B19] mb-4"
            >
              {POLICY_COPY[activePolicy].title}
            </h4>
            <div className="space-y-3 text-sm text-[#4A453E] leading-relaxed">
              {POLICY_COPY[activePolicy].body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
