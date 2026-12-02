import { Link } from 'react-router-dom';
import { APP_CONFIG } from '@/config';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link
              to="/rentals"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F1F38]"
            >
              <img
                src="/img/logo.svg"
                alt=""
                className="h-7 w-7"
                width={28}
                height={28}
                referrerPolicy="no-referrer"
              />
              <span className="font-display">{APP_CONFIG.brandName}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {APP_CONFIG.tagline}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Unified Canadian real estate platform architecture connecting residential rentals, residential sales, and commercial assets.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#0F1F38]">Property Portals</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/rentals" className="hover:text-[#0F1F38]">
                  Residential Rentals
                </Link>
              </li>
              <li>
                <Link to="/homes-for-sale" className="hover:text-[#0F1F38]">
                  Residential For Sale
                </Link>
              </li>
              <li>
                <Link to="/commercial" className="hover:text-[#0F1F38]">
                  Commercial Real Estate
                </Link>
              </li>
              <li>
                <Link to="/address-lookup" className="hover:text-[#0F1F38]">
                  Canadian Address Lookup
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#0F1F38]">Canadian Cities</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {APP_CONFIG.popularCities.map((city) => (
                <li key={city.name}>
                  <Link
                    to={`/homes-for-sale/search?city=${encodeURIComponent(city.name)}`}
                    className="hover:text-[#0F1F38]"
                  >
                    {city.name}, {city.province}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#0F1F38]">Your Activity</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/saved" className="hover:text-[#0F1F38]">
                  Saved Properties
                </Link>
              </li>
              <li>
                <Link to="/rentals/search" className="hover:text-[#0F1F38]">
                  Search All Rentals
                </Link>
              </li>
              <li>
                <Link to="/homes-for-sale/search" className="hover:text-[#0F1F38]">
                  Search Homes for Sale
                </Link>
              </li>
              <li>
                <Link to="/commercial/search" className="hover:text-[#0F1F38]">
                  Search Commercial Spaces
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-500">
          <p>{APP_CONFIG.demoNotice}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} {APP_CONFIG.brandName}. Prototype demonstration — not affiliated with CREA, MLS®, or REALTOR.ca.
          </p>
        </div>
      </div>
    </footer>
  );
}
