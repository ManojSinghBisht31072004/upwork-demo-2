import { Check, Info, MapPin } from 'lucide-react';
import type { PropertyRecord } from '@/types/property';
import { formatShortDate, formatSqFt, isListedStatus } from '@/utils/formatters';

interface PropertyDetailsProps {
  property: PropertyRecord;
}

export function PropertyDetails({ property }: PropertyDetailsProps) {
  const listed = isListedStatus(property.listingStatus);
  const isCommercial = property.category === 'commercial';

  const specs: Array<{ label: string; value: string }> = [
    { label: 'Property Type', value: property.propertyType },
    { label: 'Listing Status', value: property.listingStatus },
  ];

  if (!isCommercial) {
    if (property.bedrooms != null) specs.push({ label: 'Bedrooms', value: String(property.bedrooms) });
    if (property.bathrooms != null) specs.push({ label: 'Bathrooms', value: String(property.bathrooms) });
  }

  if (property.buildingSizeSqFt) {
    specs.push({ label: isCommercial ? 'Building Size' : 'Interior Area', value: formatSqFt(property.buildingSizeSqFt) });
  }

  if (property.lotSizeSqFt) {
    specs.push({
      label: 'Lot Size',
      value: property.lotDimensions
        ? `${formatSqFt(property.lotSizeSqFt)} (${property.lotDimensions})`
        : formatSqFt(property.lotSizeSqFt),
    });
  }

  if (property.parkingSpaces != null) {
    specs.push({
      label: 'Parking',
      value: property.parkingSpaces === 0 ? 'Street / Transit' : `${property.parkingSpaces} spaces`,
    });
  }

  if (property.yearBuilt) {
    specs.push({ label: 'Year Built (Sample)', value: String(property.yearBuilt) });
  }

  if (property.category === 'residential-rental') {
    if (property.furnished !== undefined) {
      specs.push({ label: 'Furnishing', value: property.furnished ? 'Furnished' : 'Unfurnished' });
    }
    if (property.petFriendly !== undefined) {
      specs.push({ label: 'Pets', value: property.petFriendly ? 'Pet-friendly' : 'No pets listed' });
    }
    if (property.availableDate) {
      specs.push({ label: 'Available Date', value: formatShortDate(property.availableDate) });
    }
  }

  if (isCommercial) {
    if (property.zoning) specs.push({ label: 'Zoning', value: property.zoning });
    if (property.clearHeightFt) specs.push({ label: 'Clear Ceiling Height', value: `${property.clearHeightFt} ft` });
    if (property.loadingDocks != null) specs.push({ label: 'Loading Docks', value: `${property.loadingDocks} dock-level` });
  }

  return (
    <div className="space-y-10">
      {/* Unlisted / Unavailable Clear Disclosure */}
      {!listed && (
        <section
          aria-label="Listing status notice"
          className="rounded-xl border border-slate-200 bg-slate-50 p-6"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2B5B84]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-semibold text-[#0F1F38]">
                {property.listingStatus === 'Listing Information Unavailable'
                  ? 'Active listing information is currently unavailable'
                  : 'No active rental or sale listing for this address'}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {property.unlistedNote ||
                  'This Canadian address appears in the PropertyNorth sample property directory, but does not currently have an active rental or for-sale listing.'}
              </p>
              <p className="mt-2.5 text-xs text-slate-500">
                Demonstration data notice: PropertyNorth does not display estimated market valuations, ownership details, mortgage history, or municipal tax records in this prototype.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Property Overview & Description */}
      <section>
        <h2 className="font-display text-xl font-bold text-[#0F1F38]">Property Overview</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">
          {property.description}
        </p>
      </section>

      {/* Specifications Table */}
      <section className="border-t border-slate-200 pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#0F1F38]">
            Property Specifications
          </h2>
          <span className="text-xs text-slate-500">Sample demonstration attributes</span>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {specs.map((spec) => (
            <div key={spec.label} className="border-b border-slate-100 pb-3">
              <dt className="text-xs font-medium text-slate-500">{spec.label}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#0F1F38] tabular-nums">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Features & Amenities */}
      <section className="grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0F1F38]">
            {isCommercial ? 'Building Highlights' : 'Property Features'}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {property.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B5B84]" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-[#0F1F38]">
            Amenities & Surroundings
          </h2>
          <ul className="mt-4 space-y-2.5">
            {property.amenities.map((amenity) => (
              <li key={amenity} className="flex items-start gap-2.5 text-sm text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <span>{amenity}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visual Location & Neighbourhood Map Placeholder */}
      <section className="border-t border-slate-200 pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#0F1F38]">Location & Neighbourhood</h2>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {property.coordinates.lat.toFixed(4)}° N, {Math.abs(property.coordinates.lng).toFixed(4)}° W
          </span>
        </div>

        <p className="mt-2 text-sm text-slate-600">
          {property.neighbourhood}, {property.city}, {property.province} · Postal Code{' '}
          <span className="font-mono font-medium text-[#0F1F38]">{property.postalCode}</span>
        </p>

        {/* Clean Architectural SVG Map Visual Placeholder */}
        <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-200 bg-[#F4F7FA]">
          <svg
            viewBox="0 0 800 300"
            className="h-64 w-full object-cover"
            role="img"
            aria-label={`Illustrative neighbourhood map placeholder for ${property.address}, ${property.city}`}
          >
            <rect width="800" height="300" fill="#F1F5F9" />
            {/* Park & Water shapes */}
            <path d="M 0 215 Q 190 185 360 235 T 800 220 L 800 300 L 0 300 Z" fill="#DDE8F3" />
            <rect x="520" y="32" width="160" height="96" rx="12" fill="#E3EFE6" />
            <rect x="64" y="42" width="120" height="72" rx="10" fill="#E3EFE6" />

            {/* Architectural street grid */}
            <g stroke="#FFFFFF" strokeWidth="6" fill="none">
              <line x1="0" y1="90" x2="800" y2="90" />
              <line x1="0" y1="165" x2="800" y2="165" />
              <line x1="180" y1="0" x2="180" y2="300" />
              <line x1="400" y1="0" x2="400" y2="300" />
              <line x1="610" y1="0" x2="610" y2="300" />
            </g>
            <g stroke="#CBD5E1" strokeWidth="1.5" fill="none" strokeDasharray="4 4">
              <line x1="0" y1="128" x2="800" y2="128" />
              <line x1="290" y1="0" x2="290" y2="300" />
              <line x1="505" y1="0" x2="505" y2="300" />
            </g>

            {/* Location focus rings */}
            <circle cx="400" cy="145" r="44" fill="#2B5B84" fillOpacity="0.12" />
            <circle cx="400" cy="145" r="22" fill="#2B5B84" fillOpacity="0.22" />
            <circle cx="400" cy="145" r="8" fill="#0F1F38" stroke="#FFFFFF" strokeWidth="3" />
          </svg>

          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200/90 bg-white/95 px-4 py-2.5 backdrop-blur-xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F1F38]">
              <MapPin className="h-4 w-4 shrink-0 text-[#2B5B84]" aria-hidden="true" />
              <span>
                {property.address}, {property.city}, {property.provinceCode}
              </span>
            </div>
            <span className="text-xs text-slate-500">
              Visual map preview · Live mapping ready for provider integration
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
