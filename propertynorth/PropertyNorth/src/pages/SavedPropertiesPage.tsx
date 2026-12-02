import { Link } from 'react-router-dom';
import { Clock, Heart, Trash2 } from 'lucide-react';
import { PropertyGrid } from '@/components/PropertyGrid';
import { usePropertyState } from '@/context/PropertyContext';
import { getPropertyById } from '@/services/propertyService';
import type { PropertyRecord } from '@/types/property';

export function SavedPropertiesPage() {
  const { savedIds, recentSearches, clearRecentSearches } = usePropertyState();

  const savedProperties = savedIds
    .map((id) => getPropertyById(id))
    .filter((item): item is PropertyRecord => Boolean(item));

  return (
    <div className="bg-[#F8FAFC] min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F1F38]">
            Saved Properties & Recent Searches
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Stored locally in your browser so you can compare properties across Residential Rentals, Homes for Sale, and Commercial Real Estate.
          </p>
        </div>

        {/* Saved Properties */}
        <section>
          <div className="mb-5 flex items-center gap-2">
            <Heart className="h-5 w-5 text-[#2B5B84]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#0F1F38]">
              Saved Properties ({savedProperties.length})
            </h2>
          </div>

          {savedProperties.length > 0 ? (
            <PropertyGrid properties={savedProperties} layout="grid" />
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
              <p className="font-display text-base font-semibold text-[#0F1F38]">
                No saved properties yet
              </p>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
                Tap the heart icon on any rental, home for sale, commercial asset, or address record to bookmark it here.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/rentals"
                  className="rounded-lg bg-[#2B5B84] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E4668]"
                >
                  Explore Rentals
                </Link>
                <Link
                  to="/homes-for-sale"
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0F1F38] hover:bg-slate-50"
                >
                  Explore Homes for Sale
                </Link>
                <Link
                  to="/commercial"
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0F1F38] hover:bg-slate-50"
                >
                  Explore Commercial
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* Recent Searches */}
        <section className="border-t border-slate-200 pt-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#2B5B84]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#0F1F38]">
                Recent Searches ({recentSearches.length})
              </h2>
            </div>
            {recentSearches.length > 0 && (
              <button
                type="button"
                onClick={clearRecentSearches}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F1F38]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear history</span>
              </button>
            )}
          </div>

          {recentSearches.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {recentSearches.map((item) => {
                const targetHref = item.propertyId
                  ? `/property/${item.propertyId}`
                  : item.portal === 'commercial'
                    ? `/commercial/search?q=${encodeURIComponent(item.query)}`
                    : item.portal === 'sale'
                      ? `/homes-for-sale/search?q=${encodeURIComponent(item.query)}`
                      : item.portal === 'rentals'
                        ? `/rentals/search?q=${encodeURIComponent(item.query)}`
                        : '/address-lookup';

                return (
                  <Link
                    key={item.id}
                    to={targetHref}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3.5 hover:border-[#2B5B84]/50"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0F1F38]">{item.query}</p>
                      <p className="mt-0.5 text-xs text-slate-500 capitalize">
                        {item.portal.replace('-', ' ')}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#2B5B84] shrink-0">Open</span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Your recent address and city searches will appear here automatically.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
