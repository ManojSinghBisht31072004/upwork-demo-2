export const APP_CONFIG = {
  brandName: 'The Modern Fermentalist',
  shortName: 'Modern Fermentalist',
  tagline: 'Naturally leavened sourdough, stone-milled grains, and patient fermentation.',
  neighborhood: 'West Brighton, Staten Island, NY',
  pickupAddress: '418 Castleton Ave (Porch Pickup Window), Staten Island, NY 10301',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'hello@modernfermentalist.com',
  phone: '(718) 555-0194',
  instagramHandle: '@modernfermentalist',
  apiMode: (import.meta.env.VITE_API_MODE || 'mock') as 'mock' | 'live',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  storagePrefix: 'tmf_bakery_v1',
  // Google Sheets (Apps Script web app) — set these in the .env file
  sheetsUrl: (import.meta.env.VITE_SHEETS_URL || '') as string,
  sheetsToken: (import.meta.env.VITE_SHEETS_TOKEN || '') as string,
};

export const AVAILABLE_PRODUCT_IMAGES = [
  { label: 'Country Sourdough Loaf', path: '/images/country-sourdough.jpg' },
  { label: 'Seeded Sourdough', path: '/images/seeded-sourdough.jpg' },
  { label: 'Cinnamon Rolls', path: '/images/cinnamon-rolls.jpg' },
  { label: 'Rosemary Focaccia', path: '/images/rosemary-focaccia.jpg' },
  { label: 'Seasonal Special Loaf', path: '/images/seasonal-special.jpg' },
  { label: 'Bakery Table Hero', path: '/images/hero-bakery.jpg' },
];
