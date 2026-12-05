import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Globe } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import { COUNTRY_MARKETS } from '@/data/brand';
import { LanguageCode } from '@/types';

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    t,
    openSearch,
    openCatalogueModal,
    language,
    setLanguage,
    market,
    setMarketCode,
  } = useLocale();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  const navItems = [
    { label: t.navCollections, to: '/collections' },
    { label: t.navProducts, to: '/products' },
    { label: t.navInspiration, to: '/inspiration' },
    { label: t.navProjects, to: '/projects' },
    { label: t.navKnowledge, to: '/knowledge-centre' },
    { label: t.navAbout, to: '/about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#242421]/65 to-transparent text-[#F6F4EF] border-b border-transparent'
            : 'bg-[#F6F4EF]/95 backdrop-blur-md text-[#242421] border-b border-[#E7E0D5]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl tracking-[0.14em] uppercase font-medium whitespace-nowrap shrink-0"
          >
            AURELIA SURFACES
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7 text-[13px] tracking-[0.04em] font-medium"
          >
            {navItems.map((item) => {
              const active =
                location.pathname === item.to ||
                location.pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active ? 'true' : 'false'}
                  className="nav-link-underline whitespace-nowrap shrink-0 py-1 transition-opacity hover:opacity-80"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Zone */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open search"
              className="p-2 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={openCatalogueModal}
              className={`hidden md:inline-flex text-xs uppercase tracking-[0.13em] font-medium whitespace-nowrap shrink-0 px-3 py-2 border transition-colors cursor-pointer ${
                isTransparent
                  ? 'border-[#F6F4EF]/40 text-[#F6F4EF] hover:bg-[#F6F4EF] hover:text-[#242421]'
                  : 'border-[#242421]/25 text-[#242421] hover:border-[#242421]'
              }`}
            >
              {t.requestCatalogue}
            </button>

            <Link
              to="/contact"
              className={`hidden sm:inline-flex text-xs uppercase tracking-[0.13em] font-medium whitespace-nowrap shrink-0 px-4 py-2.5 transition-colors ${
                isTransparent
                  ? 'bg-[#F6F4EF] text-[#242421] hover:bg-[#E7E0D5]'
                  : 'bg-[#242421] text-[#F6F4EF] hover:bg-[#A58B68]'
              }`}
            >
              {t.contactCta}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 -mr-2 cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-[#F6F4EF] text-[#242421] pt-24 pb-10 px-6 overflow-y-auto xl:hidden">
          <div className="max-w-xl mx-auto space-y-8">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E7E0D5]">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-4 font-serif text-2xl text-[#242421] flex items-center justify-between hover:text-[#A58B68] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans uppercase tracking-widest text-[#AAA69E]">
                    Explore
                  </span>
                </Link>
              ))}
              <Link
                to="/trade"
                className="py-4 font-serif text-2xl text-[#242421] flex items-center justify-between hover:text-[#A58B68]"
              >
                <span>Trade & Professionals</span>
                <span className="text-xs font-sans uppercase tracking-widest text-[#AAA69E]">
                  B2B
                </span>
              </Link>
              <Link
                to="/visibility-demo"
                className="py-4 font-serif text-2xl text-[#242421] flex items-center justify-between hover:text-[#A58B68]"
              >
                <span>GEO Visibility Concept</span>
                <span className="text-xs font-sans uppercase tracking-widest text-[#AAA69E]">
                  Demo
                </span>
              </Link>
            </nav>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCatalogueModal();
                }}
                className="w-full py-3.5 border border-[#242421] text-xs uppercase tracking-[0.14em] font-medium text-[#242421] cursor-pointer"
              >
                {t.requestCatalogue}
              </button>
              <Link
                to="/contact"
                className="w-full py-3.5 bg-[#242421] text-[#F6F4EF] text-center text-xs uppercase tracking-[0.14em] font-medium"
              >
                {t.contactCta}
              </Link>
            </div>

            <div className="border-t border-[#E7E0D5] pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#AAA69E] mb-2">
                  <Globe className="w-3.5 h-3.5" /> Market Region
                </label>
                <select
                  value={market.code}
                  onChange={(e) => setMarketCode(e.target.value)}
                  className="w-full bg-white border border-[#E7E0D5] px-3 py-2 text-sm text-[#242421]"
                >
                  {COUNTRY_MARKETS.map((m) => (
                    <option key={m.code} value={m.code}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#AAA69E] mb-2">
                  Language Interface
                </label>
                <div className="flex gap-2">
                  {(['EN', 'IT', 'FR', 'DE'] as LanguageCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLanguage(code)}
                      className={`flex-1 py-2 text-xs font-medium border cursor-pointer ${
                        language === code
                          ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                          : 'bg-white text-[#242421] border-[#E7E0D5]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
