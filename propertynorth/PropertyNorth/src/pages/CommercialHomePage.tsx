import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Factory, Landmark, Store, UtensilsCrossed, Warehouse } from 'lucide-react';
import { HeroSearch } from '@/components/HeroSearch';
import { MarketSnapshotChart } from '@/components/MarketSnapshotChart';
import { PropertyCard } from '@/components/PropertyCard';
import { PropertyGrid } from '@/components/PropertyGrid';
import { getFeaturedProperties, getRecentProperties } from '@/services/propertyService';

const COMMERCIAL_SECTORS = [
  { type: 'Office', icon: Building2, note: 'Downtown Class-A towers and boutique suites' },
  { type: 'Retail', icon: Store, note: 'High-street flagship and neighbourhood CRUs' },
  { type: 'Industrial', icon: Factory, note: 'Logistics parks and clear-span manufacturing' },
  { type: 'Warehouse', icon: Warehouse, note: 'Distribution bays with truck-level loading' },
  { type: 'Restaurant', icon: UtensilsCrossed, note: 'Ventilated hospitality and dining storefronts' },
  { type: 'Mixed-Use', icon: Landmark, note: 'Main-street retail with upper residential income' },
];

export function CommercialHomePage() {
  const featuredCommercial = getFeaturedProperties('commercial', 3);
  const recentCommercial = getRecentProperties('commercial', 4);

  return (
    <div>
      <HeroSearch portal="commercial" />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Featured Commercial Properties */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38] sm:text-3xl">
                Featured Commercial Spaces
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Sample office, industrial, and retail assets available for lease or purchase across Canada.
              </p>
            </div>
            <Link
              to="/commercial/search"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B5B84] hover:text-[#1E4668]"
            >
              <span>Explore all commercial listings</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7">
            <PropertyGrid properties={featuredCommercial} layout="grid" />
          </div>
        </section>

        {/* Commercial Property Categories */}
        <section className="border-t border-slate-200 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38]">
                Commercial Asset Categories
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Filter Canadian commercial real estate by operational use, clear height, and lot dimensions.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm font-semibold">
              <Link to="/commercial/search?listingType=lease" className="text-[#2B5B84] hover:underline">
                For Lease
              </Link>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <Link to="/commercial/search?listingType=sale" className="text-[#2B5B84] hover:underline">
                For Sale
              </Link>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMMERCIAL_SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <Link
                  key={sector.type}
                  to={`/commercial/search?type=${encodeURIComponent(sector.type)}`}
                  className="group flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#2B5B84]/50 hover:shadow-sm"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4F9] text-[#2B5B84]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#0F1F38] group-hover:text-[#2B5B84]">
                        {sector.type}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{sector.note}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2B5B84]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recently Added Commercial Listings */}
        <section className="border-t border-slate-200 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1F38]">
                Recently Listed Commercial Assets
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Latest commercial sale and lease listings in our sample Canadian portfolio.
              </p>
            </div>
            <Link
              to="/commercial/search?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B5B84] hover:text-[#1E4668]"
            >
              <span>View full commercial catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentCommercial.map((item) => (
              <PropertyCard key={item.id} property={item} layout="grid" />
            ))}
          </div>
        </section>

        <MarketSnapshotChart portal="commercial" />
      </div>
    </div>
  );
}
