import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Heart, Menu, User, X } from 'lucide-react';
import { SITE_CONFIG } from '../config';

interface HeaderProps {
  savedCount: number;
  onOpenFavourites: () => void;
  onOpenAccount: () => void;
}

const NAV_LINKS = [
  { label: 'Destinationer', to: '/#destinationer' },
  { label: 'Resor', to: '/resor?destination=kreta&airport=Stockholm+Arlanda&nights=7&adults=2' },
  { label: 'Hotell', to: '/resor?type=Boutiquehotell' },
  { label: 'Inspiration', to: '/inspiration' },
];

export function Header({
  savedCount,
  onOpenFavourites,
  onOpenAccount,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8F7F3]/95 backdrop-blur-sm border-b border-[#242724]/12'
          : 'bg-[#F8F7F3] border-b border-[#242724]/8'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <Link
          to="/"
          className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-tight text-[#183D32] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D32]"
        >
          {SITE_CONFIG.brandName}
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Huvudnavigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#242724]/80"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="hover:text-[#183D32] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#183D32]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Right actions (Language, Saved, Account) */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-[#242724]/75 whitespace-nowrap shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
            {SITE_CONFIG.languageLabel}
          </span>

          <button
            type="button"
            onClick={onOpenFavourites}
            aria-label={`Sparade resor (${savedCount})`}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#242724] hover:text-[#183D32] hover:bg-[#E9E1D5]/60 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Heart
              className={`w-4 h-4 ${savedCount > 0 ? 'fill-[#183D32] text-[#183D32]' : 'text-[#242724]/80'}`}
              strokeWidth={1.75}
            />
            <span className="hidden sm:inline">Sparade</span>
            {savedCount > 0 ? (
              <span className="tabular-nums text-[#183D32] font-semibold">
                ({savedCount})
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Mitt konto"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#183D32] border border-[#183D32]/25 hover:border-[#183D32] hover:bg-[#DCE5DC]/40 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <User className="w-4 h-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Konto</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Stäng meny' : 'Öppna meny'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#242724] hover:bg-[#E9E1D5]/60 rounded-md transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen ? (
        <div className="md:hidden border-t border-[#242724]/10 bg-[#F8F7F3] px-4 py-4">
          <nav aria-label="Mobilnavigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="py-3 px-2 text-base font-medium text-[#242724] hover:text-[#183D32] border-b border-[#242724]/8 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex items-center justify-between text-xs text-[#242724]/70 px-2">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
                Språk: {SITE_CONFIG.languageLabel}
              </span>
              <span>Valuta: SEK</span>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
