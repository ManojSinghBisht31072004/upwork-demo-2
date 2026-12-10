import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  ABOUT_US_MENU,
  OWNER_SERVICES_MENU,
  RESOURCES_MENU,
} from '../data/siteData';
import type { NavDropdownItem } from '../types';

type OpenMenuKey = 'owner-services' | 'about' | 'resources' | null;

export function Navbar() {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<OpenMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isOwnerServicesActive = pathname.startsWith('/owner-services');
  const isAboutActive =
    pathname === '/about' || pathname === '/results' || pathname === '/careers';
  const isResourcesActive = pathname.startsWith('/resources');
  const isContactActive = pathname === '/contact';

  const renderDesktopDropdown = (
    menuKey: Exclude<OpenMenuKey, null>,
    label: string,
    items: NavDropdownItem[],
    isActive: boolean
  ) => {
    const isOpen = openMenu === menuKey;
    return (
      <div
        className="relative"
        onMouseEnter={() => setOpenMenu(menuKey)}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <button
          type="button"
          onClick={() => setOpenMenu(isOpen ? null : menuKey)}
          aria-expanded={isOpen}
          aria-haspopup="true"
          className={`inline-flex items-center gap-1 py-2 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C2AE] ${
            isActive || isOpen
              ? 'text-white'
              : 'text-[#C8D0E0] hover:text-white'
          }`}
        >
          <span
            className={
              isActive
                ? 'underline decoration-[#A8C2AE] decoration-2 underline-offset-8'
                : ''
            }
          >
            {label}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-150 ${
              isOpen ? 'rotate-180 text-[#A8C2AE]' : 'text-[#9AA8C7]'
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full pt-2 z-50 w-80">
            <div className="rounded-xl bg-[#161E35] border border-white/12 shadow-2xl p-2">
              {items.map((item) => {
                const itemActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpenMenu(null)}
                    className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                      itemActive
                        ? 'bg-white/10 text-white'
                        : 'text-[#D6DCE9] hover:bg-white/6 hover:text-white'
                    }`}
                  >
                    <div className="text-[13.5px] font-semibold leading-snug">
                      {item.label}
                    </div>
                    <div className="text-[12px] text-[#9AA8C7] mt-0.5 leading-snug">
                      {item.description}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#1D2742]/96 backdrop-blur-md border-b border-white/8"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        <Link
          to="/"
          aria-label="Popli Management Group Home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C2AE] rounded"
        >
          <BrandLogo />
        </Link>

        <div className="hidden md:flex items-center gap-7">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-7"
          >
            <Link
              to="/"
              className={`py-2 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C2AE] ${
                pathname === '/'
                  ? 'text-white underline decoration-[#A8C2AE] decoration-2 underline-offset-8'
                  : 'text-[#C8D0E0] hover:text-white'
              }`}
            >
              Home
            </Link>

            {renderDesktopDropdown(
              'owner-services',
              'Owner Services',
              OWNER_SERVICES_MENU,
              isOwnerServicesActive
            )}

            {renderDesktopDropdown(
              'about',
              'About Us',
              ABOUT_US_MENU,
              isAboutActive
            )}

            {renderDesktopDropdown(
              'resources',
              'Resources',
              RESOURCES_MENU,
              isResourcesActive
            )}
          </nav>

          <Link
            to="/contact"
            className={`px-4 py-2 rounded-md text-[13.5px] font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8C2AE] ${
              isContactActive
                ? 'bg-[#556F5B] hover:bg-[#49614F]'
                : 'bg-[#4B5CC4] hover:bg-[#3D4DB0]'
            }`}
          >
            Talk to us
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#161E35] border-t border-white/10 px-5 py-5 space-y-5 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <Link
              to="/"
              className={`block py-2.5 text-[15px] font-semibold ${
                pathname === '/' ? 'text-[#A8C2AE]' : 'text-white'
              }`}
            >
              Home
            </Link>
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-4">
            <div className="text-[11px] font-semibold tracking-wider uppercase text-[#9AA8C7] pb-1">
              Owner Services
            </div>
            {OWNER_SERVICES_MENU.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`block py-2 text-[14.5px] ${
                  pathname === item.to
                    ? 'text-[#A8C2AE] font-semibold'
                    : 'text-[#D6DCE9]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-4">
            <div className="text-[11px] font-semibold tracking-wider uppercase text-[#9AA8C7] pb-1">
              About Us
            </div>
            {ABOUT_US_MENU.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`block py-2 text-[14.5px] ${
                  pathname === item.to
                    ? 'text-[#A8C2AE] font-semibold'
                    : 'text-[#D6DCE9]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-4">
            <div className="text-[11px] font-semibold tracking-wider uppercase text-[#9AA8C7] pb-1">
              Resources
            </div>
            <Link
              to="/resources"
              className={`block py-2 text-[14.5px] ${
                isResourcesActive ? 'text-[#A8C2AE] font-semibold' : 'text-[#D6DCE9]'
              }`}
            >
              Guides &amp; Articles
            </Link>
          </div>

          <div className="pt-2 border-t border-white/10">
            <Link
              to="/contact"
              className="block w-full text-center py-3 rounded-md bg-[#4B5CC4] text-white font-semibold text-[15px]"
            >
              Talk to us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
