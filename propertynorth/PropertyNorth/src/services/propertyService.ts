import { SAMPLE_MARKET_METRICS, SAMPLE_PROPERTIES } from '@/data/properties';
import type {
  AddressSuggestion,
  MarketMetric,
  PortalId,
  PropertyRecord,
  SearchFilters,
} from '@/types/property';
import { getPortalForProperty, isListedStatus } from '@/utils/formatters';

/**
 * ============================================================================
 * PROPERTY DATA SERVICE LAYER (FUTURE INTEGRATION BOUNDARY)
 * ============================================================================
 * All UI pages and components read property data through this service module.
 * Currently backed by local sample records in `src/data/properties.ts`.
 *
 * Future real-world Canadian data integrations connect here without changing
 * page or component code:
 *
 * 1. Residential Sale & Rental Feeds:
 *    - Connect approved CREA DDF® / regional real estate board APIs
 *      (TRREB, REBGV, CREB, OREB, QPAREB) via a backend proxy service.
 * 2. Canadian Address Lookup & Parcel Directory:
 *    - Connect licensed Canadian geocoding & address lookup APIs (e.g.,
 *      Canada Post AddressComplete, municipal open parcel registries) to return
 *      matched address profiles alongside active listing status.
 * 3. Commercial Real Estate Feeds:
 *    - Connect commercial brokerage listing APIs and industrial/retail
 *      availability feeds (sale & net/gross lease rates).
 * 4. Search Indexing & Listing Sync:
 *    - Replace client-side filtering in `searchProperties` and
 *      `getAddressSuggestions` with indexed API queries (e.g., PostgreSQL,
 *      Meilisearch, or OpenSearch) refreshed by scheduled listing ingestion jobs.
 * ============================================================================
 */

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function matchesTextQuery(property: PropertyRecord, rawQuery: string): boolean {
  const q = normalize(rawQuery);
  if (!q) return true;

  const compactQ = q.replace(/\s+/g, '');
  const compactPostal = property.postalCode.toLowerCase().replace(/\s+/g, '');

  const searchable = [
    property.address,
    property.unit ?? '',
    property.neighbourhood,
    property.city,
    property.province,
    property.provinceCode,
    property.postalCode,
    property.propertyType,
    property.zoning ?? '',
    `${property.address} ${property.city}`,
    `${property.city} ${property.provinceCode}`,
  ]
    .join(' ')
    .toLowerCase();

  return searchable.includes(q) || compactPostal.includes(compactQ);
}

export function getAllProperties(): PropertyRecord[] {
  return SAMPLE_PROPERTIES;
}

export function getPropertyById(id: string): PropertyRecord | undefined {
  return SAMPLE_PROPERTIES.find((item) => item.id === id);
}

export function getPortalProperties(portal: PortalId, includeUnlisted = false): PropertyRecord[] {
  return SAMPLE_PROPERTIES.filter((property) => {
    if (portal === 'rentals') {
      if (property.category === 'residential-rental') return true;
      return includeUnlisted && property.category === 'residential-record';
    }
    if (portal === 'sale') {
      if (property.category === 'residential-sale') return true;
      return includeUnlisted && property.category === 'residential-record';
    }
    return property.category === 'commercial';
  });
}

export function searchProperties(portal: PortalId, filters: SearchFilters = {}): PropertyRecord[] {
  const includeUnlisted =
    filters.includeUnlisted ?? (portal !== 'commercial' && Boolean(filters.query && filters.query.trim().length > 2));

  let results = getPortalProperties(portal, includeUnlisted);

  if (filters.query && filters.query.trim()) {
    results = results.filter((p) => matchesTextQuery(p, filters.query!));
  }

  if (filters.city && filters.city !== 'all') {
    const cityNorm = normalize(filters.city);
    results = results.filter((p) => normalize(p.city) === cityNorm);
  }

  if (filters.propertyType && filters.propertyType !== 'all') {
    results = results.filter((p) => p.propertyType === filters.propertyType);
  }

  if (portal === 'commercial' && filters.listingType && filters.listingType !== 'all') {
    results = results.filter((p) => p.listingType === filters.listingType);
  }

  if (filters.minPrice != null && filters.minPrice > 0) {
    results = results.filter((p) => p.price != null && p.price >= filters.minPrice!);
  }

  if (filters.maxPrice != null && filters.maxPrice > 0) {
    results = results.filter((p) => p.price != null && p.price <= filters.maxPrice!);
  }

  if (filters.minBedrooms != null && filters.minBedrooms > 0) {
    results = results.filter((p) => (p.bedrooms ?? 0) >= filters.minBedrooms!);
  }

  if (filters.minBathrooms != null && filters.minBathrooms > 0) {
    results = results.filter((p) => (p.bathrooms ?? 0) >= filters.minBathrooms!);
  }

  if (filters.minParking != null && filters.minParking > 0) {
    results = results.filter((p) => (p.parkingSpaces ?? 0) >= filters.minParking!);
  }

  if (filters.furnished && filters.furnished !== 'any') {
    const wantFurnished = filters.furnished === 'furnished';
    results = results.filter((p) => p.furnished === wantFurnished);
  }

  if (filters.petFriendly) {
    results = results.filter((p) => p.petFriendly === true);
  }

  if (filters.availableBy && filters.availableBy.trim()) {
    const targetDate = new Date(`${filters.availableBy}T23:59:59`).getTime();
    if (!Number.isNaN(targetDate)) {
      results = results.filter((p) => {
        if (!p.availableDate) return true;
        return new Date(`${p.availableDate}T00:00:00`).getTime() <= targetDate;
      });
    }
  }

  if (filters.minBuildingSize != null && filters.minBuildingSize > 0) {
    results = results.filter((p) => (p.buildingSizeSqFt ?? 0) >= filters.minBuildingSize!);
  }

  if (filters.minLotSize != null && filters.minLotSize > 0) {
    results = results.filter((p) => (p.lotSizeSqFt ?? 0) >= filters.minLotSize!);
  }

  // Sort active listings ahead of unlisted address records unless sorting strictly by price
  const sortBy = filters.sortBy ?? 'newest';
  const sorted = [...results].sort((a, b) => {
    const aListed = isListedStatus(a.listingStatus) ? 1 : 0;
    const bListed = isListedStatus(b.listingStatus) ? 1 : 0;
    if (aListed !== bListed) return bListed - aListed;

    switch (sortBy) {
      case 'price-asc':
        return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
      case 'price-desc':
        return (b.price ?? 0) - (a.price ?? 0);
      case 'size-desc':
        return (b.buildingSizeSqFt ?? 0) - (a.buildingSizeSqFt ?? 0);
      case 'newest':
      default:
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    }
  });

  return sorted;
}

