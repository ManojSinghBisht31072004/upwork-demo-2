import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PropertyCard } from '@/components/PropertyCard';
import type { PropertyRecord } from '@/types/property';

interface SimilarPropertiesProps {
  properties: PropertyRecord[];
  title?: string;
  subtitle?: string;
  viewAllRoute?: string;
  viewAllLabel?: string;
}

export function SimilarProperties({
  properties,
  title = 'Similar Properties Nearby',
  subtitle = 'Active sample listings in comparable Canadian neighbourhoods.',
  viewAllRoute,
  viewAllLabel = 'Explore more listings',
}: SimilarPropertiesProps) {
  if (properties.length === 0) return null;

  return (
    <section className="border-t border-slate-200 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F1F38]">{title}</h2>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
        {viewAllRoute && (
          <Link
            to={viewAllRoute}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B5B84] hover:text-[#1E4668]"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((item) => (
          <PropertyCard key={item.id} property={item} layout="grid" />
        ))}
      </div>
    </section>
  );
}
