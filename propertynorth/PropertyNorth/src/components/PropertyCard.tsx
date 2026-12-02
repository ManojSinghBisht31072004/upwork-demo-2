import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Heart } from 'lucide-react';
import { PropertyStatusBadge } from '@/components/PropertyStatusBadge';
import { usePropertyState } from '@/context/PropertyContext';
import type { PropertyRecord } from '@/types/property';
import { formatPropertyPrice, formatSqFt, isListedStatus } from '@/utils/formatters';

interface PropertyCardProps {
  property: PropertyRecord;
  layout?: 'grid' | 'list';
}

export function PropertyCard({ property, layout = 'grid' }: PropertyCardProps) {
  const { isSaved, toggleSaved } = usePropertyState();
  const saved = isSaved(property.id);
  const [imgError, setImgError] = useState(false);

  const primaryImage = property.images[0];
  const isCommercial = property.category === 'commercial';
  const listed = isListedStatus(property.listingStatus);

  const specs: string[] = [];
  if (isCommercial) {
    if (property.buildingSizeSqFt) specs.push(formatSqFt(property.buildingSizeSqFt));
    if (property.lotSizeSqFt) specs.push(`Lot ${formatSqFt(property.lotSizeSqFt)}`);
    if (property.parkingSpaces != null) specs.push(`${property.parkingSpaces} parking`);
  } else {
    if (property.bedrooms != null) {
      specs.push(`${property.bedrooms} ${property.bedrooms === 1 ? 'bed' : 'beds'}`);
    }
    if (property.bathrooms != null) {
      specs.push(`${property.bathrooms} ${property.bathrooms === 1 ? 'bath' : 'baths'}`);
    }
    if (property.buildingSizeSqFt) {
      specs.push(formatSqFt(property.buildingSizeSqFt));
    }
  }

  function handleSaveClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(property.id);
  }

  const imageBlock = (
    <div
      className={`relative overflow-hidden bg-slate-100 ${
        layout === 'list' ? 'aspect-4/3 w-full sm:w-72 shrink-0' : 'aspect-4/3 w-full'
      }`}
    >
      {!imgError && primaryImage ? (
        <img
          src={primaryImage.url}
          alt={primaryImage.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-4 text-center text-slate-500">
          <Building2 className="h-8 w-8 text-slate-400" aria-hidden="true" />
          <span className="mt-2 text-xs font-medium">{property.address}</span>
        </div>
      )}

      <button
        type="button"
        onClick={handleSaveClick}
        aria-label={saved ? `Remove ${property.address} from saved properties` : `Save ${property.address}`}
        aria-pressed={saved}
        className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#0F1F38] shadow-xs backdrop-blur-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B5B84]"
      >
        <Heart
          className={`h-4 w-4 ${saved ? 'fill-[#2B5B84] text-[#2B5B84]' : 'text-slate-600'}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );

  return (
    <Link
      to={`/property/${property.id}`}
      className={`group flex overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B5B84] ${
        layout === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      {imageBlock}

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-500">
              {property.propertyType}
            </span>
            <PropertyStatusBadge status={property.listingStatus} />
          </div>

          <div className="mt-2 flex items-baseline justify-between gap-2">
            <p
              className={`font-display text-lg font-bold tabular-nums tracking-tight ${
                listed ? 'text-[#0F1F38]' : 'text-slate-600'
              }`}
            >
              {formatPropertyPrice(property)}
            </p>
            {property.category === 'residential-rental' && property.availableDate && (
              <span className="text-xs text-slate-500 whitespace-nowrap">
                Avail. {property.availableDate}
              </span>
            )}
          </div>

          <h3 className="mt-1.5 font-display text-base font-semibold text-[#0F1F38] group-hover:text-[#2B5B84] transition-colors">
            {property.unit ? `${property.address}, ${property.unit}` : property.address}
          </h3>

          <p className="mt-0.5 text-sm text-slate-600">
            {property.neighbourhood} · {property.city}, {property.provinceCode}{' '}
            <span className="font-mono text-xs text-slate-500">{property.postalCode}</span>
          </p>

          {layout === 'list' && (
            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {property.description}
            </p>
          )}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3">
          {specs.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 tabular-nums">
              {specs.map((spec, index) => (
                <React.Fragment key={spec}>
                  {index > 0 && (
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{spec}</span>
                </React.Fragment>
              ))}
            </div>
          ) : (
            <span className="text-xs text-slate-500">
              Sample Canadian address record · View details
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