export function getFeaturedProperties(portal: PortalId, limit = 3): PropertyRecord[] {
  const pool = getPortalProperties(portal, false);
  const featured = pool.filter((p) => p.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return pool.slice(0, limit);
}

export function getRecentProperties(portal: PortalId, limit = 4): PropertyRecord[] {
  return [...getPortalProperties(portal, false)]
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    .slice(0, limit);
}

export function getUnlistedSampleRecords(): PropertyRecord[] {
  return SAMPLE_PROPERTIES.filter((p) => !isListedStatus(p.listingStatus));
}

export function getAddressSuggestions(
  query: string,
  portalScope?: PortalId | 'all'
): AddressSuggestion[] {
  const q = normalize(query);
  const pool =
    !portalScope || portalScope === 'all'
      ? SAMPLE_PROPERTIES
      : portalScope === 'commercial'
        ? SAMPLE_PROPERTIES.filter((p) => p.category === 'commercial')
        : SAMPLE_PROPERTIES.filter((p) => p.category !== 'commercial');

  if (!q) {
    // Provide helpful quick-try sample Canadian addresses (both listed & unlisted)
    const defaults = pool.slice(0, 4);
    const unlistedSample = SAMPLE_PROPERTIES.find((p) => p.listingStatus === 'Not Currently Listed');
    const combined =
      portalScope !== 'commercial' && unlistedSample && !defaults.some((d) => d.id === unlistedSample.id)
        ? [...defaults.slice(0, 3), unlistedSample]
        : defaults;

    return combined.map((p) => ({
      id: `prop-${p.id}`,
      type: 'property',
      primaryText: p.unit ? `${p.address}, ${p.unit}` : p.address,
      secondaryText: `${p.neighbourhood}, ${p.city}, ${p.provinceCode} ${p.postalCode}`,
      status: p.listingStatus,
      propertyId: p.id,
      city: p.city,
      portalHint: getPortalForProperty(p),
    }));
  }

  const suggestions: AddressSuggestion[] = [];
  const seenCities = new Set<string>();
  const seenNeighbourhoods = new Set<string>();

  // 1. Direct property address & postal code matches first
  for (const prop of pool) {
    if (matchesTextQuery(prop, q)) {
      suggestions.push({
        id: `prop-${prop.id}`,
        type: 'property',
        primaryText: prop.unit ? `${prop.address}, ${prop.unit}` : prop.address,
        secondaryText: `${prop.neighbourhood}, ${prop.city}, ${prop.provinceCode} ${prop.postalCode}`,
        status: prop.listingStatus,
        propertyId: prop.id,
        city: prop.city,
        portalHint: getPortalForProperty(prop),
      });
    }
  }

  // 2. City & neighbourhood suggestions
  for (const prop of pool) {
    const cityKey = `${prop.city}-${prop.provinceCode}`;
    if (
      !seenCities.has(cityKey) &&
      (normalize(prop.city).includes(q) || normalize(prop.province).includes(q))
    ) {
      seenCities.add(cityKey);
      suggestions.push({
        id: `city-${cityKey}`,
        type: 'city',
        primaryText: `${prop.city}, ${prop.province}`,
        secondaryText: 'Search all properties in this city',
        city: prop.city,
      });
    }

    const hoodKey = `${prop.neighbourhood}-${prop.city}`;
    if (!seenNeighbourhoods.has(hoodKey) && normalize(prop.neighbourhood).includes(q)) {
      seenNeighbourhoods.add(hoodKey);
      suggestions.push({
        id: `hood-${hoodKey}`,
        type: 'neighbourhood',
        primaryText: prop.neighbourhood,
        secondaryText: `${prop.city}, ${prop.provinceCode}`,
        city: prop.city,
        neighbourhood: prop.neighbourhood,
      });
    }
  }

  return suggestions.slice(0, 8);
}

export function getSimilarProperties(property: PropertyRecord, limit = 3): PropertyRecord[] {
  const listed = SAMPLE_PROPERTIES.filter(
    (item) => item.id !== property.id && isListedStatus(item.listingStatus)
  );

  // Score similarity by matching city, category/residential alignment, and property type
  const scored = listed.map((candidate) => {
    let score = 0;
    if (candidate.city === property.city) score += 4;
    if (candidate.category === property.category) score += 3;
    if (
      property.category === 'residential-record' &&
      (candidate.category === 'residential-sale' || candidate.category === 'residential-rental')
    ) {
      score += 3;
    }
    if (candidate.propertyType === property.propertyType) score += 2;
    if (candidate.neighbourhood === property.neighbourhood) score += 2;
    return { candidate, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function getMarketSnapshot(): MarketMetric[] {
  return SAMPLE_MARKET_METRICS;
}
