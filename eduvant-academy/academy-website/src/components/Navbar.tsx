import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/src/config';
import { PROGRAMS } from '@/src/data/programs';
import { ProgramCategory } from '@/src/types';

interface NavbarProps {
  onOpenCounselling: () => void;
}

const MEGA_CATEGORIES: { category: ProgramCategory; description: string }[] = [
  {
    category: 'Indian Competitive',
    description: 'JEE Main & Advanced, NEET UG, CUET & National Entrances',
  },
  {
    category: 'International Entrance',
    description: 'Digital SAT, ACT, AP & Holistic Global Readiness',
  },
  {
    category: 'English Proficiency',
    description: 'IELTS Academic/General, TOEFL iBT & PTE Coaching',
  },
  {
    category: 'Study Abroad',
    description: 'Applications, Academic Counselling & Visa Readiness',
  },
];

export function Navbar({ onOpenCounselling }: NavbarProps) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const megaContainerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        megaContainerRef.current &&
        !megaContainerRef.current.contains(e.target as Node)
      ) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header
      ref={megaContainerRef}
      className="sticky top-0 z-40 border-b border-[#E4E0D8] bg-[#FAF9F6]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight text-[#0F2342] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2 sm:text-xl"
        >
          {SITE_CONFIG.brandName}
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((item) => {
            if ('hasMegaMenu' in item && item.hasMegaMenu) {
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    onClick={() => setMegaOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342] ${
                      location.pathname.startsWith('/programs')
                        ? 'text-[#0F2342] underline decoration-[#B68D40] decoration-2 underline-offset-8'
                        : 'text-slate-700 hover:text-[#0F2342]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        megaOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342] ${
                    isActive
                      ? 'text-[#0F2342] underline decoration-[#B68D40] decoration-2 underline-offset-8'
                      : 'text-slate-700 hover:text-[#0F2342]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCounselling}
            className="hidden rounded-md bg-[#0F2342] px-4 py-2.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#18335E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2 sm:inline-flex"
          >
            Book Counselling
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E4E0D8] bg-white text-[#0F2342] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Programs Mega Menu */}
      {megaOpen && (
        <div
          onMouseEnter={() => setMegaOpen(true)}
          onMouseLeave={() => setMegaOpen(false)}
          className="hidden border-t border-[#E4E0D8] bg-white shadow-lg lg:block"
        >
          <div className="mx-auto max-w-7xl px-8 py-8">
            <div className="mb-5 flex items-center justify-between border-b border-[#E4E0D8] pb-4">
              <div>
                <p className="font-display text-lg font-medium text-[#0F2342]">
                  Academic &amp; Test Preparation Tracks
                </p>
                <p className="text-xs text-slate-600">
                  Explore Indian competitive exams, international testing, English proficiency, and study-abroad mentorship.
                </p>
              </div>
              <Link
                to="/programs"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F2342] hover:text-[#9A742B] whitespace-nowrap"
              >
                <span>View All Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-8">
              {MEGA_CATEGORIES.map(({ category, description }) => {
                const categoryPrograms = PROGRAMS.filter((p) => p.category === category);
                return (
                  <div key={category} className="space-y-3">
                    <div>
                      <h3 className="font-sans text-xs font-semibold tracking-wider text-[#9A742B] uppercase">
                        {category}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">{description}</p>
                    </div>
                    <ul className="space-y-1.5">
                      {categoryPrograms.map((prog) => (
                        <li key={prog.slug}>
                          <Link
                            to={`/programs/${prog.slug}`}
                            className="block rounded py-1 text-sm text-slate-700 transition-colors hover:text-[#0F2342] hover:underline hover:decoration-[#B68D40] underline-offset-4"
                          >
                            {prog.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E4E0D8] bg-[#FAF9F6] px-4 py-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="space-y-1">
            {NAV_LINKS.map((item) => {
              if ('hasMegaMenu' in item && item.hasMegaMenu) {
                return (
                  <div key={item.to} className="py-1">
                    <button
                      type="button"
                      onClick={() => setMobileProgramsOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-base font-medium text-[#0F2342] hover:bg-[#F3F1EC]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileProgramsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileProgramsOpen && (
                      <div className="mt-1 space-y-1 pl-4">
                        <Link
                          to="/programs"
                          className="block rounded-md px-3 py-2 text-sm font-medium text-[#9A742B] hover:bg-[#F3F1EC]"
                        >
                          All Programs Overview
                        </Link>
                        {PROGRAMS.slice(0, 6).map((prog) => (
                          <Link
                            key={prog.slug}
                            to={`/programs/${prog.slug}`}
                            className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-[#F3F1EC]"
                          >
                            {prog.shortTitle}
                          </Link>
                        ))}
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
                    `block rounded-md px-3 py-2.5 text-base font-medium ${
                      isActive
                        ? 'bg-[#0F2342] text-[#FAF9F6]'
                        : 'text-slate-800 hover:bg-[#F3F1EC]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[#E4E0D8] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCounselling();
              }}
              className="w-full rounded-md bg-[#0F2342] px-4 py-3 text-sm font-medium text-[#FAF9F6] hover:bg-[#18335E]"
            >
              Book Counselling
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
