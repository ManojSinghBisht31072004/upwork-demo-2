import { Link } from 'react-router-dom';
import { ArrowRight, Home, MapPin } from 'lucide-react';
import { HeroSearch } from '@/components/HeroSearch';
import { MarketSnapshotChart } from '@/components/MarketSnapshotChart';
import { PropertyCard } from '@/components/PropertyCard';
import { PropertyGrid } from '@/components/PropertyGrid';
import { APP_CONFIG } from '@/config';
import { getFeaturedProperties, getRecentProperties } from '@/services/propertyService';

const RESIDENTIAL_CATEGORIES = [
  { type: 'Detached House', note: 'Single-family homes with private lots' },
  { type: 'Semi-Detached', note: 'Urban paired homes in established neighbourhoods' },
  { type: 'Townhouse', note: 'Multi-level row and freehold townhomes' },
  { type: 'Condo', note: 'High-rise and boutique strata residences' },
  { type: 'Duplex', note: 'Multi-unit residential and income properties' },
];

export function HomesForSaleHomePage() {
  const featuredHomes = getFeaturedProperties('sale', 3);
  const recentHomes = getRecentProperties('sale', 4);

  return (
    <div>
      <HeroSearch portal="sale" />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Featured Homes for Sale */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38] sm:text-3xl">
                Featured Homes for Sale
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Sample detached residences, townhomes, and condominiums listed for purchase across Canada.
              </p>
            </div>
            <Link
              to="/homes-for-sale/search"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B5B84] hover:text-[#1E4668]"
            >
              <span>View all homes for sale</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7">
            <PropertyGrid properties={featuredHomes} layout="grid" />
          </div>
        </section>

        {/* Browse by Residential Property Type */}
        <section className="border-t border-slate-200 pt-14">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38]">
            Browse by Property Type
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Filter Canadian residential listings by home style.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RESIDENTIAL_CATEGORIES.map((item) => (
              <Link
                key={item.type}
                to={`/homes-for-sale/search?type=${encodeURIComponent(item.type)}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#2B5B84]/50 hover:shadow-sm"
              >
                <div>
                  <Home className="h-5 w-5 text-[#2B5B84]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-semibold text-[#0F1F38] group-hover:text-[#2B5B84]">
                    {item.type}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.note}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2B5B84]">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Canadian Locations */}
        <section className="border-t border-slate-200 pt-14">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38]">
            Popular Canadian Locations
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Jump directly into residential purchase inventory across Canada’s largest urban markets.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {APP_CONFIG.popularCities.map((city) => (
              <Link
                key={city.name}
                to={`/homes-for-sale/search?city=${encodeURIComponent(city.name)}`}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-[#0F1F38] aspect-4/3"
              >
                <img
                  src={city.image}
                  alt={`Homes for sale in ${city.name}, ${city.provinceFull}`}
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

        {/* Recently Listed Homes */}
        <section className="border-t border-slate-200 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38]">
                Recently Listed Homes
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Newest residential properties added to the sample for-sale catalog.
              </p>
            </div>
            <Link
              to="/homes-for-sale/search?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B5B84] hover:text-[#1E4668]"
            >
              <span>See all listings</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentHomes.map((home) => (
              <PropertyCard key={home.id} property={home} layout="grid" />
            ))}
          </div>
        </section>

        {/* Address Lookup Spotlight */}
        <section className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2B5B84]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Off-Market Address Profiles</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0F1F38]">
                Researching a specific Canadian street address?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Try searching addresses like 142 Rosedale Valley Road (Toronto) or 94 Clemow Avenue (Ottawa) to see how PropertyNorth presents sample property profiles when no active listing exists.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                to="/address-lookup"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F1F38] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#1B3152]"
              >
                <span>Try Address Lookup</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <MarketSnapshotChart portal="sale" />
      </div>
    </div>
  );
}
