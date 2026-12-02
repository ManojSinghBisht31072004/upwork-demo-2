export const SITE_CONFIG = {
  brandName: 'ResaNord',
  tagline: 'Jämför semesterresor från ledande nordiska arrangörer',
  languageLabel: 'Svenska',
  currency: 'SEK',
  contactEmail: 'redaktion@resanord.se',
  demoNote:
    'Prototyp med demonstrationspriser och exempelerbjudanden. Ingen verklig bokning eller betalning genomförs på ResaNord.',
  colors: {
    canvas: '#F8F7F3',
    forest: '#183D32',
    charcoal: '#242724',
    sage: '#DCE5DC',
    sand: '#E9E1D5',
    white: '#FFFFFF',
  },
} as const;

export const DEPARTURE_AIRPORTS = [
  'Alla flygplatser',
  'Stockholm Arlanda',
  'Göteborg Landvetter',
  'Köpenhamn Kastrup',
  'Malmö Airport',
] as const;

export const TRIP_DURATIONS = [5, 7, 10, 14] as const;

export const DEPARTURE_MONTHS = [
  { value: 'all', label: 'Alla datum' },
  { value: '2026-05', label: 'Maj 2026' },
  { value: '2026-06', label: 'Juni 2026' },
  { value: '2026-07', label: 'Juli 2026' },
  { value: '2026-09', label: 'September 2026' },
] as const;

export const TRAVELLER_OPTIONS = [
  { adults: 1, children: 0, label: '1 vuxen' },
  { adults: 2, children: 0, label: '2 vuxna' },
  { adults: 2, children: 1, label: '2 vuxna, 1 barn' },
  { adults: 2, children: 2, label: '2 vuxna, 2 barn' },
  { adults: 4, children: 0, label: '4 vuxna' },
] as const;
