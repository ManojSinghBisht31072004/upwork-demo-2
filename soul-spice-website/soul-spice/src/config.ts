import type { CurrencyCode } from '@/types';

export const APP_CONFIG = {
  brandName: import.meta.env.VITE_APP_TITLE || 'Soul & Spice',
  brandSubtitle: 'Southern · Caribbean Food',
  tagline: 'Southern Soul. Caribbean Flavour.',
  footerTagline: 'Eat Good. Feel Good.',
  defaultCurrency: (import.meta.env.VITE_DEFAULT_CURRENCY as CurrencyCode) || 'USD',
  stripeReady: Boolean(import.meta.env.VITE_STRIPE_PUBLIC_KEY),
  demoContact: {
    email: 'hello@soulandspice-demo.example',
    cateringEmail: 'catering@soulandspice-demo.example',
    phone: '+1 (555) 014-8920 (Demo)',
    city: 'Brooklyn & Riverside Pop-Up Circuit, NY',
    hours: 'Thu–Sun · 12:00 PM – 10:00 PM (Pop-Up Schedule)',
  },
  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'TikTok', href: 'https://tiktok.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
};
