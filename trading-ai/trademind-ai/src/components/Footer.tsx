import {Link} from 'react-router-dom';
import {APP_CONFIG} from '@/config';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050A10]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src="/img/trademind-logo.svg"
                alt="TradeMind AI"
                className="h-8 w-8"
                referrerPolicy="no-referrer"
              />
              <span className="font-display text-lg font-bold text-white">
                {APP_CONFIG.brandName}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {APP_CONFIG.tagline} Structured equities education, concept explanations, and
              simulated market practice.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Education</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/courses" className="hover:text-[#39F05A] transition-colors">
                  Course Catalogue
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-[#39F05A] transition-colors">
                  Market Insights
                </Link>
              </li>
              <li>
                <Link to="/ai-assistant" className="hover:text-[#39F05A] transition-colors">
                  AI Learning Assistant
                </Link>
              </li>
              <li>
                <Link to="/simulator" className="hover:text-[#39F05A] transition-colors">
                  Trading Simulator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Account</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/dashboard" className="hover:text-[#39F05A] transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#39F05A] transition-colors">
                  User Profile
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#39F05A] transition-colors">
                  Login &amp; Register
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Company &amp; Legal</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-[#39F05A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#39F05A] transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/legal" className="hover:text-[#39F05A] transition-colors">
                  Privacy Policy &amp; Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {APP_CONFIG.brandName}. Educational prototype only —
            market charts and simulator funds are simulated and do not constitute financial advice.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <Link to="/legal" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
