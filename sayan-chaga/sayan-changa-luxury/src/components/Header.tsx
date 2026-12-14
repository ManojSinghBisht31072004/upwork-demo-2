import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { SayanTreeEmblem } from './BotanicalArtwork';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const { totalCount, openDrawer } = useCart();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { label: 'Shop', to: '/shop' },
    { label: 'The Chaga Story', to: '/about-chaga' },
    { label: 'Our Origin', to: '/origin' },
    { label: 'Journal', to: '/journal' },
    { label: 'FAQ', to: '/faq' },
  ];

  // Homepage uses a luminous warm-ivory daylight header; inner dark pages use deep forest
  const useLightHeader = isHome && !mobileMenuOpen;

  return (
    <div className="w-full z-40 relative">
      {showAnnouncement && (
        <div
          className={`text-xs py-2 px-4 flex items-center justify-center relative border-b ${
            isHome
              ? 'bg-[#EFE9DB] border-[#292722]/10 text-[#172820]'
              : 'bg-[#172820] border-[#A58B5E]/20 text-[#D8CBB6]'
          }`}
        >
          <p className="tracking-[0.12em] uppercase text-[11px] text-center pr-6 truncate">
            Complimentary shipping on orders over $75 · Wild-harvested in the Sayan region
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 opacity-65 hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header
        className={`${
          isHome ? 'fixed left-0 right-0' : 'sticky top-0'
        } ${showAnnouncement && isHome && !scrolled ? 'top-[33px]' : 'top-0'} z-40 transition-colors duration-200 ${
          useLightHeader
            ? scrolled
              ? 'bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#292722]/10 text-[#172820]'
              : 'bg-gradient-to-b from-[#FAF7F0]/90 via-[#FAF7F0]/55 to-transparent text-[#172820]'
            : 'bg-[#101B17]/95 backdrop-blur-md border-b border-[#A58B5E]/20 text-[#F3EFE5]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E]"
          >
            <SayanTreeEmblem className="w-8 h-8" />
            <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-medium">
              SAYAN
            </span>
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-xs tracking-[0.16em] uppercase"
          >
            {navItems.map((item) => {
              const active =
                pathname === item.to ||
                (item.to !== '/' && pathname.startsWith(`${item.to}/`));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E] ${
                    active
                      ? 'border-[#A58B5E] font-medium'
                      : 'border-transparent opacity-85 hover:opacity-100 hover:border-[#A58B5E]/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Functional Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products and articles"
              className="p-2.5 opacity-85 hover:opacity-100 hover:text-[#A58B5E] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E]"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/about"
              aria-label="About Sayan and customer support"
              className="hidden sm:inline-flex p-2.5 opacity-85 hover:opacity-100 hover:text-[#A58B5E] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E]"
            >
              <User className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping bag with ${totalCount} items`}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E] ${
                useLightHeader
                  ? 'border-[#172820]/30 bg-[#FAF7F0]/75 text-[#172820] hover:border-[#172820]'
                  : 'border-[#A58B5E]/40 bg-[#172820]/60 text-[#F3EFE5] hover:border-[#A58B5E]'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-[#A58B5E]" />
              <span className="tabular-nums">Bag ({totalCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2.5 hover:text-[#A58B5E] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#101B17] text-[#F3EFE5] border-t border-[#A58B5E]/20 px-6 py-6 space-y-4">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-2 text-sm tracking-[0.14em] uppercase text-[#F3EFE5]/90 hover:text-[#A58B5E] border-b border-[#F3EFE5]/10"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/about"
                className="py-2 text-sm tracking-[0.14em] uppercase text-[#F3EFE5]/90 hover:text-[#A58B5E] border-b border-[#F3EFE5]/10"
              >
                About Us &amp; Contact
              </Link>
              <Link
                to="/cart"
                className="py-2 text-sm tracking-[0.14em] uppercase text-[#A58B5E]"
              >
                View Shopping Bag ({totalCount})
              </Link>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
};
