import { Link, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config';

export function MobileStickyBar() {
  const { pathname } = useLocation();

  if (pathname === '/quote' || pathname === '/owner-portal') {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#C5D8DF] bg-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-4px_16px_rgba(20,43,59,0.08)] md:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-2.5">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3 text-sm font-semibold text-[#142B3B] whitespace-nowrap"
        >
          <Phone className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
          <span className="tabular-nums">Call Now</span>
        </a>
        <Link
          to="/quote"
          className="flex min-h-11 flex-[1.4] items-center justify-center rounded-lg bg-[#142B3B] px-4 text-sm font-semibold text-white whitespace-nowrap"
        >
          Request Free Quote
        </Link>
      </div>
    </div>
  );
}
