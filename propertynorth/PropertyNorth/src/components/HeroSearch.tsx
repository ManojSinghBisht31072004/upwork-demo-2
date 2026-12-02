import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AddressAutocomplete } from '@/components/AddressAutocomplete';
import { WebsiteSwitcher } from '@/components/WebsiteSwitcher';
import { PORTAL_CONFIGS } from '@/config';
import { usePropertyState } from '@/context/PropertyContext';
import type { PortalId } from '@/types/property';

interface HeroSearchProps {
  portal: PortalId;
}

export function HeroSearch({ portal }: HeroSearchProps) {
  const navigate = useNavigate();
  const { addRecentSearch } = usePropertyState();
  const config = PORTAL_CONFIGS[portal];

  const [query, setQuery] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [commercialListingType, setCommercialListingType] = useState<'all' | 'sale' | 'lease'>('all');
  const [minBuildingSize, setMinBuildingSize] = useState('');
  const [minLotSize, setMinLotSize] = useState('');

  function handleSelectProperty(propertyId: string, label: string) {
    addRecentSearch(label, portal, propertyId);
    navigate(`/property/${propertyId}`);
  }

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const params = new URLSearchParams();

    if (query.trim()) {
      params.set('q', query.trim());
      addRecentSearch(query.trim(), portal);
    }
    if (propertyType !== 'all') params.set('type', propertyType);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);

    if (portal === 'commercial') {
      if (commercialListingType !== 'all') params.set('listingType', commercialListingType);
      if (minBuildingSize) params.set('minBuilding', minBuildingSize);
      if (minLotSize) params.set('minLot', minLotSize);
    } else {
      if (bedrooms) params.set('beds', bedrooms);
      if (bathrooms) params.set('baths', bathrooms);
    }

    const qs = params.toString();
    navigate(qs ? `${config.searchRoute}?${qs}` : config.searchRoute);
  }

  const quickAddressExamples =
    portal === 'commercial'
      ? [
          { label: '345 Bay St, Toronto', id: 'pn-comm-tor-201' },
          { label: '1450 Derwent Way SE, Calgary', id: 'pn-comm-cal-202' },
          { label: '1085 Robson St, Vancouver', id: 'pn-comm-van-203' },
        ]
      : portal === 'sale'
        ? [
            { label: '64 Lawrence Cres, Toronto', id: 'pn-sale-tor-101' },
            { label: '142 Rosedale Valley Rd (Unlisted)', id: 'pn-rec-tor-301' },
            { label: '218 Second Ave, Ottawa', id: 'pn-sale-ott-103' },
          ]
        : [
            { label: '215 Fort York Blvd, Toronto', id: 'pn-rent-tor-001' },
            { label: '2840 W 12th Ave, Vancouver (Unlisted)', id: 'pn-rec-van-302' },
            { label: '1124 12 Ave SW, Calgary', id: 'pn-rent-cal-003' },
          ];

  return (
    <section className="relative overflow-visible bg-[#0F1F38]">
      {/* Architectural hero photography with measured contrast scrim */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={config.heroImage}
          alt={config.heroImageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#091426]/82 via-[#0F1F38]/76 to-[#091426]/88"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <WebsiteSwitcher activePortal={portal} variant="hero" />

          <h1
            className="mt-6 font-display font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)', lineHeight: 1.1 }}
          >
            {config.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {config.subheadline}
          </p>
        </div>

        {/* Search Bar Card */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-xl border border-slate-200/90 bg-white p-4 shadow-xl sm:p-5"
        >
          {portal === 'commercial' && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
              <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                {(['all', 'lease', 'sale'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setCommercialListingType(mode)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      commercialListingType === mode
                        ? 'bg-white text-[#0F1F38] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F1F38]'
                    }`}
                  >
                    {mode === 'all' ? 'All Commercial' : mode === 'lease' ? 'For Lease' : 'For Sale'}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500">
                Office, Retail, Industrial, Warehouse, Restaurant, Land & Mixed-Use
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Address / City / Postal Autocomplete */}
            <div className="lg:col-span-5">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Location or Canadian Address
              </label>
              <AddressAutocomplete
                value={query}
                onChange={setQuery}
                onSelectProperty={handleSelectProperty}
                onSelectLocation={(loc) => {
                  setQuery(loc);
                }}
                onSubmitQuery={() => handleSubmit()}
                portalScope={portal}
                placeholder={
                  portal === 'commercial'
                    ? 'Address, city, or postal code (e.g. 345 Bay St, Calgary)'
                    : 'Address, city, neighbourhood, or postal code (e.g. M4W 1P8)'
                }
              />
            </div>

            {/* Portal-specific structured inputs */}
            {portal === 'rentals' && (
              <>
                <div className="sm:grid sm:grid-cols-2 sm:gap-3 lg:col-span-3 lg:grid-cols-2">
                  <div>
                    <label htmlFor="rent-type" className="mb-1 block text-xs font-medium text-slate-600">
                      Property Type
                    </label>
                    <select
                      id="rent-type"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="all">All Types</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Condo">Condo</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Detached House">Detached House</option>
                      <option value="Duplex">Duplex</option>
                    </select>
                  </div>
                  <div className="mt-3 sm:mt-0">
                    <label htmlFor="rent-max" className="mb-1 block text-xs font-medium text-slate-600">
                      Max Monthly Rent
                    </label>
                    <select
                      id="rent-max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="">Any Budget</option>
                      <option value="2200">Up to $2,200/mo</option>
                      <option value="2600">Up to $2,600/mo</option>
                      <option value="3200">Up to $3,200/mo</option>
                      <option value="3800">Up to $3,800/mo</option>
                      <option value="5000">Up to $5,000/mo</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:col-span-2">
                  <div>
                    <label htmlFor="rent-beds" className="mb-1 block text-xs font-medium text-slate-600">
                      Bedrooms
                    </label>
                    <select
                      id="rent-beds"
                      value={bedrooms}
                      onChange={(e) => setBedrooms(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="">Any</option>
                      <option value="1">1+ Bed</option>
                      <option value="2">2+ Beds</option>
                      <option value="3">3+ Beds</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rent-baths" className="mb-1 block text-xs font-medium text-slate-600">
                      Bathrooms
                    </label>
                    <select
                      id="rent-baths"
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="">Any</option>
                      <option value="1">1+ Bath</option>
                      <option value="2">2+ Baths</option>
                      <option value="2.5">2.5+ Baths</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {portal === 'sale' && (
              <>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5">
                  <div>
                    <label htmlFor="sale-type" className="mb-1 block text-xs font-medium text-slate-600">
                      Property Type
                    </label>
                    <select
                      id="sale-type"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="all">All Residential</option>
                      <option value="Detached House">Detached House</option>
                      <option value="Semi-Detached">Semi-Detached</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Condo">Condo</option>
                      <option value="Duplex">Duplex</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sale-min" className="mb-1 block text-xs font-medium text-slate-600">
                      Min Price
                    </label>
                    <select
                      id="sale-min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="">No Min</option>
                      <option value="500000">$500,000</option>
                      <option value="800000">$800,000</option>
                      <option value="1000000">$1,000,000</option>
                      <option value="1500000">$1,500,000</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sale-max" className="mb-1 block text-xs font-medium text-slate-600">
                      Max Price
                    </label>
                    <select
                      id="sale-max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="">No Max</option>
                      <option value="950000">$950,000</option>
                      <option value="1400000">$1,400,000</option>
                      <option value="2000000">$2,000,000</option>
                      <option value="3000000">$3,000,000</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {portal === 'commercial' && (
              <>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5">
                  <div>
                    <label htmlFor="comm-category" className="mb-1 block text-xs font-medium text-slate-600">
                      Category
                    </label>
                    <select
                      id="comm-category"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="all">All Categories</option>
                      <option value="Office">Office</option>
                      <option value="Retail">Retail</option>
                      <option value="Industrial">Industrial</option>
                      <option value="Warehouse">Warehouse</option>
                      <option value="Restaurant">Restaurant</option>
                      <option value="Land">Land</option>
                      <option value="Mixed-Use">Mixed-Use</option>
                      <option value="Other Commercial">Other Commercial</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="comm-bldg" className="mb-1 block text-xs font-medium text-slate-600">
                      Min Building Size
                    </label>
                    <select
                      id="comm-bldg"
                      value={minBuildingSize}
                      onChange={(e) => setMinBuildingSize(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="">Any Size</option>
                      <option value="2500">2,500+ sq ft</option>
                      <option value="5000">5,000+ sq ft</option>
                      <option value="10000">10,000+ sq ft</option>
                      <option value="25000">25,000+ sq ft</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="comm-lot" className="mb-1 block text-xs font-medium text-slate-600">
                      Min Lot Size
                    </label>
                    <select
                      id="comm-lot"
                      value={minLotSize}
                      onChange={(e) => setMinLotSize(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#0F1F38] tabular-nums focus:border-[#2B5B84] focus:outline-none"
                    >
                      <option value="">Any Lot</option>
                      <option value="5000">5,000+ sq ft</option>
                      <option value="15000">15,000+ sq ft</option>
                      <option value="40000">40,000+ sq ft</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {/* Submit button */}
            <div className="flex items-end lg:col-span-2">
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2B5B84] px-4 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#1E4668] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B5B84]"
              >
                <span>{config.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {portal === 'sale' && (
            <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3">
              <div className="flex items-center gap-2">
                <label htmlFor="sale-beds" className="text-xs font-medium text-slate-600">
                  Bedrooms:
                </label>
                <select
                  id="sale-beds"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                >
                  <option value="">Any</option>
                  <option value="2">2+ Beds</option>
                  <option value="3">3+ Beds</option>
                  <option value="4">4+ Beds</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="sale-baths" className="text-xs font-medium text-slate-600">
                  Bathrooms:
                </label>
                <select
                  id="sale-baths"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
                >
                  <option value="">Any</option>
                  <option value="2">2+ Baths</option>
                  <option value="3">3+ Baths</option>
                  <option value="4">4+ Baths</option>
                </select>
              </div>
              <span className="text-xs text-slate-500">
                Tip: Type any sample Canadian street address to view listed or unlisted property profiles.
              </span>
            </div>
          )}

          {/* Quick-try sample Canadian addresses */}
          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
            <span className="font-medium text-slate-600">Try sample address:</span>
            {quickAddressExamples.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectProperty(sample.id, sample.label)}
                className="font-medium text-[#2B5B84] underline-offset-2 hover:underline"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </form>
      </div>
    </section>
  );
}
