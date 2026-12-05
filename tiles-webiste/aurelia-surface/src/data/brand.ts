import { CountryMarket, InspirationStory, LanguageCode } from '@/types';

export const BRAND_INFO = {
  name: 'AURELIA SURFACES',
  tagline: 'Surfaces That Define Spaces.',
  shortDescription:
    'Fictional demonstration architectural surfaces house curating porcelain tiles, ceramic wall surfaces, vitrified slabs, and mineral-inspired formats for residential and commercial architecture.',
  industry: 'Architectural Porcelain, Ceramic & Vitrified Surfaces',
  demoEmail: 'concierge@aureliasurfaces.example',
  demoPhone: '+39 000 000 0000',
  demoWhatsapp: import.meta.env.VITE_DEMO_WHATSAPP_NUMBER || '390000000000',
  demoShowroomAddress: 'Via Architettura 14, Milan Design District (Demonstration Concept Address)',
  demoShowroomHours: 'Mon–Sat · 09:30 – 18:30 CET (By Architectural Appointment)',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://aureliasurfaces.example',
  socialLinks: [
    { label: 'Instagram', href: '#social-instagram-demo' },
    { label: 'Pinterest', href: '#social-pinterest-demo' },
    { label: 'LinkedIn', href: '#social-linkedin-demo' },
    { label: 'Archiproducts', href: '#social-archiproducts-demo' },
  ],
};

export const COUNTRY_MARKETS: CountryMarket[] = [
  {
    code: 'GLOBAL',
    name: 'International (Global)',
    region: 'Worldwide Export Ready',
    currency: 'EUR / USD',
    showroomLabel: 'Global Architectural Desk (Demo)',
    sampleLeadTime: '3–5 business days (illustrative)',
  },
  {
    code: 'IT',
    name: 'Italy',
    region: 'European Union',
    currency: 'EUR',
    showroomLabel: 'Milan Concept Gallery (Demo)',
    sampleLeadTime: '2–3 business days (illustrative)',
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    region: 'Europe',
    currency: 'GBP',
    showroomLabel: 'London Specification Desk (Demo)',
    sampleLeadTime: '3–4 business days (illustrative)',
  },
  {
    code: 'US',
    name: 'United States',
    region: 'North America',
    currency: 'USD',
    showroomLabel: 'New York Material Library (Demo)',
    sampleLeadTime: '4–6 business days (illustrative)',
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    region: 'Middle East',
    currency: 'AED',
    showroomLabel: 'Dubai Trade Hub (Demo)',
    sampleLeadTime: '3–5 business days (illustrative)',
  },
  {
    code: 'DE',
    name: 'Germany',
    region: 'European Union',
    currency: 'EUR',
    showroomLabel: 'Munich Trade Liaison (Demo)',
    sampleLeadTime: '2–4 business days (illustrative)',
  },
  {
    code: 'FR',
    name: 'France',
    region: 'European Union',
    currency: 'EUR',
    showroomLabel: 'Paris Architectural Desk (Demo)',
    sampleLeadTime: '2–4 business days (illustrative)',
  },
  {
    code: 'SG',
    name: 'Singapore',
    region: 'Asia-Pacific',
    currency: 'SGD',
    showroomLabel: 'APAC Regional Desk (Demo)',
    sampleLeadTime: '4–6 business days (illustrative)',
  },
];

export const UI_TRANSLATIONS: Record<
  LanguageCode,
  {
    heroTitle: string;
    heroSubtitle: string;
    exploreCollections: string;
    discoverMaterials: string;
    navCollections: string;
    navProducts: string;
    navInspiration: string;
    navProjects: string;
    navKnowledge: string;
    navAbout: string;
    requestCatalogue: string;
    contactCta: string;
  }
