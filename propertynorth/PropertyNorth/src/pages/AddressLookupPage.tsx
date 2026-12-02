import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, MapPin } from 'lucide-react';
import { AddressAutocomplete } from '@/components/AddressAutocomplete';
import { PropertyGrid } from '@/components/PropertyGrid';
import { usePropertyState } from '@/context/PropertyContext';
import { getAllProperties } from '@/services/propertyService';
import { isListedStatus } from '@/utils/formatters';

type StatusFilter = 'all' | 'unlisted' | 'listed';

export function AddressLookupPage() {
  const navigate = useNavigate();
  const { addRecentSearch } = usePropertyState();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [cityFilter, setCityFilter] = useState('all');

  const allProperties = useMemo(() => getAllProperties(), []);

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    const compactQ = q.replace(/\s+/g, '');

    return allProperties.filter((prop) => {
      if (cityFilter !== 'all' && prop.city !== cityFilter) return false;
      if (statusFilter === 'unlisted' && isListedStatus(prop.listingStatus)) return false;
      if (statusFilter === 'listed' && !isListedStatus(prop.listingStatus)) return false;

      if (!q) return true;
      const hay = `${prop.address} ${prop.neighbourhood} ${prop.city} ${prop.province} ${prop.postalCode} ${prop.propertyType}`.toLowerCase();
      const compactPostal = prop.postalCode.toLowerCase().replace(/\s+/g, '');
      return hay.includes(q) || compactPostal.includes(compactQ);
    });
  }, [allProperties, cityFilter, query, statusFilter]);

  function handleSelectProperty(propertyId: string, label: string) {
    addRecentSearch(label, 'address-lookup', propertyId);
    navigate(`/property/${propertyId}`);
  }

  return (
    <div className="bg-[#F8FAFC] min-h-[calc(100vh-4rem)]">
      {/* Focused Header Band */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#2B5B84]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Canadian Address-Based Property Lookup</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F1F38] sm:text-4xl">
              Search any Canadian address — listed or off-market
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Enter a street address, postal code, city, or neighbourhood from our Canadian sample directory across Toronto, Vancouver, Calgary, Ottawa, and Montreal. Select any suggestion to inspect its profile and active listing status.
            </p>
          </div>

          {/* Interactive Autocomplete Search Bar */}
          <div className="mt-7 max-w-2xl">
            <AddressAutocomplete
              value={query}
              onChange={setQuery}
              onSelectProperty={handleSelectProperty}
              onSelectLocation={(loc) => setQuery(loc)}
              onSubmitQuery={(q) => {
                if (q.trim()) addRecentSearch(q.trim(), 'address-lookup');
              }}
              portalScope="all"
              placeholder="Try '142 Rosedale Valley Road', 'V6K 2R1', '4128 Rue Saint-Denis', or 'Ottawa'..."
            />
          </div>

          {/* Quick-Try Sample Unlisted Addresses */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Sample unlisted & unavailable records:</span>
            <button
              type="button"
              onClick={() => handleSelectProperty('pn-rec-tor-301', '142 Rosedale Valley Road, Toronto')}
              className="font-medium text-[#2B5B84] hover:underline"
            >
              142 Rosedale Valley Rd (Toronto)
            </button>
            <button
              type="button"
              onClick={() => handleSelectProperty('pn-rec-van-302', '2840 West 12th Avenue, Vancouver')}
              className="font-medium text-[#2B5B84] hover:underline"
            >
              2840 West 12th Ave (Vancouver)
            </button>
            <button
              type="button"
              onClick={() => handleSelectProperty('pn-rec-cal-303', '718 19 Avenue NW, Calgary')}
              className="font-medium text-[#2B5B84] hover:underline"
            >
              718 19 Ave NW (Calgary)
            </button>
            <button
              type="button"
              onClick={() => handleSelectProperty('pn-rec-ott-304', '94 Clemow Avenue, Ottawa')}
              className="font-medium text-[#2B5B84] hover:underline"
            >
              94 Clemow Ave (Ottawa)
            </button>
            <button
              type="button"
              onClick={() => handleSelectProperty('pn-rec-mtl-305', '4128 Rue Saint-Denis, Montreal')}
              className="font-medium text-[#2B5B84] hover:underline"
            >
              4128 Rue Saint-Denis (Unavailable)
            </button>
          </div>
        </div>
      </section>

      {/* Directory Controls & Results */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Clear Demonstration Notice */}
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2B5B84]" aria-hidden="true" />
          <p>
            <span className="font-semibold text-[#0F1F38]">Prototype demonstration records:</span>{' '}
            This directory combines active sample listings (For Rent, For Sale, For Lease) with sample off-market address records (Not Currently Listed, Listing Information Unavailable). No fabricated valuations, tax assessments, or private ownership details are displayed.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
            {(
              [
                { id: 'all', label: 'All Records' },
                { id: 'unlisted', label: 'Unlisted & Unavailable' },
                { id: 'listed', label: 'Currently Listed' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                  statusFilter === tab.id
                    ? 'bg-[#EEF4F9] text-[#0F1F38]'
                    : 'text-slate-600 hover:text-[#0F1F38]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="lookup-city" className="text-xs font-medium text-slate-600">
              City
            </label>
            <select
              id="lookup-city"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-[#0F1F38] focus:border-[#2B5B84] focus:outline-none"
            >
              <option value="all">All 5 Cities</option>
              <option value="Toronto">Toronto, ON</option>
              <option value="Vancouver">Vancouver, BC</option>
              <option value="Calgary">Calgary, AB</option>
              <option value="Ottawa">Ottawa, ON</option>
              <option value="Montreal">Montreal, QC</option>
            </select>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {filteredRecords.length} records
            </span>
          </div>
        </div>

        <div className="mt-6">
          <PropertyGrid
            properties={filteredRecords}
            layout="grid"
            emptyTitle="No matching Canadian address records"
            emptyDescription="Clear your search text or switch the status filter to browse all sample listed and unlisted addresses."
            onResetFilters={() => {
              setQuery('');
              setStatusFilter('all');
              setCityFilter('all');
            }}
          />
        </div>
      </div>
    </div>
  );
}
