import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { usePropertyState } from '@/context/PropertyContext';

export function MainHeader() {
  const { pathname } = useLocation();
  const { savedIds } = usePropertyState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRentals = pathname.startsWith('/rentals');
  const isSale = pathname.startsWith('/homes-for-sale');
  const isCommercial = pathname.startsWith('/commercial');
  const isLookup = pathname.startsWith('/address-lookup');
  const isSaved = pathname.startsWith('/saved');

  const navItems = [
    { label: 'Rentals', to: '/rentals', active: isRentals },
    { label: 'Homes for Sale', to: '/homes-for-sale', active: isSale },
    { label: 'Commercial', to: '/commercial', active: isCommercial },
    { label: 'Address Lookup', to: '/address-lookup', active: isLookup },
    {
      label: savedIds.length > 0 ? `Saved (${savedIds.length})` : 'Saved',
      to: '/saved',
      active: isSaved,
    },
  ];

  const primarySearchRoute = isCommercial
    ? '/commercial/search'
    : isSale
      ? '/homes-for-sale/search'
      : '/rentals/search';

  const primaryCtaLabel = isCommercial
    ? 'Browse Commercial'
    : isSale
      ? 'Browse Homes'
      : 'Browse Rentals';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/rentals"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F1F38] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B5B84]"
        >
          <img
            src="/img/logo.svg"
            alt=""
            className="h-7 w-7 shrink-0"
            width={28}
            height={28}
            referrerPolicy="no-referrer"
          />
          <span className="font-display">{APP_CONFIG.brandName}</span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B5B84] ${
                item.active
                  ? 'text-[#0F1F38] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:bg-[#2B5B84]'
                  : 'text-slate-600 hover:text-[#0F1F38]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={primarySearchRoute}
            className="hidden rounded-lg bg-[#2B5B84] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1E4668] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B5B84] sm:inline-flex"
          >
            {primaryCtaLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0F1F38] hover:bg-slate-50 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  item.active
                    ? 'bg-[#EEF4F9] text-[#0F1F38]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F1F38]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 border-t border-slate-100 pt-3">
              <Link
                to={primarySearchRoute}
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-[#2B5B84] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1E4668]"
              >
                {primaryCtaLabel}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
