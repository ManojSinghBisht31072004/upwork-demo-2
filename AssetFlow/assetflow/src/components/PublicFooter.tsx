import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../config';
import { BrandLogo } from './BrandLogo';

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrandLogo variant="light" />
            <p className="mt-3 max-w-md text-sm text-slate-600 leading-relaxed">
              {APP_CONFIG.tagline} A commercial asset finance operations prototype
              illustrating how Microsoft Outlook, SharePoint, Teams, Power Automate,
              and Copilot could streamline deal triage.
            </p>
            <p className="mt-4 text-xs text-slate-500 max-w-md leading-relaxed">
              Demonstration Notice: This website is an illustrative frontend prototype.
              It is not affiliated with, endorsed by, or officially certified by
              Microsoft Corporation, nor connected to live lender APIs.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Quick Links</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-[#1D63ED] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-[#1D63ED] transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#1D63ED] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <a href="/#about" className="hover:text-[#1D63ED] transition-colors">
                  About
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Interactive Prototype</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/dashboard" className="hover:text-[#1D63ED] transition-colors">
                  Operations Dashboard
                </Link>
              </li>
              <li>
                <Link to="/dashboard/applications" className="hover:text-[#1D63ED] transition-colors">
                  Applications Queue
                </Link>
              </li>
              <li>
                <Link to="/dashboard/documents" className="hover:text-[#1D63ED] transition-colors">
                  Document Verification
                </Link>
              </li>
              <li>
                <Link to="/dashboard/lenders" className="hover:text-[#1D63ED] transition-colors">
                  Lender Matching
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>© {APP_CONFIG.copyrightYear} {APP_CONFIG.brandName}. Demonstration Prototype.</p>
          <div className="flex items-center gap-6">
            <Link to="/signin" className="hover:text-slate-900 transition-colors">
              Staff Sign In
            </Link>
            <Link to="/dashboard/settings" className="hover:text-slate-900 transition-colors">
              Architecture Blueprint
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
