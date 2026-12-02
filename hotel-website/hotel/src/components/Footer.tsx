import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';

export function Footer() {
  return (
    <footer className="bg-[#183D32] text-[#F8F7F3] mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F8F7F3]/15">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <Link
              to="/"
              className="font-editorial text-3xl font-semibold tracking-tight text-[#F8F7F3] inline-block"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="text-sm text-[#DCE5DC]/90 leading-relaxed max-w-sm">
              Oberoende svensk jämförelsetjänst för paketresor, handplockade hotell och semestererbjudanden från etablerade researrangörer.
            </p>
            <p className="text-xs text-[#DCE5DC]/70 leading-relaxed max-w-sm">
              {SITE_CONFIG.demoNote}
            </p>
          </div>

          {/* Popular Destinations */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#DCE5DC]/75">
              Populära destinationer
            </h3>
            <ul className="space-y-2 text-sm text-[#F8F7F3]/90">
              <li>
                <Link to="/resor?destination=kreta" className="hover:text-[#DCE5DC] transition-colors">
                  Kreta, Grekland
                </Link>
              </li>
              <li>
                <Link to="/resor?destination=mallorca" className="hover:text-[#DCE5DC] transition-colors">
                  Mallorca, Spanien
                </Link>
              </li>
              <li>
                <Link to="/resor?destination=rhodos" className="hover:text-[#DCE5DC] transition-colors">
                  Rhodos, Grekland
                </Link>
              </li>
              <li>
                <Link to="/resor?destination=antalya" className="hover:text-[#DCE5DC] transition-colors">
                  Antalya, Turkiet
                </Link>
              </li>
              <li>
                <Link to="/resor?destination=gran-canaria" className="hover:text-[#DCE5DC] transition-colors">
                  Gran Canaria, Spanien
                </Link>
              </li>
              <li>
                <Link to="/resor?destination=madeira" className="hover:text-[#DCE5DC] transition-colors">
                  Madeira, Portugal
                </Link>
              </li>
            </ul>
          </div>

          {/* Inspiration & Guides */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#DCE5DC]/75">
              Reseguider
            </h3>
            <ul className="space-y-2 text-sm text-[#F8F7F3]/90">
              <li>
                <Link to="/inspiration" className="hover:text-[#DCE5DC] transition-colors">
                  Alla reseguider
                </Link>
              </li>
              <li>
                <Link to="/inspiration#guide-crete-south" className="hover:text-[#DCE5DC] transition-colors">
                  Kretas sydkust
                </Link>
              </li>
              <li>
                <Link to="/inspiration#guide-mallorca-tramuntana" className="hover:text-[#DCE5DC] transition-colors">
                  Serra de Tramuntana
                </Link>
              </li>
              <li>
                <Link to="/inspiration#guide-madeira-levadas" className="hover:text-[#DCE5DC] transition-colors">
                  Madeiras levador
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Company */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#DCE5DC]/75">
              Om ResaNord
            </h3>
            <ul className="space-y-2 text-sm text-[#F8F7F3]/90">
              <li>
                <Link to="/information#om-oss" className="hover:text-[#DCE5DC] transition-colors">
                  Om oss
                </Link>
              </li>
              <li>
                <Link to="/information#kontakt" className="hover:text-[#DCE5DC] transition-colors">
                  Kontakt ({SITE_CONFIG.contactEmail})
                </Link>
              </li>
              <li>
                <Link to="/information#integritet" className="hover:text-[#DCE5DC] transition-colors">
                  Integritetspolicy
                </Link>
              </li>
              <li>
                <Link to="/information#villkor" className="hover:text-[#DCE5DC] transition-colors">
                  Användarvillkor
                </Link>
              </li>
              <li>
                <Link to="/information#affiliate" className="hover:text-[#DCE5DC] transition-colors">
                  Information om affiliatelänkar
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DCE5DC]/75">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Alla rättigheter förbehållna.</p>
          <p>Priser anges i svenska kronor (SEK) per person baserat på två vuxna som delar rum.</p>
        </div>
      </div>
    </footer>
  );
}