> = {
  EN: {
    heroTitle: 'The Art of Beautiful Surfaces.',
    heroSubtitle:
      'Discover thoughtfully crafted porcelain, ceramic and architectural surfaces designed to transform extraordinary spaces.',
    exploreCollections: 'Explore Collections',
    discoverMaterials: 'Discover Our Materials',
    navCollections: 'Collections',
    navProducts: 'Products',
    navInspiration: 'Inspiration',
    navProjects: 'Projects',
    navKnowledge: 'Knowledge Centre',
    navAbout: 'About',
    requestCatalogue: 'Request Catalogue',
    contactCta: 'Contact',
  },
  IT: {
    heroTitle: "L'Arte delle Superfici Architettoniche.",
    heroSubtitle:
      'Scopri gres porcellanato, ceramiche e grandi lastre progettate per definire spazi straordinari.',
    exploreCollections: 'Esplora Collezioni',
    discoverMaterials: 'Scopri i Materiali',
    navCollections: 'Collezioni',
    navProducts: 'Prodotti',
    navInspiration: 'Ispirazione',
    navProjects: 'Progetti',
    navKnowledge: 'Centro Tecnico',
    navAbout: 'Chi Siamo',
    requestCatalogue: 'Richiedi Catalogo',
    contactCta: 'Contatti',
  },
  FR: {
    heroTitle: "L'Art des Surfaces Architecturales.",
    heroSubtitle:
      'Découvrez des surfaces en grès cérame et céramique pensées pour sublimer des espaces remarquables.',
    exploreCollections: 'Explorer les Collections',
    discoverMaterials: 'Découvrir nos Matériaux',
    navCollections: 'Collections',
    navProducts: 'Produits',
    navInspiration: 'Inspiration',
    navProjects: 'Projets',
    navKnowledge: 'Centre Technique',
    navAbout: 'À Propos',
    requestCatalogue: 'Demander le Catalogue',
    contactCta: 'Contact',
  },
  DE: {
    heroTitle: 'Die Kunst Architekturischer Oberflächen.',
    heroSubtitle:
      'Entdecken Sie sorgfältig gestaltetes Feinsteinzeug, Keramik und Großformatplatten für außergewöhnliche Räume.',
    exploreCollections: 'Kollektionen Entdecken',
    discoverMaterials: 'Materialien Erkunden',
    navCollections: 'Kollektionen',
    navProducts: 'Produkte',
    navInspiration: 'Inspiration',
    navProjects: 'Projekte',
    navKnowledge: 'Wissenszentrum',
    navAbout: 'Über Uns',
    requestCatalogue: 'Katalog Anfordern',
    contactCta: 'Kontakt',
  },
};

export const MATERIAL_EXPLORATION = [
  {
    id: 'porcelain',
    title: 'Porcelain',
    subtitle: 'Dense, low-porosity vitrified clay engineered for enduring residential and commercial floors.',
    filterMaterial: 'Porcelain',
    image: '/assets/aistudio/image_0f6788d2.png',
    keySpec: '< 0.5% Water Absorption',
  },
  {
    id: 'ceramic',
    title: 'Ceramic',
    subtitle: 'Lightweight glazed wall surfaces offering crisp tonal depth and effortless interior installation.',
    filterMaterial: 'Ceramic',
    image: '/assets/aistudio/image_bae053e9.png',
    keySpec: 'Precision Interior Cladding',
  },
  {
    id: 'vitrified',
    title: 'Vitrified',
    subtitle: 'High-pressure fired surfaces built to withstand heavy foot traffic, thermal shifts, and moisture.',
    filterMaterial: 'Vitrified',
    image: '/assets/aistudio/image_69456e94.png',
    keySpec: 'High Flexural Strength',
  },
  {
    id: 'marble-effect',
    title: 'Marble Effect',
    subtitle: 'Book-matched mineral veining translating classic European stone heritage into zero-seal porcelain.',
    filterMaterial: 'Marble Effect',
    image: '/assets/aistudio/image_977ef0ad.png',
    keySpec: 'Book-Matched Continuity',
  },
  {
    id: 'natural-stone',
    title: 'Natural Stone',
    subtitle: 'Tactile sedimentary strata, limestone grains, and travertine pores shaped for serene architecture.',
    filterMaterial: 'Natural Stone',
    image: '/assets/aistudio/image_d627d5e3.png',
    keySpec: 'R10–R11 Slip Performance',
  },
  {
    id: 'large-format-slabs',
    title: 'Large Format Slabs',
    subtitle: 'Monumental 120×278 cm and 160×320 cm architectural planes with minimal grout interruption.',
    filterMaterial: 'Large Format Slabs',
    image: '/assets/aistudio/image_8bd79b63.png',
    keySpec: 'Up to 160 × 320 cm',
  },
];

