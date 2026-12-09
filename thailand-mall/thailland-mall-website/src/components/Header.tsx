import { Menu, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const { language, setLanguage, activeBrand, setActiveBrand, t } = useApp();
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
    navigate(brand === 'mall' ? '/mall' : '/market');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Dual Brand Logos */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleBrandClick('mall')}
            aria-label="Ruamchok Mall"
            className={`group flex items-center py-1 px-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeBrand === 'mall'
                ? 'ring-1 ring-[#D4A037]/60 bg-[#0F213E]/[0.03]'
                : 'opacity-85 hover:opacity-100'
            }`}
          >
            <img
              src="/img/logo-mall.svg"
              alt="Ruamchok Mall"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </button>

          <span className="h-6 w-px bg-stone-300" aria-hidden="true" />

          <button
            type="button"
            onClick={() => handleBrandClick('market')}
            aria-label="Ruamchok Market"
            className={`group flex items-center py-1 px-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeBrand === 'market'
                ? 'ring-1 ring-[#B45309]/50 bg-[#B45309]/[0.04]'
                : 'opacity-85 hover:opacity-100'
            }`}
          >
            <img
              src="/img/logo-market.svg"
              alt="Ruamchok Market"
              className="h-8 sm:h-9 w-auto object-contain"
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

        {/* Right Controls: TH | EN, Search, Contact Us */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50 p-0.5 text-xs font-semibold"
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
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden p-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-stone-200 bg-white px-4 py-5 space-y-5 max-h-[82vh] overflow-y-auto">
          <div>
            <p className="text-xs font-medium text-stone-500 mb-2">
              {language === 'th' ? 'เลือกจุดหมายปลายทาง' : 'Switch Destination'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleBrandClick('mall')}
                className={`px-3 py-2.5 rounded-lg text-xs font-semibold text-left border transition-colors cursor-pointer ${
                  activeBrand === 'mall'
                    ? 'bg-[#0F213E] text-white border-[#0F213E]'
                    : 'bg-stone-50 text-stone-800 border-stone-200'
                }`}
              >
                {t('common.mall')}
              </button>
              <button
                type="button"
                onClick={() => handleBrandClick('market')}
                className={`px-3 py-2.5 rounded-lg text-xs font-semibold text-left border transition-colors cursor-pointer ${
                  activeBrand === 'market'
                    ? 'bg-[#B45309] text-white border-[#B45309]'
                    : 'bg-stone-50 text-stone-800 border-stone-200'
                }`}
              >
                {t('common.market')}
              </button>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F213E]/8 text-[#0F213E] font-semibold'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-3">
            <Link
              to="/admin"
              className="text-xs font-medium text-stone-600 hover:text-[#0F213E] underline underline-offset-4"
            >
              {t('nav.adminCms')}
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#D4A037] text-[#0F213E] text-xs font-semibold"
            >
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
