export const CLUB_CONFIG = {
  clubName: {
    uk: 'Sylva Arc',
    en: 'Sylva Arc',
  },
  clubSubtitle: {
    uk: 'Клуб традиційної стрільби з лука (назва-зразок)',
    en: 'Traditional Woodland Archery Club (placeholder name)',
  },
  phoneDisplay: '+380 (00) 000-00-00',
  phoneHref: import.meta.env.VITE_CLUB_PHONE
    ? `tel:${import.meta.env.VITE_CLUB_PHONE}`
    : 'tel:+380000000000',
  telegramHandle: '@sylva_arc_placeholder',
  telegramHref:
    import.meta.env.VITE_CLUB_TELEGRAM || 'https://t.me/sylva_arc_placeholder',
  googleMapsEmbedUrl: import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '',
  coordinatesPlaceholder: '50.4501° N, 30.5234° E (приклад координат)',
  images: {
    hero: '/images/hero-archer-forest.jpg',
    about: '/images/about-woodland-circle.jpg',
    longbowCraft: '/images/gallery-longbow-craft.jpg',
    forestTarget: '/images/gallery-forest-target.jpg',
    archerySession: '/images/gallery-archery-session.jpg',
    fletchingCraft: '/images/gallery-fletching-craft.jpg',
  },
} as const;
