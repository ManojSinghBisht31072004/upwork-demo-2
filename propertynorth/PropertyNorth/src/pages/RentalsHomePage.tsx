import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { HeroSearch } from '@/components/HeroSearch';
import { MarketSnapshotChart } from '@/components/MarketSnapshotChart';
import { PropertyCard } from '@/components/PropertyCard';
import { PropertyGrid } from '@/components/PropertyGrid';
import { APP_CONFIG } from '@/config';
import { getFeaturedProperties, getRecentProperties } from '@/services/propertyService';

export function RentalsHomePage() {
  const featuredRentals = getFeaturedProperties('rentals', 3);
  const recentRentals = getRecentProperties('rentals', 4);

  return (
    <div>
      <HeroSearch portal="rentals" />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Featured Rental Properties */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38] sm:text-3xl">
                Featured Rental Properties
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Sample apartments, condos, and townhomes currently available for lease across Canada.
              </p>
            </div>
            <Link
              to="/rentals/search"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B5B84] hover:text-[#1E4668]"
            >
              <span>View all rentals</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7">
            <PropertyGrid properties={featuredRentals} layout="grid" />
          </div>
        </section>

        {/* Popular Canadian Cities */}
        <section className="border-t border-slate-200 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38]">
                Popular Canadian Rental Cities
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Explore rental availability in five major Canadian metropolitan regions.
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {APP_CONFIG.popularCities.map((city) => (
              <Link
                key={city.name}
                to={`/rentals/search?city=${encodeURIComponent(city.name)}`}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-[#0F1F38] aspect-4/3"
              >
                <img
                  src={city.image}
                  alt={`${city.name}, ${city.provinceFull}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#091426]/85 via-[#091426]/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-4 bottom-4 left-4">
                  <p className="font-display text-lg font-bold text-white">{city.name}</p>
                  <p className="text-xs text-slate-200">{city.provinceFull}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recently Added Rentals */}
        <section className="border-t border-slate-200 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38]">
                Recently Added Rentals
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Latest residential leases added to the PropertyNorth sample index.
              </p>
            </div>
            <Link
              to="/rentals/search?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B5B84] hover:text-[#1E4668]"
            >
              <span>Browse newest</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentRentals.map((rental) => (
              <PropertyCard key={rental.id} property={rental} layout="grid" />
            ))}
          </div>
        </section>

        {/* Canadian Address-Based Lookup Feature Spotlight */}
        <section className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2B5B84]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Canadian Address Search</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0F1F38]">
                Look up any Canadian address — listed or off-market
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Search by street address or postal code to inspect sample property records even when a residence is not currently listed for rent or sale, then explore comparable active properties nearby.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                to="/address-lookup"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F1F38] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#1B3152]"
              >
                <span>Open Address Lookup</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Sample Market Snapshot Chart */}
        <MarketSnapshotChart portal="rentals" />
      </div>
    </div>
  );
}
