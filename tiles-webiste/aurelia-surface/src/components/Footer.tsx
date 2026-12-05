import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe, MessageCircle } from 'lucide-react';
import { BRAND_INFO, COUNTRY_MARKETS } from '@/data/brand';
import { useLocale } from '@/context/LocaleContext';
import { LanguageCode } from '@/types';

export function Footer() {
  const { language, setLanguage, market, setMarketCode, openCatalogueModal } = useLocale();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  const whatsappUrl = `https://wa.me/${BRAND_INFO.demoWhatsapp}?text=${encodeURIComponent(
    'Hello AURELIA SURFACES, I would like to discuss architectural surface samples and specifications.'
  )}`;

  return (
    <footer className="bg-[#242421] text-[#F6F4EF] border-t border-[#242421]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        {/* Top Row: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="font-serif text-2xl sm:text-3xl tracking-[0.14em] uppercase block">
              AURELIA SURFACES
            </Link>
            <p className="font-serif italic text-lg text-[#E7E0D5]">
              {BRAND_INFO.tagline}
            </p>
            <p className="text-sm text-[#AAA69E] leading-relaxed max-w-md">
              A fictional luxury architectural surfaces house showcasing porcelain, ceramic, vitrified tiles, and monumental slabs for residential and commercial architecture.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#E7E0D5] border border-white/20 px-4 py-2.5 hover:border-[#A58B68] hover:text-[#A58B68] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk (Demo)</span>
              </a>
              <button
                type="button"
                onClick={openCatalogueModal}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F6F4EF] underline underline-offset-4 hover:text-[#A58B68] transition-colors cursor-pointer"
              >
                <span>Download 2026 Catalogue</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-2">
              Architectural Dispatch
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F6F4EF] mb-3">
              Receive surface releases, technical notes & project monographs.
            </h3>
            {newsletterSuccess ? (
              <div className="flex items-start gap-2.5 bg-white/5 border border-white/15 p-4 text-sm text-[#E7E0D5]">
                <CheckCircle2 className="w-4 h-4 text-[#A58B68] shrink-0 mt-0.5" />
                <span>
                  Subscribed locally in this demonstration preview. No external mailing list request was dispatched.
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} noValidate className="max-w-lg">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="architect@studio.com"
                    aria-label="Email address for architectural newsletter"
                    className="flex-1 bg-white/5 border border-white/20 px-4 py-3 text-sm text-[#F6F4EF] placeholder:text-[#AAA69E] focus:outline-none focus:border-[#A58B68]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#A58B68] text-[#242421] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#E7E0D5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {newsletterError && (
                  <p className="mt-2 text-xs text-red-300">{newsletterError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Middle Row: Navigation Columns & International Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 py-14 border-b border-white/10 text-sm">
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#AAA69E] mb-4">
              Surfaces
            </p>
            <ul className="space-y-2.5 text-[#E7E0D5]/85">
              <li><Link to="/collections" className="hover:text-[#A58B68] transition-colors">Collections</Link></li>
              <li><Link to="/products" className="hover:text-[#A58B68] transition-colors">Product Catalogue</Link></li>
              <li><Link to="/products?material=Porcelain" className="hover:text-[#A58B68] transition-colors">Porcelain Tiles</Link></li>
              <li><Link to="/products?material=Large%20Format%20Slabs" className="hover:text-[#A58B68] transition-colors">Large-Format Slabs</Link></li>
              <li><Link to="/products?material=Natural%20Stone" className="hover:text-[#A58B68] transition-colors">Travertine & Stone</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#AAA69E] mb-4">
              Architecture
            </p>
            <ul className="space-y-2.5 text-[#E7E0D5]/85">
              <li><Link to="/projects" className="hover:text-[#A58B68] transition-colors">Projects Portfolio</Link></li>
              <li><Link to="/inspiration" className="hover:text-[#A58B68] transition-colors">Design Inspiration</Link></li>
              <li><Link to="/knowledge-centre" className="hover:text-[#A58B68] transition-colors">Knowledge Centre</Link></li>
              <li><Link to="/about" className="hover:text-[#A58B68] transition-colors">About Aurelia</Link></li>
              <li><Link to="/visibility-demo" className="hover:text-[#A58B68] transition-colors">GEO Visibility Demo</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#AAA69E] mb-4">
              Professionals & Trade
            </p>
            <ul className="space-y-2.5 text-[#E7E0D5]/85">
              <li><Link to="/trade" className="hover:text-[#A58B68] transition-colors">Architects & Interior Designers</Link></li>
              <li><Link to="/trade?audience=dealers" className="hover:text-[#A58B68] transition-colors">Dealers & Distributors</Link></li>
              <li><Link to="/trade?audience=developers" className="hover:text-[#A58B68] transition-colors">Builders & Developers</Link></li>
              <li><Link to="/contact" className="hover:text-[#A58B68] transition-colors">Contact & Showrooms (Demo)</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-5 space-y-4">
            <p className="text-xs uppercase tracking-[0.14em] text-[#AAA69E]">
              International Market & Language Readiness
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="footer-market" className="flex items-center gap-1.5 text-xs text-[#AAA69E] mb-1.5">
                  <Globe className="w-3.5 h-3.5" /> Region / Country
                </label>
                <select
                  id="footer-market"
                  value={market.code}
                  onChange={(e) => setMarketCode(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 px-3 py-2 text-xs text-[#F6F4EF] focus:outline-none focus:border-[#A58B68]"
                >
                  {COUNTRY_MARKETS.map((m) => (
                    <option key={m.code} value={m.code} className="text-[#242421]">
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <span className="block text-xs text-[#AAA69E] mb-1.5">
                  Language Preview
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['EN', 'IT', 'FR', 'DE'] as LanguageCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLanguage(code)}
                      className={`py-2 text-xs border transition-colors cursor-pointer ${
                        language === code
                          ? 'bg-[#A58B68] text-[#242421] border-[#A58B68] font-semibold'
                          : 'border-white/15 text-[#E7E0D5] hover:border-white/40'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-xs text-[#AAA69E]">
              Active Desk: {market.showroomLabel} · Currency Reference: {market.currency}
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Social */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#AAA69E]">
          <p>
            © {new Date().getFullYear()} AURELIA SURFACES. Fictional demonstration brand prototype.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {BRAND_INFO.socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="hover:text-[#F6F4EF] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
