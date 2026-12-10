export const SITE_CONFIG = {
  brandName: import.meta.env.VITE_APP_NAME || 'Meridian Education',
  tagline: 'International Higher Education Advisory for Students from India & China',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'admissions@meridianeducation.example',
  contactPhoneIndia: import.meta.env.VITE_CONTACT_PHONE_IN || '+91 80 4120 8890',
  contactPhoneChina: import.meta.env.VITE_CONTACT_PHONE_CN || '+86 21 6090 4420',
  officeHoursIndia: 'Mon – Sat · 10:00 – 18:30 IST',
  officeHoursChina: 'Mon – Sat · 10:00 – 18:30 CST',
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'Destinations', path: '/destinations' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
  primaryCta: {
    label: 'Book Consultation',
    path: '/contact',
  },
} as const;
