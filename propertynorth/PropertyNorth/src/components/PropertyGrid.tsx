import { RotateCcw, SearchX } from 'lucide-react';
import { PropertyCard } from '@/components/PropertyCard';
import type { PropertyRecord } from '@/types/property';

interface PropertyGridProps {
  properties: PropertyRecord[];
  layout?: 'grid' | 'list';
  emptyTitle?: string;
  emptyDescription?: string;
  onResetFilters?: () => void;
}

export function PropertyGrid({
  properties,
  layout = 'grid',
  emptyTitle = 'No matching properties found',
  emptyDescription = 'Adjust your price range, bedrooms, property type, or search area to explore more sample Canadian properties.',
  onResetFilters,
}: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-14 text-center">
        <SearchX className="mx-auto h-9 w-9 text-slate-400" aria-hidden="true" />
        <h3 className="mt-4 font-display text-lg font-semibold text-[#0F1F38]">{emptyTitle}</h3>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">{emptyDescription}</p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#2B5B84] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E4668]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={
        layout === 'list'
          ? 'flex flex-col gap-5'
          : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
      }
    >
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} layout={layout} />
      ))}
    </div>
  );
}
