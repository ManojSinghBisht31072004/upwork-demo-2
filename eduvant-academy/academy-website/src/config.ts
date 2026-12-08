export const SITE_CONFIG = {
  brandName: 'EDUVANT ACADEMY',
  brandTitle: 'Eduvant Academy',
  tagline: 'Your Ambition. Our Guidance. Your Future.',
  heroHeadline: 'Prepare Today. Achieve Tomorrow.',
  heroSubheadline:
    'Structured academic mentorship for India’s premier engineering, medical, and university entrances alongside global SAT, IELTS, and international admissions guidance.',
  contact: {
    phone: '+91 80 4120 8890',
    phoneHref: 'tel:+918041208890',
    email: 'admissions@eduvantacademy.edu.example',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919800000000',
    whatsappMessage:
      'Hello Eduvant Academy, I would like to book an academic counselling session.',
    addressLine1: '42 Residency Academic Enclave, Richmond Road',
    addressLine2: 'Bengaluru, Karnataka 560025 · Regional Centre: South Extension, New Delhi',
    hours: 'Monday – Saturday · 09:00 AM to 07:00 PM IST',
  },
  images: {
    heroLibrary: '/img/hero-academic-library.png',
    indianClassroom: '/img/indian-exam-classroom.png',
    facultySeminar: '/img/faculty-seminar-room.png',
    studyAbroadCampus: '/img/study-abroad-campus.png',
  },
  demoNotice:
    'Prototype Notice: Figures, cohort outcomes, schedules, and form submissions shown on this site are illustrative sample data for demonstration purposes.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs', hasMegaMenu: true },
  { label: 'Faculty', to: '/faculty' },
  { label: 'Results', to: '/results' },
  { label: 'Study Abroad', to: '/study-abroad' },
  { label: 'Resources', to: '/blog' },
  { label: 'Contact', to: '/contact' },
] as const;

export function getWhatsAppUrl(customText?: string): string {
  const message = encodeURIComponent(customText || SITE_CONFIG.contact.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${message}`;
}
