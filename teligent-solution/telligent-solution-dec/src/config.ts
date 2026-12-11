export const SITE_CONFIG = {
  brandName: 'Telligent Solutions',
  tagline: 'Workforce Transformation. Made Simple.',
  footerTagline: 'Transform. Grow. Thrive.',
  location: 'Dublin, Ireland',
  email: 'hello@telligentsolutions.ie',
  phone: '+353 (0)1 555 0192',
  officeNote: 'Sample contact details — replace with final Telligent Solutions office contact information.',
  cmsEndpoint: import.meta.env.VITE_CMS_API_URL ?? '',
  siteUrl: import.meta.env.VITE_SITE_URL ?? 'https://telligentsolutions.ie',
  colors: {
    navy: '#092B50',
    navyDeep: '#07213E',
    burgundy: '#A30D45',
    burgundyHover: '#870A38',
    burgundyBright: '#D92662',
    surfaceLight: '#F4F6F9',
  },
} as const;
