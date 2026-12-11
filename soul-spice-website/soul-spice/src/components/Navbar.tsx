import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useStore } from '@/context/StoreContext';
import { CurrencySelector } from './CurrencySelector';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Events', to: '/events' },
  { label: 'Order Online', to: '/order' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { cartCount, openCart } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleOrderClick = () => {
    setMobileMenuOpen(false);
    if (cartCount > 0) {
      openCart();
    } else {
      navigate('/order');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#FFF2D8]/10 bg-[#052E20]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC928] rounded-lg"
        >
          <img
            src="/images/logo-palm.svg"
            alt="Soul & Spice palm tree emblem"
            className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl text-[#FFF2D8] whitespace-nowrap">
              {APP_CONFIG.brandName}
            </span>
            <span className="hidden sm:block text-[10px] tracking-[0.14em] text-[#FFC928]/90 whitespace-nowrap mt-0.5">
              {APP_CONFIG.brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC928] rounded ${
                  isActive
                    ? 'text-[#FFC928]'
                    : 'text-[#FFF2D8]/90 hover:text-[#FFC928]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#FFC928]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions: Currency + Order Now + Mobile Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden sm:block">
            <CurrencySelector />
          </div>

          <button
            type="button"
            onClick={handleOrderClick}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-4 py-2 text-sm font-semibold text-[#073B2A] shadow-md transition-all duration-150 hover:bg-[#FFB800] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF2D8]"
          >
            <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Order Now</span>
            {cartCount > 0 && (
              <span className="ml-0.5 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-[#073B2A] px-1.5 py-0.5 text-xs font-bold text-[#FFC928] tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF2D8]/20 text-[#FFF2D8] hover:border-[#FFC928] hover:text-[#FFC928] lg:hidden shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#FFF2D8]/10 bg-[#042419] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFC928]/15 text-[#FFC928]'
                      : 'text-[#FFF2D8]/90 hover:bg-[#FFF2D8]/5 hover:text-[#FFC928]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-[#FFF2D8]/10 pt-4">
            <span className="text-xs font-medium text-[#FFF2D8]/70">Display Currency</span>
            <CurrencySelector compact />
          </div>
        </div>
      )}
    </header>
  );
}
