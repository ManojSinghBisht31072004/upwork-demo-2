import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { SERVICES_DATA } from '@/data/services';
import { BrandLogo } from '@/components/BrandLogo';

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const useDarkHeader = isHome && !isScrolled && !mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        useDarkHeader
          ? 'bg-gradient-to-b from-navy-950/80 via-navy-950/35 to-transparent'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_30px_rgb(11,27,48,0.06)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <BrandLogo variant={useDarkHeader ? 'light' : 'dark'} />

        {/* Zone 2: Concise single-line navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-7">
          {SITE_CONFIG.navigation.map((item) => {
            if ('hasDropdown' in item && item.hasDropdown) {
              const isServicesActive = pathname.startsWith('/services');
              return (
                <div
                  key={item.to}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesMenuOpen}
                    aria-haspopup="menu"
                    onClick={() => setServicesMenuOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      useDarkHeader
                        ? isServicesActive
                          ? 'text-steel-300'
                          : 'text-slate-100/90 hover:text-white'
                        : isServicesActive
                          ? 'text-steel-600'
                          : 'text-slate-700 hover:text-navy-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        servicesMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {servicesMenuOpen && (
                    <div role="menu" className="absolute left-0 top-full pt-2.5 w-76">
                      <div className="bg-white rounded-xl border border-slate-200/90 shadow-[0_20px_50px_rgba(11,27,48,0.14)] p-2">
                        <Link
                          role="menuitem"
                          to="/services"
                          className="block px-3.5 py-2.5 rounded-lg text-sm font-semibold text-navy-900 hover:bg-surface-50 transition-colors"
                        >
                          All Services Overview
                        </Link>
                        <div className="my-1.5 border-t border-slate-100" />
                        {SERVICES_DATA.map((service) => (
                          <Link
                            key={service.slug}
                            role="menuitem"
                            to={`/services/${service.slug}`}
                            className="block px-3.5 py-2.5 rounded-lg hover:bg-surface-50 transition-colors"
                          >
                            <span className="block text-sm font-medium text-slate-900">
                              {service.index}. {service.title}
                            </span>
                            <span className="block text-xs text-slate-500 mt-0.5 line-clamp-1">
                              {service.summary}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    useDarkHeader
                      ? isActive
                        ? 'text-white border-steel-300'
                        : 'text-slate-100/85 border-transparent hover:text-white'
                      : isActive
                        ? 'text-navy-900 border-steel-600'
                        : 'text-slate-700 border-transparent hover:text-navy-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact?type=quote"
            className={`group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
              useDarkHeader
                ? 'bg-white text-navy-950 shadow-[0_8px_24px_rgba(0,0,0,0.22)] hover:bg-slate-100'
                : 'bg-navy-900 text-white hover:bg-navy-800'
            }`}
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors ${
              useDarkHeader
                ? 'text-white hover:bg-white/10'
                : 'text-navy-900 hover:bg-slate-100'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="px-4 py-5 space-y-1">
            {SITE_CONFIG.navigation.map((item) => (
              <div key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-100 text-navy-900 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
                {'hasDropdown' in item && item.hasDropdown && (
                  <div className="pl-4 mt-1 mb-2 space-y-1 border-l border-slate-200 ml-3">
                    {SERVICES_DATA.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="block px-3 py-2 text-sm text-slate-600 hover:text-navy-900"
                      >
                        {service.index}. {service.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 mt-4 border-t border-slate-200">
              <Link
                to="/contact?type=quote"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
