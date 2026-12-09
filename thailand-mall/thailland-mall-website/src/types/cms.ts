export type Language = 'en' | 'th';

export type BrandDestination = 'mall' | 'market';

export type BrandFilter = 'all' | BrandDestination;

export type StoreCategory =
  | 'Fashion'
  | 'Food & Beverage'
  | 'Lifestyle'
  | 'Beauty'
  | 'Electronics'
  | 'Services'
  | 'Others';

export interface LocalizedText {
  en: string;
  th: string;
}

export interface BrandProfile {
  id: BrandDestination;
  name: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  accentHex: string;
  secondaryHex: string;
  logoPath: string;
  heroImage: string;
  hours: LocalizedText;
  highlights: LocalizedText[];
}

export interface StoreCategoryMeta {
  id: StoreCategory;
  label: LocalizedText;
}

export interface StoreItem {
  id: string;
  slug: string;
  name: LocalizedText;
  brand: BrandDestination;
  category: StoreCategory;
  subcategory: LocalizedText;
  floorZone: LocalizedText;
  unitNumber: string;
  hours: LocalizedText;
  phonePlaceholder: string;
  description: LocalizedText;
  signatureItems: LocalizedText[];
  image: string;
  featured: boolean;
  isDemoContent: boolean;
}

export interface PromotionItem {
  id: string;
  slug: string;
  title: LocalizedText;
  brand: BrandFilter;
  category: LocalizedText;
  storeName?: LocalizedText;
  summary: LocalizedText;
  terms: LocalizedText[];
  startDate: string;
  expiryDate: string;
  image: string;
  featured: boolean;
}

export type EventCategory =
  | 'Cultural Festival'
  | 'Food & Culinary'
  | 'Live Music'
  | 'Community & Craft'
  | 'Seasonal Market';

export interface EventItem {
  id: string;
  slug: string;
  title: LocalizedText;
  brand: BrandDestination;
  category: EventCategory;
  status: 'upcoming' | 'past';
  dateISO: string;
  displayDay: string;
  displayMonth: string;
  year: number;
  timeRange: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  fullDescription: LocalizedText;
  highlights: LocalizedText[];
  image: string;
  galleryImages: string[];
  hasVideoRecap?: boolean;
  videoDuration?: string;
  featured: boolean;
}

export interface LeasingSpace {
  id: string;
  code: string;
  title: LocalizedText;
  brand: BrandDestination;
  zone: LocalizedText;
  sizeSqm: number;
  idealFor: LocalizedText;
  availability: 'Available' | 'Reserved' | 'Coming Soon';
  rateLabel: LocalizedText;
  features: LocalizedText[];
  image: string;
}

export interface PageContentEntry {
  id: string;
  route: string;
  title: LocalizedText;
  metaDescription: LocalizedText;
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  path: string;
  category: 'Hero' | 'Mall' | 'Market' | 'Stores' | 'Promotions' | 'Events' | 'Leasing' | 'Map';
  dimensions: string;
  notes: string;
}

export interface TranslationEntry {
  key: string;
  group: string;
  en: string;
  th: string;
}

export interface EnquiryRecord {
  id: string;
  type: 'leasing' | 'contact' | 'newsletter';
  name: string;
  organization?: string;
  email: string;
  phone: string;
  destination: string;
  subjectOrSpace: string;
  message: string;
  submittedAt: string;
}

export interface CmsState {
  stores: StoreItem[];
  promotions: PromotionItem[];
  events: EventItem[];
  leasingSpaces: LeasingSpace[];
  pages: PageContentEntry[];
  translations: TranslationEntry[];
  mediaAssets: MediaAsset[];
  enquiries: EnquiryRecord[];
}
