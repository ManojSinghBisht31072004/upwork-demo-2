import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SayanTreeEmblem } from './BotanicalArtwork';
import {
  BotanicalBirchBranchLeft,
  BotanicalBirchBranchRight,
  CurvedWaveDivider,
} from './BotanicalDecor';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'submitted'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus('error');
      return;
    }
    setStatus('submitted');
    setEmail('');
  };

  return (
    <div className="relative bg-[#FAF7F0]">
      <CurvedWaveDivider fillColor="#13221B" />
      <footer className="relative bg-gradient-to-b from-[#13221B] to-[#0D1612] text-[#F3EFE5] overflow-hidden">
        <BotanicalBirchBranchLeft className="hidden lg:block absolute -left-8 bottom-0 w-44 h-64 opacity-25 pointer-events-none" />
        <BotanicalBirchBranchRight className="hidden lg:block absolute -right-8 top-0 w-44 h-64 opacity-25 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-10 pb-14 sm:pb-16">
          {/* Top Row: Brand + Inline Newsletter */}
          <div className="grid lg:grid-cols-12 gap-10 pb-14 border-b border-[#F3EFE5]/10 items-end">
            <div className="lg:col-span-5 space-y-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <SayanTreeEmblem className="w-11 h-11" />
                <div>
                  <span className="font-serif text-2xl tracking-[0.22em] block leading-none">
                    SAYAN CHAGA
                  </span>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#A58B5E] mt-1.5 block">
                    The Power of the Wild · The Wisdom of Siberia
                  </span>
                </div>
              </Link>
              <p className="text-sm text-[#D8CBB6]/75 max-w-md leading-relaxed">
                Wild-harvested Siberian birch chaga extracts, loose botanical teas, and raw sclerotia sourced from the remote forests of the Sayan region.
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="font-serif text-2xl sm:text-3xl text-[#F3EFE5] mb-2">
                A little closer to the wild.
              </p>
              <p className="text-xs text-[#D8CBB6]/70 mb-4">
                Seasonal harvest notes, botanical field essays, and small-batch releases.
              </p>
              <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 bg-[#172820] border border-[#A58B5E]/35 px-4 py-3 text-sm text-[#F3EFE5] placeholder-[#D8CBB6]/45 focus:outline-none focus:border-[#A58B5E]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#D8CBB6] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  {status === 'submitted' ? (
                    <>
                      <Check className="w-4 h-4" />
                      Subscribed
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
              {status === 'error' && (
                <p className="text-xs text-[#D8CBB6] mt-2">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'submitted' && (
                <p className="text-xs text-[#A58B5E] mt-2">
                  Demo confirmation: your address has been recorded locally for this preview.
                </p>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-[#F3EFE5]/10 text-sm">
            <div>
              <h3 className="text-xs tracking-[0.18em] uppercase text-[#A58B5E] mb-4 font-sans">
                Collection
              </h3>
              <ul className="space-y-2.5 text-[#D8CBB6]/80">
                <li>
                  <Link to="/shop" className="hover:text-[#F3EFE5] transition-colors">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Extracts" className="hover:text-[#F3EFE5] transition-colors">
                    Chaga Extract Powder
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Chaga+Tea" className="hover:text-[#F3EFE5] transition-colors">
                    Wild Chaga Tea
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Capsules" className="hover:text-[#F3EFE5] transition-colors">
                    Chaga Capsules
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Raw+Chaga" className="hover:text-[#F3EFE5] transition-colors">
                    Raw Chaga Chunks
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs tracking-[0.18em] uppercase text-[#A58B5E] mb-4 font-sans">
                Botanical House
              </h3>
              <ul className="space-y-2.5 text-[#D8CBB6]/80">
                <li>
                  <Link to="/origin" className="hover:text-[#F3EFE5] transition-colors">
                    Our Origin
                  </Link>
                </li>
                <li>
                  <Link to="/about-chaga" className="hover:text-[#F3EFE5] transition-colors">
                    About Chaga
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="hover:text-[#F3EFE5] transition-colors">
                    Editorial Journal
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#F3EFE5] transition-colors">
                    Brand Story &amp; Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs tracking-[0.18em] uppercase text-[#A58B5E] mb-4 font-sans">
                Customer Care
              </h3>
              <ul className="space-y-2.5 text-[#D8CBB6]/80">
                <li>
                  <Link to="/faq" className="hover:text-[#F3EFE5] transition-colors">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="hover:text-[#F3EFE5] transition-colors">
                    Shopping Bag
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#F3EFE5] transition-colors">
                    Shipping &amp; Returns Info
                  </Link>
                </li>
                <li>
                  <Link to="/about#contact" className="hover:text-[#F3EFE5] transition-colors">
                    Wholesale &amp; Inquiries
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs tracking-[0.18em] uppercase text-[#A58B5E] mb-4 font-sans">
                Connect
              </h3>
              <ul className="space-y-2.5 text-[#D8CBB6]/80">
                <li>
                  <a
                    href="https://sayanchaga.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F3EFE5] transition-colors"
                  >
                    Original Storefront
                  </a>
                </li>
                <li>
                  <Link to="/about#contact" className="hover:text-[#F3EFE5] transition-colors">
                    support@sayanchaga-demo.example
                  </Link>
                </li>
                <li className="text-xs text-[#D8CBB6]/60 pt-2">
                  Sayan Region Origin · Digital Redesign Concept
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Disclaimer & Legal */}
          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#D8CBB6]/60">
            <p className="max-w-2xl leading-relaxed">
              Botanical food notice: Traditional Siberian uses described on this site are historical and educational. Sayan Chaga products are not intended to diagnose, treat, cure, or prevent any disease. Prototype storefront UI — pricing and checkout represent demo placeholders structured for WooCommerce integration.
            </p>
            <p className="whitespace-nowrap shrink-0">
              © {new Date().getFullYear()} Sayan Chaga Redesign Concept
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
