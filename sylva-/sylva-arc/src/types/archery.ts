export type Language = 'uk' | 'en';

export interface LocalizedText {
  uk: string;
  en: string;
}

export interface TrainingProgram {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  schedule: LocalizedText;
  duration: LocalizedText;
  price: LocalizedText;
  equipmentIncluded: LocalizedText;
  featured?: boolean;
}

export type GalleryCategory = 'all' | 'archery' | 'craft' | 'community';

export interface GalleryItem {
  id: string;
  image: string;
  category: Exclude<GalleryCategory, 'all'>;
  aspect: 'portrait' | 'landscape';
  title: LocalizedText;
  caption: LocalizedText;
  alt: LocalizedText;
}

export interface ContactFormValues {
  name: string;
  contact: string;
  experience: string;
  sessionInterest: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  contact?: string;
  message?: string;
}
