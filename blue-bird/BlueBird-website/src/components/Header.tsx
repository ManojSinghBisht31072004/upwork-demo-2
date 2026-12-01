import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../config';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
  { label: 'Owner Portal', to: '/owner-portal' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#C5D8DF]/60 shadow-[0_1px_12px_rgba(20,43,59,0.05)]'
          : 'bg-[#F7F8F6]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142B3B] rounded-md"
          aria-label="Bluebird Windows and Maintenance Home"
        >
          <img
            src="/images/bluebird-logo.svg"
            alt="Bluebird Windows & Maintenance logo"
            className="h-9 w-9 shrink-0 rounded-md"
            width={36}
            height={36}
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#142B3B]">
            Bluebird
          </span>
        </Link>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#142B3B] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#6F9FB5]'
                    : 'text-[#64717A] hover:text-[#142B3B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Click-to-call & Primary CTA */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-[#142B3B] hover:text-[#6F9FB5] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
            <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
          </a>

          <Link
            to="/quote"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E3D52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B3B] whitespace-nowrap shrink-0"
          >
            Request a Free Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#C5D8DF] bg-white text-[#142B3B] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B3B]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#C5D8DF]/60 bg-white px-4 pb-6 pt-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F7F8F6] text-[#142B3B]'
                      : 'text-[#64717A] hover:bg-[#F7F8F6] hover:text-[#142B3B]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-[#C5D8DF]/50 pt-4">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-4 py-2.5 text-sm font-semibold text-[#142B3B]"
            >
              <Phone className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <Link
              to="/quote"
              className="flex min-h-11 items-center justify-center rounded-lg bg-[#142B3B] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Request a Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
