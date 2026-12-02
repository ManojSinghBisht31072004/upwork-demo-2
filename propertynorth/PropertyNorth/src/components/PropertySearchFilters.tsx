import { useState } from 'react';
import { SlidersHorizontal, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { AddressAutocomplete } from '@/components/AddressAutocomplete';
import type { PortalId, SearchFilters, SortOption } from '@/types/property';

interface PropertySearchFiltersProps {
  portal: PortalId;
  filters: SearchFilters;
  onChange: (next: SearchFilters) => void;
  onReset: () => void;
  onSelectProperty: (propertyId: string, label: string) => void;
  resultCount: number;
}

const CITIES = ['all', 'Toronto', 'Vancouver', 'Calgary', 'Ottawa', 'Montreal'];

const RENTAL_TYPES = ['all', 'Apartment', 'Condo', 'Townhouse', 'Detached House', 'Duplex'];
const SALE_TYPES = ['all', 'Detached House', 'Semi-Detached', 'Townhouse', 'Condo', 'Duplex'];
const COMMERCIAL_TYPES = [
  'all',
  'Office',
  'Retail',
  'Industrial',
  'Warehouse',
  'Restaurant',
  'Land',
  'Mixed-Use',
  'Other Commercial',
];

export function PropertySearchFilters({
  portal,
  filters,
  onChange,
  onReset,
  onSelectProperty,
  resultCount,
}: PropertySearchFiltersProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const propertyTypes =
    portal === 'commercial' ? COMMERCIAL_TYPES : portal === 'sale' ? SALE_TYPES : RENTAL_TYPES;

  function patch(partial: Partial<SearchFilters>) {
    onChange({ ...filters, ...partial });
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      {/* Top Row: Search Autocomplete + Sort + Mobile Expand */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1 lg:max-w-xl">
          <AddressAutocomplete
            value={filters.query ?? ''}
            onChange={(q) => patch({ query: q })}
            onSelectProperty={onSelectProperty}
            onSelectLocation={(loc) => patch({ query: loc })}
            portalScope={portal}
            placeholder="Filter by street address, city, neighbourhood, or postal code..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {portal === 'commercial' && (
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(['all', 'lease', 'sale'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => patch({ listingType: mode })}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                    (filters.listingType ?? 'all') === mode
                      ? 'bg-white text-[#0F1F38] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F1F38]'
                  }`}
                >
                  {mode === 'all' ? 'Sale & Lease' : mode === 'lease' ? 'For Lease' : 'For Sale'}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-medium text-slate-600 whitespace-nowrap">
              Sort by
            </label>
            <select
              id="sort-select"
              value={filters.sortBy ?? 'newest'}
              onChange={(e) => patch({ sortBy: e.target.value as SortOption })}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
            >
              <option value="newest">Newest Listed</option>
              <option value="price-asc">
                {portal === 'rentals' ? 'Rent: Low to High' : 'Price: Low to High'}
              </option>
              <option value="price-desc">
                {portal === 'rentals' ? 'Rent: High to Low' : 'Price: High to Low'}
              </option>
              {portal === 'commercial' && <option value="size-desc">Building Size: Largest</option>}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-[#0F1F38] hover:bg-slate-50 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Filters</span>
            {mobileExpanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Detailed Filter Controls */}
      <div className={`${mobileExpanded ? 'block' : 'hidden'} mt-4 border-t border-slate-100 pt-4 lg:block`}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {/* City */}
          <div>
            <label htmlFor="filter-city" className="mb-1 block text-xs font-medium text-slate-600">
              Canadian City
            </label>
            <select
              id="filter-city"
              value={filters.city ?? 'all'}
              onChange={(e) => patch({ city: e.target.value })}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city === 'all' ? 'All Cities' : city}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type / Category */}
          <div>
            <label htmlFor="filter-type" className="mb-1 block text-xs font-medium text-slate-600">
              {portal === 'commercial' ? 'Category' : 'Property Type'}
            </label>
            <select
              id="filter-type"
              value={filters.propertyType ?? 'all'}
              onChange={(e) => patch({ propertyType: e.target.value })}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
            >
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type}
                </option>
              ))}
            </select>
          </div>

          {/* Price Min */}
          <div>
            <label htmlFor="filter-min-price" className="mb-1 block text-xs font-medium text-slate-600">
              {portal === 'rentals'
                ? 'Min Monthly Rent'
                : portal === 'commercial' && filters.listingType === 'lease'
                  ? 'Min Rate ($/sq ft)'
                  : 'Min Price (CAD)'}
            </label>
            <input
              id="filter-min-price"
              type="number"
              min={0}
              step={portal === 'rentals' ? 100 : portal === 'sale' ? 50000 : 10}
              value={filters.minPrice ?? ''}
              onChange={(e) =>
                patch({ minPrice: e.target.value ? Number(e.target.value) : undefined })
              }
              placeholder="No min"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
            />
          </div>

          {/* Price Max */}
          <div>
            <label htmlFor="filter-max-price" className="mb-1 block text-xs font-medium text-slate-600">
              {portal === 'rentals'
                ? 'Max Monthly Rent'
                : portal === 'commercial' && filters.listingType === 'lease'
                  ? 'Max Rate ($/sq ft)'
                  : 'Max Price (CAD)'}
            </label>
            <input
              id="filter-max-price"
              type="number"
              min={0}
              step={portal === 'rentals' ? 100 : portal === 'sale' ? 50000 : 10}
              value={filters.maxPrice ?? ''}
              onChange={(e) =>
                patch({ maxPrice: e.target.value ? Number(e.target.value) : undefined })
              }
              placeholder="No max"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
            />
          </div>

          {/* Residential Bedrooms/Bathrooms OR Commercial Sizes */}
          {portal !== 'commercial' ? (
            <>
              <div>
                <label htmlFor="filter-beds" className="mb-1 block text-xs font-medium text-slate-600">
                  Bedrooms
                </label>
                <select
                  id="filter-beds"
                  value={filters.minBedrooms ?? ''}
                  onChange={(e) =>
                    patch({ minBedrooms: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                >
                  <option value="">Any</option>
                  <option value="1">1+ Bed</option>
                  <option value="2">2+ Beds</option>
                  <option value="3">3+ Beds</option>
                  <option value="4">4+ Beds</option>
                </select>
              </div>
              <div>
                <label htmlFor="filter-baths" className="mb-1 block text-xs font-medium text-slate-600">
                  Bathrooms
                </label>
                <select
                  id="filter-baths"
                  value={filters.minBathrooms ?? ''}
                  onChange={(e) =>
                    patch({ minBathrooms: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                >
                  <option value="">Any</option>
                  <option value="1">1+ Bath</option>
                  <option value="2">2+ Baths</option>
                  <option value="3">3+ Baths</option>
                  <option value="4">4+ Baths</option>
                </select>
              </div>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="filter-bldg-size" className="mb-1 block text-xs font-medium text-slate-600">
                  Min Building Size
                </label>
                <select
                  id="filter-bldg-size"
                  value={filters.minBuildingSize ?? ''}
                  onChange={(e) =>
                    patch({ minBuildingSize: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
                >
                  <option value="">Any</option>
                  <option value="2500">2,500+ sq ft</option>
                  <option value="5000">5,000+ sq ft</option>
                  <option value="10000">10,000+ sq ft</option>
                  <option value="25000">25,000+ sq ft</option>
                </select>
              </div>
              <div>
                <label htmlFor="filter-lot-size" className="mb-1 block text-xs font-medium text-slate-600">
                  Min Lot Size
                </label>
                <select
                  id="filter-lot-size"
                  value={filters.minLotSize ?? ''}
                  onChange={(e) =>
                    patch({ minLotSize: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
                >
                  <option value="">Any</option>
                  <option value="5000">5,000+ sq ft</option>
                  <option value="15000">15,000+ sq ft</option>
                  <option value="40000">40,000+ sq ft</option>
                </select>
              </div>
            </>
          )}
        </div>

        {/* Secondary portal-specific filters row */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
          <div className="flex flex-wrap items-center gap-3">
            {/* Parking (all portals) */}
            <div className="flex items-center gap-2">
              <label htmlFor="filter-parking" className="text-xs font-medium text-slate-600">
                Parking
              </label>
              <select
                id="filter-parking"
                value={filters.minParking ?? ''}
                onChange={(e) =>
                  patch({ minParking: e.target.value ? Number(e.target.value) : undefined })
                }
                className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
              >
                <option value="">Any</option>
                <option value="1">1+ Space</option>
                <option value="2">2+ Spaces</option>
                {portal === 'commercial' && <option value="10">10+ Spaces</option>}
              </select>
            </div>

            {/* Rentals-only extras */}
            {portal === 'rentals' && (
              <>
                <div className="flex items-center gap-2">
                  <label htmlFor="filter-furnished" className="text-xs font-medium text-slate-600">
                    Furnishing
                  </label>
                  <select
                    id="filter-furnished"
                    value={filters.furnished ?? 'any'}
                    onChange={(e) =>
                      patch({
                        furnished: e.target.value as 'any' | 'furnished' | 'unfurnished',
                      })
                    }
                    className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                  >
                    <option value="any">Any</option>
                    <option value="furnished">Furnished</option>
                    <option value="unfurnished">Unfurnished</option>
                  </select>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(filters.petFriendly)}
                    onChange={(e) => patch({ petFriendly: e.target.checked })}
                    className="h-4 w-4 rounded border-slate-300 text-[#2B5B84] focus:ring-[#2B5B84]"
                  />
                  <span>Pet-friendly only</span>
                </label>

                <div className="flex items-center gap-2">
                  <label htmlFor="filter-available" className="text-xs font-medium text-slate-600">
                    Available by
                  </label>
                  <input
                    id="filter-available"
                    type="date"
                    value={filters.availableBy ?? ''}
                    onChange={(e) => patch({ availableBy: e.target.value || undefined })}
                    className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                  />
                </div>
              </>
            )}

            {/* For-Sale-only lot size */}
            {portal === 'sale' && (
              <div className="flex items-center gap-2">
                <label htmlFor="filter-sale-lot" className="text-xs font-medium text-slate-600">
                  Min Lot Size
                </label>
                <select
                  id="filter-sale-lot"
                  value={filters.minLotSize ?? ''}
                  onChange={(e) =>
                    patch({ minLotSize: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
                >
                  <option value="">Any Lot</option>
                  <option value="2000">2,000+ sq ft</option>
                  <option value="3000">3,000+ sq ft</option>
                  <option value="5000">5,000+ sq ft</option>
                </select>
              </div>
            )}

            {/* Include unlisted Canadian address records toggle for residential */}
            {portal !== 'commercial' && (
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={Boolean(filters.includeUnlisted)}
                  onChange={(e) => patch({ includeUnlisted: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-[#2B5B84] focus:ring-[#2B5B84]"
                />
                <span>Include off-market Canadian address records</span>
              </label>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {resultCount} {resultCount === 1 ? 'property' : 'properties'}
            </span>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B5B84] hover:text-[#1E4668] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset all</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
