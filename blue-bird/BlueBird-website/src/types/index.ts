export type PropertyType = 'residential' | 'commercial';

export type BookingStatus =
  | 'pending'
  | 'quote_sent'
  | 'quote_accepted'
  | 'awaiting_approval'
  | 'confirmed'
  | 'completed'
  | 'cancelled';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: 'glass' | 'exterior' | 'roof-solar';
  categoryLabel: string;
  shortDescription: string;
  heroDescription: string;
  detailedDescription: string[];
  benefits: string[];
  includedScope: string[];
  idealFor: string[];
  image: string;
  imageAlt: string;
  isStockOrDemoVisual: boolean;
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
}

export interface SuburbRegion {
  region: string;
  description: string;
  suburbs: { name: string; postcode: string }[];
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  serviceCategory: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  isDemonstration: boolean;
}

export interface UploadedPhoto {
  id: string;
  name: string;
  sizeLabel: string;
  previewUrl: string;
}

export interface QuoteEnquiry {
  id: string;
  reference: string;
  createdAt: string;
  status: BookingStatus;
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  property: {
    address: string;
    suburb: string;
    postcode: string;
    propertyType: PropertyType;
    storeys: string;
  };
  services: string[];
  photos: UploadedPhoto[];
  schedule: {
    preferredDate: string;
    alternativeDate: string;
    timePreference: string;
    notes: string;
  };
  ownerWorkflow: {
    quotedAmountAud?: number;
    quoteNotes?: string;
    geographicZone?: string;
    confirmedDate?: string;
    confirmedTimeWindow?: string;
    customerAcceptedAt?: string;
    ownerApprovedAt?: string;
    calendarSyncedSimulated?: boolean;
  };
  isSampleData?: boolean;
}
