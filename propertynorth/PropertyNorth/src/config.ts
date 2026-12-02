import type { PortalId } from '@/types/property';

export const APP_CONFIG = {
  brandName: import.meta.env.VITE_APP_NAME || 'PropertyNorth',
  tagline: 'Find the right property. Make your next move.',
  demoNotice:
    'Demonstration prototype using sample Canadian property records. Live MLS, CREA, or board data feeds are not connected in this preview.',
  contactEmailPlaceholder: 'inquiries@propertynorth.example.ca',
  popularCities: [
    {
      name: 'Toronto',
      province: 'ON',
      provinceFull: 'Ontario',
      neighbourhoods: ['King West', 'Liberty Village', 'Rosedale', 'Financial District', 'Leslieville'],
      image: '/img/hero-commercial-tower.jpg',
    },
    {
      name: 'Vancouver',
      province: 'BC',
      provinceFull: 'British Columbia',
      neighbourhoods: ['Coal Harbour', 'Kitsilano', 'Yaletown', 'Mount Pleasant', 'West End'],
      image: '/img/hero-modern-rental.jpg',
    },
    {
      name: 'Calgary',
      province: 'AB',
      provinceFull: 'Alberta',
      neighbourhoods: ['Beltline', 'Kensington', 'Altadore', 'SE Industrial', 'Bridgeland'],
      image: '/img/hero-canadian-home.jpg',
    },
    {
      name: 'Ottawa',
      province: 'ON',
      provinceFull: 'Ontario',
      neighbourhoods: ['The Glebe', 'Westboro', 'Centretown', 'Hintonburg', 'ByWard Market'],
      image: '/img/canadian-townhouse.jpg',
    },
    {
      name: 'Montreal',
      province: 'QC',
      provinceFull: 'Quebec',
      neighbourhoods: ['Plateau-Mont-Royal', 'Griffintown', 'Westmount', 'Mile End', 'Old Montreal'],
      image: '/img/luxury-condo-interior.jpg',
    },
  ],
} as const;

export interface PortalConfig {
  id: PortalId;
  shortLabel: string;
  label: string;
  route: string;
  searchRoute: string;
  headline: string;
  subheadline: string;
  heroImage: string;
  heroImageAlt: string;
  ctaLabel: string;
  accentDescription: string;
}

export const PORTAL_CONFIGS: Record<PortalId, PortalConfig> = {
  rentals: {
    id: 'rentals',
    shortLabel: 'Rentals',
    label: 'Residential Rentals',
    route: '/rentals',
    searchRoute: '/rentals/search',
    headline: "Find a place you'll love to call home.",
    subheadline:
      'Explore apartments, condos, townhomes, and detached residences available to rent across Canada — or look up any residential address.',
    heroImage: '/img/hero-modern-rental.jpg',
    heroImageAlt: 'Sunlit modern Canadian high-rise apartment living room overlooking city skyline',
    ctaLabel: 'Search Rentals',
    accentDescription: 'Apartments, condos, and residential homes for lease across major Canadian cities.',
  },
  sale: {
    id: 'sale',
    shortLabel: 'Homes for Sale',
    label: 'Residential For Sale',
    route: '/homes-for-sale',
    searchRoute: '/homes-for-sale/search',
    headline: 'Discover your next home in Canada.',
    subheadline:
      'Browse detached houses, townhomes, condos, and duplexes for purchase — and inspect Canadian address records whether listed or off-market.',
    heroImage: '/img/hero-canadian-home.jpg',
    heroImageAlt: 'Contemporary Canadian detached residential home surrounded by mature maple trees',
    ctaLabel: 'Search Homes',
    accentDescription: 'Detached houses, semi-detached homes, townhomes, condos, and duplexes for sale.',
  },
  commercial: {
    id: 'commercial',
    shortLabel: 'Commercial',
    label: 'Commercial Properties',
    route: '/commercial',
    searchRoute: '/commercial/search',
    headline: 'Find the right space for your business.',
    subheadline:
      'Search office towers, retail storefronts, industrial logistics hubs, warehouses, restaurants, and mixed-use commercial properties for sale or lease.',
    heroImage: '/img/hero-commercial-tower.jpg',
    heroImageAlt: 'Modern Canadian glass and limestone commercial office and retail building',
    ctaLabel: 'Search Commercial',
    accentDescription: 'Office, retail, industrial, warehouse, hospitality, land, and mixed-use assets.',
  },
};

export const PORTAL_LIST: PortalConfig[] = [
  PORTAL_CONFIGS.rentals,
  PORTAL_CONFIGS.sale,
  PORTAL_CONFIGS.commercial,
];
