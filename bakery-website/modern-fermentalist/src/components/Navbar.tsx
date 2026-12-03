import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';

interface NavbarProps {
  onOpenCart: () => void;
}

const PRIMARY_NAV = [
  { label: 'Bread Drops', to: '/bread-drops' },
  { label: 'Products', to: '/products' },
  { label: 'Seasonal', to: '/seasonal' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label : 'Admin', to: '/admin' }
];

const MOBILE_EXTRA_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Order Online', to: '/order' },
  { label: 'Events', to: '/events' },
  { label: 'FAQs', to: '/faqs' },
];

export function Navbar({ onOpenCart }: NavbarProps) {
  const { cartCount, siteContent } = useBakery();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const navigate = useNavigate();

  const handlePrimaryAction = () => {
    if (cartCount > 0) {
      onOpenCart();
    } else {
      navigate('/order');
    }
  };

  return (
    <div className="sticky top-0 z-40">
      {siteContent.announcementEnabled && !bannerDismissed && (
        <div className="bg-[#2A1E17] text-[#FAF7F2] text-[11px] sm:text-xs px-3.5 sm:px-4 py-1.5 sm:py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <p className="truncate text-[#FAF7F2]/90">{siteContent.announcementText}</p>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/order"
                className="underline underline-offset-4 text-[#FAF7F2] hover:text-[#E8DEC9] whitespace-nowrap"
              >
                Order now
              </Link>
              <button
                type="button"
                onClick={() => setBannerDismissed(true)}
                aria-label="Dismiss announcement"
                className="text-[#FAF7F2]/70 hover:text-[#FAF7F2] p-1 -mr-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#2A1E17]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-base sm:text-xl font-medium tracking-tight text-[#2A1E17] whitespace-nowrap shrink-0 truncate max-w-[185px] sm:max-w-none"
          >
            The Modern Fermentalist
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#5C473B]"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                    isActive
                      ? 'text-[#2A1E17] border-[#B45B3E]'
                      : 'border-transparent hover:text-[#2A1E17] hover:border-[#2A1E17]/25'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile/tablet menu toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 min-h-[40px] sm:min-h-[42px] rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs sm:text-sm font-medium hover:bg-[#3E2D23] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span className="tabular-nums">
                {cartCount > 0 ? `Bag (${cartCount})` : 'Shop Drop'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#2A1E17] hover:bg-[#2A1E17]/5 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile & Tablet Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#2A1E17]/10 bg-[#FAF7F2] px-4 sm:px-6 py-4 max-h-[calc(100dvh-7rem)] overflow-y-auto">
            <nav
              aria-label="Mobile navigation"
              className="grid grid-cols-1 sm:grid-cols-2 gap-1"
            >
              {[...MOBILE_EXTRA_NAV.slice(0, 2), ...PRIMARY_NAV, ...MOBILE_EXTRA_NAV.slice(2)].map(
                (item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-3.5 min-h-[44px] flex items-center rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EFE7DA] text-[#2A1E17]'
                          : 'text-[#5C473B] hover:bg-[#EFE7DA]/60 hover:text-[#2A1E17]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>
            <div className="pt-3 mt-3 border-t border-[#2A1E17]/10 flex items-center justify-between px-3.5">
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="min-h-[40px] inline-flex items-center text-xs font-medium text-[#7C685A] hover:text-[#2A1E17]"
              >
                Baker Admin Portal
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
                className="min-h-[40px] inline-flex items-center text-xs font-medium text-[#B45B3E] hover:text-[#94442B]"
              >
                View Bag ({cartCount})
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
