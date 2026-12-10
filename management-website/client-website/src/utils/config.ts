export const SITE_CONFIG = {
  appName: import.meta.env.VITE_APP_NAME || 'Popli Management Group',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'info@popligroup.com',
  careersEmail: import.meta.env.VITE_CAREERS_EMAIL || 'careers@popligroup.com',
  contactPhone: import.meta.env.VITE_CONTACT_PHONE || '403-333-7244',
  officeAddress: import.meta.env.VITE_OFFICE_ADDRESS || 'Suite 400, 700 4th Ave SW, Calgary, AB',
  region: 'Calgary, Alberta',
  copyright: '© 2026 Popli Management Group',
  linkedinUrl: 'https://www.linkedin.com',
} as const;
