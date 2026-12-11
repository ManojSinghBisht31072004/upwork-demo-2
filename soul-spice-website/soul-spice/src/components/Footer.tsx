import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { SAMPLE_RATES_NOTICE } from '@/data/currencies';

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3Z" />
    </svg>
  );
}

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Events', to: '/events' },
  { label: 'Order Online', to: '/order' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#FFF2D8]/10 bg-[#042419] text-[#FFF2D8]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/images/logo-palm.svg"
              alt="Soul & Spice emblem"
              className="h-9 w-9 shrink-0"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl text-[#FFF2D8] whitespace-nowrap">
                {APP_CONFIG.brandName}
              </span>
              <span className="text-[10px] tracking-[0.14em] text-[#FFC928]/85 whitespace-nowrap mt-0.5">
                {APP_CONFIG.brandSubtitle}
              </span>
            </div>
          </Link>

          {/* Footer Links */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#FFF2D8]/85"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-colors hover:text-[#FFC928] whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social Links & Tagline */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-5 shrink-0">
            <div className="flex items-center gap-2.5">
              <a
                href={APP_CONFIG.socialLinks[1].href}
                target="_blank"
                rel="noreferrer"
                aria-label="Soul & Spice on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF2D8]/10 text-[#FFF2D8] transition-colors hover:bg-[#FFC928] hover:text-[#073B2A]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={APP_CONFIG.socialLinks[0].href}
                target="_blank"
                rel="noreferrer"
                aria-label="Soul & Spice on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF2D8]/10 text-[#FFF2D8] transition-colors hover:bg-[#FFC928] hover:text-[#073B2A]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={APP_CONFIG.socialLinks[2].href}
                target="_blank"
                rel="noreferrer"
                aria-label="Soul & Spice on TikTok"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF2D8]/10 text-[#FFF2D8] transition-colors hover:bg-[#FFC928] hover:text-[#073B2A]"
              >
                <TikTokIcon />
              </a>
              <a
                href={APP_CONFIG.socialLinks[3].href}
                target="_blank"
                rel="noreferrer"
                aria-label="Soul & Spice on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF2D8]/10 text-[#FFF2D8] transition-colors hover:bg-[#FFC928] hover:text-[#073B2A]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <span className="font-display text-lg text-[#FFC928] whitespace-nowrap">
              {APP_CONFIG.footerTagline}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#FFF2D8]/10 pt-5 text-xs text-[#FFF2D8]/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {APP_CONFIG.brandName}. Demo storefront prototype — orders and pop-up details shown are sample data.
          </p>
          <p className="text-center sm:text-right">{SAMPLE_RATES_NOTICE}</p>
        </div>
      </div>
    </footer>
  );
}
