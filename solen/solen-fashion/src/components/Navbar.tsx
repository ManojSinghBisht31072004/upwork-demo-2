import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useCart } from '../context/CartContext';
import { BrandWordmark } from './BrandMark';

const NAV_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/story', label: 'Our Story' },
  { to: '/launch', label: 'Pre-Launch' },
  { to: '/brand', label: 'Brand Studio' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  return (
    <div className="sticky top-0 z-40">
      {showAnnouncement && (
        <div className="bg-[#1C1B19] text-[#F7F5F0] px-4 py-1.5 text-[11px] tracking-[0.08em] flex items-center justify-center relative">
          <Link
            to="/launch"
            className="text-center truncate max-w-[85vw] hover:text-[#DDD5C7] transition-colors"
          >
            {BRAND_CONFIG.announcement}
          </Link>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-[#A69C8D] hover:text-[#F7F5F0] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 -ml-2 text-[#1C1B19] hover:bg-[#EDE8DF] rounded-md transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19]"
            >
              <BrandWordmark variant="inline" theme="dark" />
            </Link>
          </div>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-[13px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                    isActive
                      ? 'text-[#1C1B19] border-[#A8844C]'
                      : 'text-[#575148] border-transparent hover:text-[#1C1B19] hover:border-[#1C1B19]/30'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary Action (Shopping Bag) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase bg-[#1C1B19] text-[#F7F5F0] hover:bg-[#2B2B2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Bag ({totalItems})</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[#1C1B19]/10 bg-[#F7F5F0] px-4 py-4 space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-3 text-sm font-medium rounded-md transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[#EDE8DF] text-[#1C1B19]'
                      : 'text-[#575148] hover:bg-[#EDE8DF]/60 hover:text-[#1C1B19]'
                  }`
                }
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#8C8275]">View</span>
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </div>
  );
}
