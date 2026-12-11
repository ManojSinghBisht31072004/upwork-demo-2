import { Link } from 'react-router-dom';
import { Linkedin, Youtube } from 'lucide-react';
import { FOOTER_LINKS } from '@/src/data/navigation';
import { SITE_CONFIG } from '@/src/config';

export default function Footer() {
  return (
    <footer className="bg-[#092B50] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-white/10">
          <Link to="/" className="inline-flex items-center shrink-0" aria-label="Telligent Solutions">
            <img
              src="/images/telligent-logo-white.svg"
              alt="Telligent Solutions"
              className="h-9 w-auto"
            />
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-200"
          >
            {FOOTER_LINKS.map((link, index) => (
              <span key={link.path} className="inline-flex items-center gap-5">
                <Link
                  to={link.path}
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
                {index < FOOTER_LINKS.length - 1 && (
                  <span className="text-white/25 hidden sm:inline" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telligent Solutions on LinkedIn"
                className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#A30D45] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telligent Solutions on X"
                className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#A30D45] flex items-center justify-center transition-colors text-xs font-bold"
              >
                X
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telligent Solutions on YouTube"
                className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#A30D45] flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
            <span className="text-sm italic font-medium text-white border-b-2 border-[#A30D45] pb-0.5 whitespace-nowrap">
              {SITE_CONFIG.footerTagline}
            </span>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-300">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. Workforce Transformation &amp;
            Business Consultancy · {SITE_CONFIG.location}.
          </p>
          <p className="text-slate-400">
            People · Process · Technology
          </p>
        </div>
      </div>
    </footer>
  );
}
