import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'How It Works', to: '/how-it-works' },
    { label: 'Features', to: '/#features' },
    { label: 'About', to: '/#about' },
  ];

  const isHashActive = (to: string) => {
    if (to.startsWith('/#')) {
      return location.pathname === '/' && location.hash === to.slice(1);
    }
    return location.pathname === to && !location.hash;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8 h-14 sm:h-16">
        <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <BrandLogo variant="light" />
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((item) =>
            item.to.startsWith('/#') ? (
              <a
                key={item.label}
                href={item.to}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-[#1D63ED] ${
                  isHashActive(item.to) ? 'text-[#1D63ED]' : 'text-slate-600'
                }`}
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-[#1D63ED] ${
                    isActive && !location.hash ? 'text-[#1D63ED]' : 'text-slate-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <Link
            to="/signin"
            className="text-sm font-medium text-slate-700 hover:text-[#0B1E3D] whitespace-nowrap shrink-0 px-2 py-1.5 transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1E3D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#132d56] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5">
          {navLinks.map((item) =>
            item.to.startsWith('/#') ? (
              <a
                key={item.label}
                href={item.to}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </Link>
            )
          )}
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <Link
              to="/signin"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Sign In
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center rounded-lg bg-[#1D63ED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#154ec4]"
            >
              Open Platform Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
