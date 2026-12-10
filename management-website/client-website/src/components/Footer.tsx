import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../utils/config';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Owner Services', to: '/owner-services/hotels' },
  { label: 'Results', to: '/results' },
  { label: 'About Us', to: '/about' },
  { label: 'Resources', to: '/resources' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy', to: '/privacy' },
];

export function Footer() {
  return (
    <footer className="bg-[#161E35] text-[#9AA8C7] border-t border-white/8">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-[13px] text-[#9AA8C7]">
          <BrandLogo compact />
          <span>
            {SITE_CONFIG.copyright} · {SITE_CONFIG.region}
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]"
        >
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[#C8D0E0] hover:text-white underline decoration-white/30 underline-offset-4 hover:decoration-white transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