export const INSPIRATION_STORIES: InspirationStory[] = [
  {
    id: 'ins-1',
    slug: 'monolithic-living-volumes',
    title: 'Monolithic Living Volumes: Designing with Book-Matched Slabs',
    category: 'Architecture',
    subtitle: 'How continuous vertical and floor planes dissolve boundaries in contemporary residences.',
    image: '/assets/aistudio/image_0f6788d2.png',
    excerpt:
      'When 120×278 cm slabs span from floor slab to double-height soffit, architectural volume gains quiet monumentality without structural weight.',
    readTime: '5 min read',
    linkedCollectionSlug: 'calacatta-collection',
  },
  {
    id: 'ins-2',
    slug: 'sculptural-staircases-porcelain',
    title: 'The Sculptural Staircase in Precision-Mitered Porcelain',
    category: 'Materiality',
    subtitle: 'Crafting monolithic treads and risers with seamless 45-degree edge geometry.',
    image: '/assets/aistudio/image_908cfe01.png',
    excerpt:
      'Architects increasingly specify 12 mm and 20 mm porcelain slabs fabricated into continuous stair ribbons that resist heel wear.',
    readTime: '4 min read',
    linkedCollectionSlug: 'statuario-collection',
  },
  {
    id: 'ins-3',
    slug: 'sanctuary-bathrooms-stone-calm',
    title: 'Sanctuary Bathrooms: Balancing Veined Elegance & Wet-Zone Grip',
    category: 'Kitchen & Bath',
    subtitle: 'Pairing polished wall slabs with honed slip-resistant porcelain underfoot.',
    image: '/assets/aistudio/image_bae053e9.png',
    excerpt:
      'A serene bathing suite demands tactile contrast—reflective mineral walls beside matte R10 flooring that remains effortless to clean.',
    readTime: '6 min read',
    linkedCollectionSlug: 'calacatta-collection',
  },
  {
    id: 'ins-4',
    slug: 'dark-stone-culinary-islands',
    title: 'Culinary Architecture: Dark Veined Islands & Heat-Resistant Worktops',
    category: 'Kitchen & Bath',
    subtitle: 'Why sintered and vitrified slabs outperform porous natural stone in active kitchens.',
    image: '/assets/aistudio/image_9e25065c.png',
    excerpt:
      'Dramatic charcoal and pewter veining anchors open-plan kitchens while resisting citrus acids, thermal shock, and knife abrasion.',
    readTime: '5 min read',
    linkedCollectionSlug: 'pietra-collection',
  },
  {
    id: 'ins-5',
    slug: 'mediterranean-travertine-courtyards',
    title: 'Indoor-Outdoor Continuity in Warm Honed Travertine',
    category: 'Trends',
    subtitle: 'Extending interior mineral warmth seamlessly onto sun-drenched pool terraces.',
    image: '/assets/aistudio/image_d627d5e3.png',
    excerpt:
      'Matching 9 mm interior tiles with 20 mm outdoor pavers in the same vein-cut travertine tone anchors resort-grade villas.',
    readTime: '4 min read',
    linkedCollectionSlug: 'travertine-collection',
  },
  {
    id: 'ins-6',
    slug: 'biophilic-emerald-atriums',
    title: 'Biophilic Atriums: Jewel-Toned Onyx Walls & Living Foliage',
    category: 'Hospitality',
    subtitle: 'Using expressive translucent-effect slabs as architectural focal art in hotel lobbies.',
    image: '/assets/aistudio/image_8bd79b63.png',
    excerpt:
      'Deep petrol-emerald mineral surfaces frame botanical courtyard planters, creating memorable arrival sequences in boutique hospitality.',
    readTime: '5 min read',
    linkedCollectionSlug: 'onyx-collection',
  },
];
