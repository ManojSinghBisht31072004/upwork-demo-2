export type PortalId = 'rentals' | 'sale' | 'commercial';

export type PropertyCategory = 'residential-rental' | 'residential-sale' | 'commercial' | 'residential-record';

export type ListingType = 'rent' | 'sale' | 'lease' | 'none';

export type ListingStatus =
  | 'For Rent'
  | 'For Sale'
  | 'For Lease'
  | 'Not Currently Listed'
  | 'Listing Information Unavailable';

export type ResidentialPropertyType =
  | 'Detached House'
  | 'Semi-Detached'
  | 'Townhouse'
  | 'Condo'
  | 'Apartment'
  | 'Duplex';

export type CommercialPropertyType =
  | 'Office'
  | 'Retail'
  | 'Industrial'
  | 'Warehouse'
  | 'Restaurant'
  | 'Land'
  | 'Mixed-Use'
  | 'Other Commercial';

export type PropertyType = ResidentialPropertyType | CommercialPropertyType;

export type PriceUnit = 'total' | 'monthly' | 'psf-annual';

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'size-desc';

export interface PropertyImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface PropertyRecord {
  id: string;
  address: string;
  unit?: string;
  neighbourhood: string;
  city: string;
  province: string;
  provinceCode: string;
  postalCode: string;
  propertyType: PropertyType;
  category: PropertyCategory;
  listingType: ListingType;
  listingStatus: ListingStatus;
  /** Numeric price in CAD. Omitted when property is not currently listed. */
  price?: number;
  priceUnit?: PriceUnit;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  /** Interior / building floor area in square feet (sample data). */
  buildingSizeSqFt?: number;
  /** Lot area in square feet (sample data). */
  lotSizeSqFt?: number;
  lotDimensions?: string;
  yearBuilt?: number;
  furnished?: boolean;
  petFriendly?: boolean;
  availableDate?: string;
  zoning?: string;
  clearHeightFt?: number;
  loadingDocks?: number;
  description: string;
  features: string[];
  amenities: string[];
  images: PropertyImage[];
  dateAdded: string;
  featured?: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
  /** Explicitly marks sample demonstration records. */
  isSampleRecord: true;
  /** Optional note for unlisted / unavailable records. */
  unlistedNote?: string;
}

export interface SearchFilters {
  query?: string;
  city?: string;
  propertyType?: string;
  listingType?: 'all' | 'sale' | 'lease';
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  minBathrooms?: number;
  minParking?: number;
  furnished?: 'any' | 'furnished' | 'unfurnished';
  petFriendly?: boolean;
  availableBy?: string;
  minBuildingSize?: number;
  minLotSize?: number;
  sortBy?: SortOption;
  includeUnlisted?: boolean;
}

export interface AddressSuggestion {
  id: string;
  type: 'property' | 'city' | 'neighbourhood';
  primaryText: string;
  secondaryText: string;
  status?: ListingStatus;
  propertyId?: string;
  city?: string;
  neighbourhood?: string;
  portalHint?: PortalId;
}

export interface RecentSearch {
  id: string;
  query: string;
  portal: PortalId | 'address-lookup';
  timestamp: string;
  propertyId?: string;
}

export interface MarketMetric {
  city: string;
  avgMonthlyRent: number;
  avgSalePriceK: number;
  avgCommercialPsf: number;
  sampleListings: number;
}
