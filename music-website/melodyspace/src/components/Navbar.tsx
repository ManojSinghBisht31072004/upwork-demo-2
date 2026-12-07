import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { APP_CONFIG } from '@/src/config';
import { useApp } from '@/src/context/AppContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser } = useApp();
  const location = useLocation();

  const dashboardPath =
    currentUser.role === 'teacher'
      ? '/dashboard/teacher'
      : currentUser.role === 'admin'
        ? '/dashboard/admin'
        : '/dashboard/student';

  const navLinks = [
    { label: 'Courses', to: '/courses' },
    { label: 'Instructors', to: '/#instructors' },
    { label: 'Practice Room', to: '/dashboard/student?section=practice' },
    { label: 'Pricing', to: '/#pricing' },
    { label: 'Dashboard', to: dashboardPath },
  ];

  const isActive = (to: string) => {
    if (to.startsWith('/#')) return false;
    return location.pathname === to.split('?')[0];
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D6] bg-[#F8F5EF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark only */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#102D26] focus-visible:rounded-md"
        >
          <img
            src={APP_CONFIG.images.logo}
            alt="MelodySpace mark"
            className="h-8 w-8 rounded-lg"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-xl font-semibold tracking-tight text-[#102D26]">
            {APP_CONFIG.name}
          </span>
        </Link>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#202722]/80"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#102D26] ${
                isActive(item.to)
                  ? 'text-[#102D26] underline decoration-[#C47B50] decoration-2 underline-offset-8'
                  : 'hover:underline hover:decoration-[#C47B50]/60 hover:underline-offset-8'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/auth"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#102D26] px-4 py-2 text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#1A4238] whitespace-nowrap shrink-0"
          >
            Sign In
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8D1C5] text-[#102D26] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E0D6] bg-[#F8F5EF] px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#202722] hover:bg-[#EFEAE0]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#E5E0D6] mt-2">
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-[#102D26] px-4 py-2.5 text-sm font-medium text-[#F8F5EF]"
              >
                Sign In or Switch Demo Role
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
