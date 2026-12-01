export const SITE_CONFIG = {
  businessName: 'Bluebird Windows & Maintenance',
  shortName: 'Bluebird',
  tagline: 'Window Cleaning & Exterior Property Care',
  location: 'Perth, Western Australia',
  serviceRegion: 'Perth Metropolitan Area',
  phoneDisplay: '0437 995 249',
  phoneHref: 'tel:0437995249',
  email: 'Bluebird.Perth@gmail.com',
  emailHref: 'mailto:Bluebird.Perth@gmail.com',
  hours: 'Monday – Saturday · 6:00 AM – 6:00 PM',
  websiteUrl: import.meta.env.VITE_SITE_URL || 'https://www.bluebird-perth.com',
  colors: {
    navy: '#142B3B',
    softBlue: '#6F9FB5',
    offWhite: '#F7F8F6',
    warmWhite: '#FFFFFF',
    slateGrey: '#64717A',
    iceAccent: '#C5D8DF',
  },
  hero: {
    trustLabel: 'Residential & Commercial · Perth, WA',
    headline: 'Crystal-Clear Windows. A Better View of Your Property.',
    supportingText:
      'Professional window cleaning and exterior maintenance across Perth. Reliable service, exceptional results and a cleaner finish for your home or business.',
    primaryCta: 'Request a Free Quote',
    secondaryCta: 'Explore Our Services',
  },
  finalCta: {
    headline: 'Ready for a Clearer View?',
    text: "Tell us about your property and the services you need. We'll review your request and get back to you with a tailored quotation.",
    buttonText: 'Request Your Free Quote',
  },
} as const;
