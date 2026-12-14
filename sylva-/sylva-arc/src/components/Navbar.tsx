import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CLUB_CONFIG } from '@/config';
import { useLanguage } from '@/hooks/useLanguage';

interface NavbarProps {
  onNavigateSection: (sectionId: string, routePath: string) => void;
  onOpenJoinModal: () => void;
}

export function Navbar({ onNavigateSection, onOpenJoinModal }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'home', path: '/', label: t.nav.home },
    { id: 'about', path: '/about', label: t.nav.about },
    { id: 'training', path: '/training', label: t.nav.training },
    { id: 'gallery', path: '/gallery', label: t.nav.gallery },
    { id: 'contact', path: '/contact', label: t.nav.contact },
  ];

  const handleNavClick = (id: string, path: string) => {
    setMobileOpen(false);
    navigate(path);
    onNavigateSection(id, path);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'border-b border-[#B89A62]/20 bg-[#172D23]/95 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0F1F18]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home', '/');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-serif text-xl font-semibold tracking-wide text-[#F1EBDD] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A62] sm:text-2xl"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#B89A62]"
          >
            <path d="M20 46C28 36 28 28 20 18" stroke="#F1EBDD" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="18" x2="20" y2="46" stroke="currentColor" strokeWidth="1.8" />
            <line x1="14" y1="32" x2="50" y2="32" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M44 26.5L51 32L44 37.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{CLUB_CONFIG.clubName[language]}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id, item.path);
              }}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 text-sm font-medium text-[#F1EBDD]/88 transition-colors duration-150 hover:border-[#B89A62] hover:text-[#F1EBDD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A62]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + Primary CTA */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="flex items-center border border-[#F1EBDD]/20 bg-[#0F1F18]/50 p-0.5 rounded-sm"
          >
            <button
              type="button"
              onClick={() => setLanguage('uk')}
              className={`whitespace-nowrap shrink-0 px-2.5 py-1 text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                language === 'uk'
                  ? 'bg-[#B89A62] text-[#172D23]'
                  : 'text-[#F1EBDD]/75 hover:text-[#F1EBDD]'
              }`}
            >
              UA
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`whitespace-nowrap shrink-0 px-2.5 py-1 text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-[#B89A62] text-[#172D23]'
                  : 'text-[#F1EBDD]/75 hover:text-[#F1EBDD]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenJoinModal}
            className="whitespace-nowrap shrink-0 rounded-sm bg-[#B89A62] px-4 py-2 text-sm font-semibold text-[#172D23] transition-colors duration-150 hover:bg-[#D4BA86] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1EBDD] cursor-pointer"
          >
            {t.nav.join}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex shrink-0 items-center gap-2.5 lg:hidden">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="flex items-center border border-[#F1EBDD]/25 bg-[#0F1F18]/60 p-0.5 rounded-sm"
          >
            <button
              type="button"
              onClick={() => setLanguage('uk')}
              className={`px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                language === 'uk' ? 'bg-[#B89A62] text-[#172D23]' : 'text-[#F1EBDD]/80'
              }`}
            >
              UA
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                language === 'en' ? 'bg-[#B89A62] text-[#172D23]' : 'text-[#F1EBDD]/80'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#F1EBDD]/20 text-[#F1EBDD] transition-colors hover:bg-[#F1EBDD]/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#B89A62]/20 bg-[#172D23] px-5 pb-6 pt-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#F1EBDD]/10">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id, item.path);
                }}
                className="py-3.5 text-base font-medium text-[#F1EBDD] transition-colors hover:text-[#B89A62]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenJoinModal();
            }}
            className="mt-4 w-full rounded-sm bg-[#B89A62] px-5 py-3 text-center text-sm font-semibold text-[#172D23] transition-colors hover:bg-[#D4BA86] cursor-pointer"
          >
            {t.nav.join}
          </button>
        </div>
      )}
    </header>
  );
}
