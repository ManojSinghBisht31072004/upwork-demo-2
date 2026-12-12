import {ChevronDown, Menu, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {APP_CONFIG} from '@/config';
import {useAppState} from '@/context/AppContext';

export default function Navbar() {
  const {user} = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'ai' | 'resources' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navLinkClass = ({isActive}: {isActive: boolean}) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1.5 border-b-2 ${
      isActive
        ? 'text-[#39F05A] border-[#39F05A]'
        : 'text-slate-300 border-transparent hover:text-white'
    }`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-white/10 bg-[#070D14]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Mark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39F05A] rounded-md"
        >
          <img
            src="/img/trademind-logo.svg"
            alt="TradeMind AI logo"
            className="h-8 w-8 shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-lg font-bold tracking-tight text-white">
            {APP_CONFIG.brandName}
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6"
        >
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>

          <NavLink to="/courses" className={navLinkClass}>
            Courses
          </NavLink>

          {/* AI Tools Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'ai' ? null : 'ai')}
              aria-expanded={openDropdown === 'ai'}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium py-1.5 transition-colors ${
                location.pathname.startsWith('/ai-assistant') ||
                location.pathname.startsWith('/simulator')
                  ? 'text-[#39F05A]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>AI Tools</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openDropdown === 'ai' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'ai' && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-xl border border-white/10 bg-[#0D1722] p-2 shadow-xl">
                <Link
                  to="/ai-assistant"
                  className="block rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5 hover:text-[#39F05A] transition-colors"
                >
                  <div className="font-medium">AI Learning Assistant</div>
                  <div className="text-xs text-slate-400">
                    Concept explanations &amp; Q&amp;A
                  </div>
                </Link>
                <Link
                  to="/simulator"
                  className="block rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5 hover:text-[#39F05A] transition-colors"
                >
                  <div className="font-medium">Trading Simulator</div>
                  <div className="text-xs text-slate-400">
                    Risk-free $100k paper practice
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'resources' ? null : 'resources')
              }
              aria-expanded={openDropdown === 'resources'}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium py-1.5 transition-colors ${
                location.pathname.startsWith('/insights') ||
                location.pathname.startsWith('/legal')
                  ? 'text-[#39F05A]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openDropdown === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'resources' && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-xl border border-white/10 bg-[#0D1722] p-2 shadow-xl">
                <Link
                  to="/insights"
                  className="block rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5 hover:text-[#39F05A] transition-colors"
                >
                  <div className="font-medium">Market Education</div>
                  <div className="text-xs text-slate-400">
                    Patterns, indicators &amp; guides
                  </div>
                </Link>
                <Link
                  to="/legal"
                  className="block rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5 hover:text-[#39F05A] transition-colors"
                >
                  <div className="font-medium">Privacy, Terms &amp; Security</div>
                  <div className="text-xs text-slate-400">
                    Policies &amp; architecture docs
                  </div>
                </Link>
              </div>
            )}
          </div>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Auth & Primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {user ? (
            <>
              <Link
                to="/profile"
                className="whitespace-nowrap shrink-0 rounded-lg border border-white/15 px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors"
              >
                {user.name.split(' ')[0]}
              </Link>
              <Link
                to="/dashboard"
                className="whitespace-nowrap shrink-0 rounded-lg bg-[#39F05A] px-4 py-2 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors"
              >
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="whitespace-nowrap shrink-0 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="whitespace-nowrap shrink-0 rounded-lg bg-[#39F05A] px-4 py-2 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-200 hover:bg-white/5"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0D1722] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              to="/"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Home
            </Link>
            <Link
              to="/courses"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Courses
            </Link>
            <Link
              to="/ai-assistant"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              AI Learning Assistant
            </Link>
            <Link
              to="/simulator"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Trading Simulator
            </Link>
            <Link
              to="/insights"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Market Education &amp; Insights
            </Link>
            <Link
              to="/about"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Contact
            </Link>
            <Link
              to="/legal"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Privacy &amp; Terms
            </Link>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              {user ? (
                <>
                  <Link
                    to="/profile"
                    className="rounded-lg border border-white/15 px-3 py-2.5 text-center text-sm font-medium text-slate-200"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/dashboard"
                    className="rounded-lg bg-[#39F05A] px-3 py-2.5 text-center text-sm font-semibold text-[#041008]"
                  >
                    Dashboard
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="rounded-lg border border-white/15 px-3 py-2.5 text-center text-sm font-medium text-slate-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="rounded-lg bg-[#39F05A] px-3 py-2.5 text-center text-sm font-semibold text-[#041008]"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
