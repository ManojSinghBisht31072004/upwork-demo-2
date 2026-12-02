import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, Check } from 'lucide-react';
import { useState } from 'react';
import { ContactForm } from '@/components/ContactForm';
import { PropertyDetails } from '@/components/PropertyDetails';
import { PropertyGallery } from '@/components/PropertyGallery';
import { PropertyStatusBadge } from '@/components/PropertyStatusBadge';
import { SimilarProperties } from '@/components/SimilarProperties';
import { PORTAL_CONFIGS } from '@/config';
import { usePropertyState } from '@/context/PropertyContext';
import { getPropertyById, getSimilarProperties } from '@/services/propertyService';
import {
  formatFullAddress,
  formatPropertyPrice,
  formatSqFt,
  getPortalForProperty,
  isListedStatus,
} from '@/utils/formatters';

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isSaved, toggleSaved } = usePropertyState();
  const [copied, setCopied] = useState(false);

  const property = id ? getPropertyById(id) : undefined;

  if (!property) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-2xl font-bold text-[#0F1F38]">Property record not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          We could not find a sample property matching this identifier. Explore active listings or search our Canadian address directory.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/rentals"
            className="rounded-lg bg-[#2B5B84] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4668]"
          >
            Browse Rentals
          </Link>
          <Link
            to="/address-lookup"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1F38] hover:bg-slate-50"
          >
            Address Lookup
          </Link>
        </div>
      </div>
    );
  }

  const portalId = getPortalForProperty(property);
  const portalConfig = PORTAL_CONFIGS[portalId];
  const listed = isListedStatus(property.listingStatus);
  const saved = isSaved(property.id);
  const similar = getSimilarProperties(property, 3);

  function handleCopyLink() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const quickSummaryItems: string[] = [];
  if (property.category === 'commercial') {
    if (property.buildingSizeSqFt) quickSummaryItems.push(formatSqFt(property.buildingSizeSqFt));
    if (property.lotSizeSqFt) quickSummaryItems.push(`Lot ${formatSqFt(property.lotSizeSqFt)}`);
    if (property.parkingSpaces != null) quickSummaryItems.push(`${property.parkingSpaces} parking`);
  } else {
    if (property.bedrooms != null) {
      quickSummaryItems.push(`${property.bedrooms} ${property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}`);
    }
    if (property.bathrooms != null) {
      quickSummaryItems.push(`${property.bathrooms} ${property.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}`);
    }
    if (property.buildingSizeSqFt) quickSummaryItems.push(formatSqFt(property.buildingSizeSqFt));
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#2B5B84] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>
            <span aria-hidden="true">/</span>
            <Link to={portalConfig.route} className="hover:text-[#0F1F38]">
              {portalConfig.label}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate text-[#0F1F38]">{property.city}, {property.provinceCode}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-[#0F1F38] hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleSaved(property.id)}
              aria-pressed={saved}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
                saved
                  ? 'border-[#2B5B84] bg-[#EEF4F9] text-[#0F1F38]'
                  : 'border-slate-200 bg-white text-[#0F1F38] hover:bg-slate-50'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${saved ? 'fill-[#2B5B84] text-[#2B5B84]' : 'text-slate-500'}`}
                aria-hidden="true"
              />
              <span>{saved ? 'Saved' : 'Save Property'}</span>
            </button>
          </div>
        </div>

        {/* Property Header Summary */}
        <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <PropertyStatusBadge status={property.listingStatus} emphasis="prominent" />
              <span className="text-xs font-medium text-slate-500">
                {property.propertyType} · Sample Record ID: <span className="font-mono">{property.id}</span>
              </span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F1F38] sm:text-3xl lg:text-4xl">
              {property.unit ? `${property.address}, ${property.unit}` : property.address}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              {formatFullAddress(property)} · {property.neighbourhood}
            </p>
          </div>

          <div className="lg:text-right">
            <p
              className={`font-display text-2xl font-bold tabular-nums tracking-tight sm:text-3xl ${
                listed ? 'text-[#0F1F38]' : 'text-slate-600'
              }`}
            >
              {formatPropertyPrice(property)}
            </p>
            {quickSummaryItems.length > 0 && (
              <p className="mt-1 text-sm font-medium text-slate-600 tabular-nums">
                {quickSummaryItems.join(' · ')}
              </p>
            )}
          </div>
        </div>

        {/* Main 2-Column Content: Gallery + Details (Left) / Sticky Contact Form (Right) */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <PropertyGallery images={property.images} address={property.address} />
            <PropertyDetails property={property} />
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-5">
              <ContactForm property={property} />

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-xs leading-relaxed text-slate-600">
                <p className="font-semibold text-[#0F1F38]">Demonstration Data Disclosure</p>
                <p className="mt-1.5">
                  This page displays sample Canadian property data for architectural and UX demonstration. No real MLS®, CREA, tax assessment, or private ownership data is represented.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Properties Nearby */}
        <div className="mt-14">
          <SimilarProperties
            properties={similar}
            title={
              listed
                ? `Similar Properties in ${property.city} & Nearby`
                : `Active Properties Available Near ${property.city}`
            }
            subtitle={
              listed
                ? 'Comparable active listings from the PropertyNorth sample catalog.'
                : 'Because this address is not currently listed, here are active sample properties available nearby.'
            }
            viewAllRoute={portalConfig.searchRoute}
            viewAllLabel={`Explore all ${portalConfig.label}`}
          />
        </div>
      </div>
    </div>
  );
}
