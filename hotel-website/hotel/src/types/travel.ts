export type DestinationSlug =
  | 'kreta'
  | 'mallorca'
  | 'rhodos'
  | 'antalya'
  | 'gran-canaria'
  | 'madeira';

export type MealPlan =
  | 'Endast rum'
  | 'Frukost ingår'
  | 'Halvpension'
  | 'All Inclusive';

export type AccommodationType =
  | 'Boutiquehotell'
  | 'Resorthotell'
  | 'Lägenhetshotell'
  | 'Vuxenhotell';

export type TravelProvider =
  | 'Ving'
  | 'TUI'
  | 'Apollo'
  | 'Airtours'
  | 'Solresor';

export type SortOption =
  | 'recommended'
  | 'price-asc'
  | 'rating-desc'
  | 'flight-asc';

export interface Destination {
  slug: DestinationSlug;
  name: string;
  country: string;
  regionLabel: string;
  shortDescription: string;
  flightTimeLabel: string;
  startingPrice: number;
  image: string;
  imageAlt: string;
}

export interface ProviderQuote {
  provider: TravelProvider;
  pricePerPerson: number;
  includedBag: string;
  cancellationNote: string;
  partnerUrl: string;
}

export interface TravelOffer {
  id: string;
  hotelName: string;
  destinationSlug: DestinationSlug;
  destinationName: string;
  area: string;
  country: string;
  starRating: 3 | 4 | 5;
  guestRating: number;
  reviewCount: number;
  mealPlan: MealPlan;
  accommodationType: AccommodationType;
  beachDistanceMeters: number;
  departureAirport: string;
  airportCode: string;
  destinationAirportCode: string;
  departureDate: string;
  returnDate: string;
  departureMonth: string;
  durationNights: number;
  flightDurationMinutes: number;
  airline: string;
  flightTimeOut: string;
  flightTimeHome: string;
  pricePerPerson: number;
  provider: TravelProvider;
  availabilityLabel: string;
  recommendedScore: number;
  isFeatured?: boolean;
  images: string[];
  description: string;
  highlights: string[];
  facilities: string[];
  providerQuotes: ProviderQuote[];
}

export interface TravelGuide {
  id: string;
  slug: string;
  title: string;
  kicker: string;
  destinationSlug: DestinationSlug;
  readTime: string;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
}

export interface SearchCriteria {
  destination: string;
  departureAirport: string;
  departureMonth: string;
  durationNights: number;
  adults: number;
  children: number;
}

export interface FilterState {
  destination: string;
  minPrice: number;
  maxPrice: number;
  departureAirport: string;
  departureMonth: string;
  durations: number[];
  minStars: number | null;
  mealPlans: MealPlan[];
  accommodationTypes: AccommodationType[];
  maxBeachDistance: number | null;
}
