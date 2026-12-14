export interface BrandColorToken {
  name: string;
  role: string;
  hex: string;
  usage: string;
  textOnColor: 'light' | 'dark';
}

export const BRAND_CONFIG = {
  name: 'SOLEN',
  legalName: 'SOLEN Studio LLC',
  location: 'Laguna Beach, California',
  regionTag: 'Southern California',
  tagline: 'Stillness in Form. Strength in Presence.',
  announcement:
    'Capsule 01 Pre-Launch · Complimentary shipping over $150 · Founding Member early access open',
  contactEmail:
    import.meta.env.VITE_BRAND_CONTACT_EMAIL || 'hello@solencalifornia.com',
  pressEmail: 'press@solencalifornia.com',
  studioAddress: '418 Forest Avenue, Suite 2B · Laguna Beach, CA 92651',
  socialHandle: '@solen.california',
  websiteUrl: 'solencalifornia.com',
  freeShippingThreshold: 150,
  launchDateIso: '2027-02-14T17:00:00Z',
  demoNotice:
    'Interactive brand & storefront prototype. Cart state persists locally; checkout, accounts, and inventory are structured for Shopify Storefront API connection.',
} as const;

export const BRAND_COLORS: BrandColorToken[] = [
  {
    name: 'Warm Ivory',
    role: 'Primary Canvas (60%)',
    hex: '#F7F5F0',
    usage: 'Page backgrounds, lookbook whitespace, breathable editorial layouts',
    textOnColor: 'dark',
  },
  {
    name: 'Muted Sand',
    role: 'Structural Surface (20%)',
    hex: '#EDE8DF',
    usage: 'Product cards, quiet containers, secondary editorial sections',
    textOnColor: 'dark',
  },
  {
    name: 'Soft Taupe',
    role: 'Muted Accent & Hairlines (10%)',
    hex: '#8C8275',
    usage: 'Metadata kickers, subtle borders, inactive states, woven labels',
    textOnColor: 'light',
  },
  {
    name: 'Deep Charcoal',
    role: 'Primary Ink & Dark Surface',
    hex: '#1C1B19',
    usage: 'Headlines, primary buttons, dark-mode footer, packaging boxes',
    textOnColor: 'light',
  },
  {
    name: 'Burnished Champagne',
    role: 'Signature Accent (10%)',
    hex: '#A8844C',
    usage: 'Focused interactive states, monogram highlights, subtle foil marks',
    textOnColor: 'light',
  },
  {
    name: 'Coastal Sage',
    role: 'Wellness Secondary',
    hex: '#4F5E4E',
    usage: 'Mental wellness impact callouts and mindfulness campaign accents',
    textOnColor: 'light',
  },
];
