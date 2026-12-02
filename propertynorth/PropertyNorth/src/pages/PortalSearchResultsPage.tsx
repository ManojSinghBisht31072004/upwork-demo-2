import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, LayoutGrid, List } from 'lucide-react';
import { PropertyGrid } from '@/components/PropertyGrid';
import { PropertySearchFilters } from '@/components/PropertySearchFilters';
import { WebsiteSwitcher } from '@/components/WebsiteSwitcher';
import { PORTAL_CONFIGS } from '@/config';
import { usePropertyState } from '@/context/PropertyContext';
import { searchProperties } from '@/services/propertyService';
import type { PortalId, SearchFilters, SortOption } from '@/types/property';

interface PortalSearchResultsPageProps {
  portal: PortalId;
}

function parseFiltersFromParams(params: URLSearchParams, portal: PortalId): SearchFilters {
  const num = (key: string) => {
    const val = params.get(key);
    if (!val) return undefined;
    const parsed = Number(val);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
  };

  return {
    query: params.get('q') ?? '',
    city: params.get('city') ?? 'all',
    propertyType: params.get('type') ?? 'all',
    listingType:
      portal === 'commercial'
        ? ((params.get('listingType') as 'all' | 'sale' | 'lease') ?? 'all')
        : undefined,
    minPrice: num('minPrice'),
    maxPrice: num('maxPrice'),
    minBedrooms: num('beds'),
    minBathrooms: num('baths'),
    minParking: num('parking'),
    furnished: (params.get('furnished') as 'any' | 'furnished' | 'unfurnished') ?? 'any',
    petFriendly: params.get('pets') === 'true',
    availableBy: params.get('availableBy') ?? undefined,
    minBuildingSize: num('minBuilding'),
    minLotSize: num('minLot'),
    sortBy: (params.get('sort') as SortOption) ?? 'newest',
    includeUnlisted: params.get('unlisted') === 'true',
  };
}

function serializeFiltersToParams(filters: SearchFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.query?.trim()) params.set('q', filters.query.trim());
  if (filters.city && filters.city !== 'all') params.set('city', filters.city);
  if (filters.propertyType && filters.propertyType !== 'all') params.set('type', filters.propertyType);
  if (filters.listingType && filters.listingType !== 'all') params.set('listingType', filters.listingType);
  if (filters.minPrice) params.set('minPrice', String(filters.minPrice));
  if (filters.maxPrice) params.set('maxPrice', String(filters.maxPrice));
  if (filters.minBedrooms) params.set('beds', String(filters.minBedrooms));
  if (filters.minBathrooms) params.set('baths', String(filters.minBathrooms));
  if (filters.minParking) params.set('parking', String(filters.minParking));
  if (filters.furnished && filters.furnished !== 'any') params.set('furnished', filters.furnished);
  if (filters.petFriendly) params.set('pets', 'true');
  if (filters.availableBy) params.set('availableBy', filters.availableBy);
  if (filters.minBuildingSize) params.set('minBuilding', String(filters.minBuildingSize));
  if (filters.minLotSize) params.set('minLot', String(filters.minLotSize));
  if (filters.sortBy && filters.sortBy !== 'newest') params.set('sort', filters.sortBy);
  if (filters.includeUnlisted) params.set('unlisted', 'true');
  return params;
}

export function PortalSearchResultsPage({ portal }: PortalSearchResultsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addRecentSearch } = usePropertyState();
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const config = PORTAL_CONFIGS[portal];
  const filters = useMemo(
    () => parseFiltersFromParams(searchParams, portal),
    [searchParams, portal]
  );

  const results = useMemo(() => searchProperties(portal, filters), [portal, filters]);

  function handleFiltersChange(next: SearchFilters) {
    setSearchParams(serializeFiltersToParams(next), { replace: true });
  }

  function handleResetFilters() {
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  function handleSelectProperty(propertyId: string, label: string) {
    addRecentSearch(label, portal, propertyId);
    navigate(`/property/${propertyId}`);
  }

  return (
    <div className="bg-[#F8FAFC] min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Context Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center">
          <div>
            <Link
              to={config.route}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B5B84] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {config.label} Home</span>
            </Link>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F1F38] sm:text-3xl">
              {config.label} Search Results
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Showing <span className="font-semibold text-[#0F1F38] tabular-nums">{results.length}</span>{' '}
              sample {results.length === 1 ? 'property' : 'properties'}
              {filters.city && filters.city !== 'all' ? ` in ${filters.city}` : ' across Canada'}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <WebsiteSwitcher activePortal={portal} variant="toolbar" />
          </div>
        </div>

        {/* Filter Panel */}
        <div className="mt-6">
          <PropertySearchFilters
            portal={portal}
            filters={filters}
            onChange={handleFiltersChange}
            onReset={handleResetFilters}
            onSelectProperty={handleSelectProperty}
            resultCount={results.length}
          />
        </div>

        {/* View Switcher Row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            All listings and specifications shown below are sample prototype records.
          </p>

          <div
            role="group"
            aria-label="Results view layout"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setLayout('grid')}
              aria-pressed={layout === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                layout === 'grid'
                  ? 'bg-[#EEF4F9] text-[#0F1F38]'
                  : 'text-slate-600 hover:text-[#0F1F38]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setLayout('list')}
              aria-pressed={layout === 'list'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                layout === 'list'
                  ? 'bg-[#EEF4F9] text-[#0F1F38]'
                  : 'text-slate-600 hover:text-[#0F1F38]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>List</span>
            </button>
          </div>
        </div>

        {/* Property Listing Grid / List */}
        <div className="mt-5">
          <PropertyGrid
            properties={results}
            layout={layout}
            onResetFilters={handleResetFilters}
          />
        </div>
      </div>
    </div>
  );
}
