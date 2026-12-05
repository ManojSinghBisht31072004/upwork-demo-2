/**
 * Central site configuration for NEXORA GROUP.
 * Edit this file to customize brand identity, contact details,
 * WhatsApp links, and integration endpoints across the entire website.
 */

export const SITE_CONFIG = {
  brandName: 'NEXORA GROUP',
  tagline: 'Building Trust. Delivering Results.',
  legalName: 'Nexora Group Commercial Services Ltd. (Sample Entity)',
  registrationNote: 'Sample Registration No. 00-000000 · Replace with verified corporate details',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://www.nexoragroup-example.com',
  contactWebhookUrl: import.meta.env.VITE_CONTACT_WEBHOOK_URL || '',
  contact: {
    phoneDisplay: '+1 (555) 019-2834',
    phoneHref: 'tel:+15550192834',
    email: 'inquiries@nexoragroup-example.com',
    tenderEmail: 'tenders@nexoragroup-example.com',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '15550192834',
    whatsappMessage:
      'Hello NEXORA GROUP, I would like to discuss a commercial project or request a proposal.',
    headquarters: 'Suite 1400, 250 Commerce Plaza, Metropolitan Business District (Sample Address)',
    officeHours: 'Monday – Friday, 08:00 – 18:00 Local Time',
  },
  images: {
    hero: '/img/hero-architecture.jpg',
    about: '/img/about-engineering.jpg',
    services: '/img/services-bridge.jpg',
    projectTower: '/img/project-commercial-tower.jpg',
    projectIndustrial: '/img/project-industrial-facility.jpg',
    ctaSkyline: '/img/cta-skyline.jpg',
  },
  navigation: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services', hasDropdown: true },
    { label: 'Projects', to: '/projects' },
    { label: 'Industries', to: '/industries' },
    { label: 'Tender & Procurement', to: '/tender-procurement' },
    { label: 'Contact', to: '/contact' },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const number = SITE_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, '');
  const message = encodeURIComponent(customMessage || SITE_CONFIG.contact.whatsappMessage);
  return `https://wa.me/${number}?text=${message}`;
}
