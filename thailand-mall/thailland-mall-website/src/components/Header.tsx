import { ArrowRight, Building2, ChevronRight, Menu, Search, Store, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const { language, setLanguage, activeBrand, setActiveBrand, t } = useApp();
  const isTh = language === 'th';
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    if (location.pathname.startsWith('/market')) {
      setActiveBrand('market');
    } else if (location.pathname.startsWith('/mall')) {
      setActiveBrand('mall');
    }
  }, [location.pathname, setActiveBrand]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/mall', label: t('nav.mall') },
    { to: '/market', label: t('nav.market') },
    { to: '/events', label: t('nav.events') },
    { to: '/promotions', label: t('nav.promotions') },
    { to: '/stores', label: t('nav.stores') },
    { to: '/leasing', label: t('nav.leasing') },
    { to: '/about', label: t('nav.about') },
  ];

  const handleBrandClick = (brand: 'mall' | 'market') => {
    setActiveBrand(brand);
    setMobileOpen(false);
    navigate(brand === 'mall' ? '/mall' : '/market');
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Dual Brand Logos */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleBrandClick('mall')}
              aria-label="Ruamchok Mall"
              className={`group flex items-center py-1 px-1 sm:px-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeBrand === 'mall'
                  ? 'ring-1 ring-[#D4A037]/60 bg-[#0F213E]/[0.03]'
                  : 'opacity-85 hover:opacity-100'
              }`}
            >
              <img
                src="/img/logo-mall.svg"
                alt="Ruamchok Mall"
                className="h-5 min-[380px]:h-6 sm:h-9 w-auto object-contain"
              />
            </button>

            <span className="h-5 sm:h-6 w-px bg-stone-300" aria-hidden="true" />

            <button
              type="button"
              onClick={() => handleBrandClick('market')}
              aria-label="Ruamchok Market"
              className={`group flex items-center py-1 px-1 sm:px-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeBrand === 'market'
                  ? 'ring-1 ring-[#B45309]/50 bg-[#B45309]/[0.04]'
                  : 'opacity-85 hover:opacity-100'
              }`}
            >
              <img
                src="/img/logo-market.svg"
                alt="Ruamchok Market"
                className="h-5 min-[380px]:h-6 sm:h-9 w-auto object-contain"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-stone-700"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#0F213E] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#D4A037]'
                      : 'hover:text-[#0F213E]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: TH | EN, Search, Contact Us, Sidebar Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50 p-0.5 text-[11px] sm:text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLanguage('th')}
                className={`px-2 py-1 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  language === 'th'
                    ? 'bg-[#0F213E] text-white'
                    : 'text-stone-600 hover:text-[#0F213E]'
                }`}
              >
                TH
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#0F213E] text-white'
                    : 'text-stone-600 hover:text-[#0F213E]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t('nav.searchPlaceholder')}
              className="p-2 rounded-lg text-stone-700 hover:text-[#0F213E] hover:bg-stone-100 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#D4A037] hover:bg-[#C39028] text-[#0F213E] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {t('nav.contact')}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation sidebar' : 'Open navigation sidebar'}
              aria-expanded={mobileOpen}
              className="xl:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-stone-200 bg-white text-[#0F213E] hover:bg-stone-50 hover:border-stone-300 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-Over Navigation Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={isTh ? 'เมนูนำทาง' : 'Mobile Navigation Sidebar'}
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#0B1930]/55 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-Out Sidebar Panel */}
          <aside className="fixed inset-y-0 right-0 w-[86vw] max-w-[340px] bg-white shadow-2xl border-l border-stone-200 flex flex-col justify-between overflow-y-auto">
            {/* Sidebar Header */}
            <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between gap-3 sticky top-0 bg-white/95 backdrop-blur-sm z-10">
              <div className="flex items-center gap-2">
                <img src="/img/logo-mall.svg" alt="Ruamchok Mall" className="h-6 w-auto" />
                <span className="h-4 w-px bg-stone-300" aria-hidden="true" />
                <img src="/img/logo-market.svg" alt="Ruamchok Market" className="h-6 w-auto" />
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={isTh ? 'ปิดเมนู' : 'Close sidebar'}
                className="w-8 h-8 rounded-lg border border-stone-200 flex items-center justify-center text-stone-600 hover:text-[#0F213E] hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sidebar Body */}
            <div className="p-5 space-y-6 flex-1">
              {/* Quick Search Trigger */}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-xs text-stone-500 hover:border-[#0F213E]/30 transition-colors cursor-pointer text-left"
              >
                <Search className="w-4 h-4 text-stone-400 shrink-0" />
                <span className="truncate">{t('nav.searchPlaceholder')}</span>
              </button>

              {/* Destinations Switcher */}
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  {isTh ? 'จุดหมายของเรา' : 'Destinations'}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleBrandClick('mall')}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      activeBrand === 'mall'
                        ? 'bg-[#0F213E] text-white border-[#0F213E]'
                        : 'bg-[#FAF9F6] text-stone-800 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Building2 className={`w-4 h-4 shrink-0 ${activeBrand === 'mall' ? 'text-[#D4A037]' : 'text-[#0F213E]'}`} />
                    <span className="truncate">{t('nav.mall')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBrandClick('market')}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      activeBrand === 'market'
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#FAF9F6] text-stone-800 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Store className={`w-4 h-4 shrink-0 ${activeBrand === 'market' ? 'text-[#FDE68A]' : 'text-[#B45309]'}`} />
                    <span className="truncate">{t('nav.market')}</span>
                  </button>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-2">
                  {isTh ? 'เมนูหลัก' : 'Explore'}
                </p>
                <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#0F213E]/8 text-[#0F213E] font-semibold border-l-4 border-[#D4A037]'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-[#0F213E]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-stone-400" />
                    </NavLink>
                  ))}
                </nav>
              </div>
            </div>

            {/* Sidebar Footer */}
            <div className="p-5 border-t border-stone-200 bg-[#FAF9F6] space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center rounded-lg border border-stone-200 bg-white p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setLanguage('th')}
                    className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                      language === 'th' ? 'bg-[#0F213E] text-white' : 'text-stone-600'
                    }`}
                  >
                    TH
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                      language === 'en' ? 'bg-[#0F213E] text-white' : 'text-stone-600'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-medium text-stone-600 hover:text-[#0F213E] underline underline-offset-4"
                >
                  {t('nav.adminCms')}
                </Link>
              </div>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#D4A037] hover:bg-[#C39028] text-[#0F213E] text-sm font-semibold transition-colors shadow-xs"
              >
                <span>{t('nav.contact')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
