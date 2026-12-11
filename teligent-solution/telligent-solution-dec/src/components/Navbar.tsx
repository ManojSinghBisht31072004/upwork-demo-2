import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { PRIMARY_NAVIGATION } from '@/src/data/navigation';
import SearchModal from './SearchModal';

export default function Navbar() {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  const isPathActive = (itemPath: string, hasChildren?: boolean) => {
    if (itemPath === '/') return pathname === '/';
    if (hasChildren) return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
    return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A30D45] rounded-md"
            aria-label="Telligent Solutions Home"
          >
            <img
              src="/images/telligent-logo.svg"
              alt="Telligent Solutions"
              className="h-9 lg:h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            <Link
              to="/"
              className={`text-sm font-semibold whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                pathname === '/'
                  ? 'text-[#A30D45] border-[#A30D45]'
                  : 'text-[#092B50] border-transparent hover:text-[#A30D45]'
              }`}
            >
              Home
            </Link>

            {PRIMARY_NAVIGATION.map((item) => {
              const active = isPathActive(item.path, Boolean(item.children));
              const isOpen = openDropdown === item.label;

              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`text-sm font-semibold whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                      active
                        ? 'text-[#A30D45] border-[#A30D45]'
                        : 'text-[#092B50] border-transparent hover:text-[#A30D45]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A30D45] rounded-xs ${
                      active
                        ? 'text-[#A30D45] border-[#A30D45]'
                        : 'text-[#092B50] border-transparent hover:text-[#A30D45]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#A30D45]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      className="absolute left-0 top-full pt-2 w-80 z-50"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-2">
                        {item.children.map((child, idx) => {
                          const childActive = pathname === child.path;
                          return (
                            <Link
                              key={child.path}
                              to={child.path}
                              onClick={() => setOpenDropdown(null)}
                              className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                                idx === 0 ? 'border-b border-slate-100 mb-1 pb-3' : ''
                              } ${
                                childActive
                                  ? 'bg-[#F4F6F9] text-[#A30D45]'
                                  : 'hover:bg-[#F4F6F9] text-[#092B50]'
                              }`}
                            >
                              <div className="text-sm font-semibold leading-snug">
                                {child.label}
                              </div>
                              <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                                {child.description}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search services and insights"
              className="p-2.5 rounded-full text-[#092B50] hover:text-[#A30D45] hover:bg-[#F4F6F9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A30D45]"
            >
              <Search className="w-4 h-4" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Action Controls */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search services and insights"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#092B50] hover:bg-[#F4F6F9]"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#092B50] hover:bg-[#F4F6F9]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
              <Link
                to="/"
                className={`block px-3 py-3 rounded-lg text-base font-semibold ${
                  pathname === '/' ? 'bg-[#F4F6F9] text-[#A30D45]' : 'text-[#092B50]'
                }`}
              >
                Home
              </Link>

              {PRIMARY_NAVIGATION.map((item) => {
                if (!item.children) {
                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      className={`block px-3 py-3 rounded-lg text-base font-semibold ${
                        isPathActive(item.path)
                          ? 'bg-[#F4F6F9] text-[#A30D45]'
                          : 'text-[#092B50]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="rounded-lg overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-base font-semibold text-left ${
                        isPathActive(item.path, true)
                          ? 'bg-[#F4F6F9] text-[#A30D45]'
                          : 'text-[#092B50]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {expanded && (
                      <div className="pl-4 pr-2 pb-2 space-y-1 border-l border-slate-200 ml-3 mt-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                              pathname === child.path
                                ? 'text-[#A30D45] bg-[#F4F6F9]'
                                : 'text-slate-700 hover:text-[#092B50]'
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 mt-3 border-t border-slate-200">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
