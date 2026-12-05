import { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    slug: 'villa-brera-residence',
    title: 'Villa Brera Residence',
    location: 'Milan, Italy (Demonstration Case Study)',
    category: 'Residential',
    year: '2026',
    architecturalFirm: 'Studio Fontana Architetti (Fictional Demo)',
    areaSqm: '680 m²',
    summary:
      'Double-height contemporary salon anchored by book-matched Calacatta Oro slabs across both floor planes and vertical fireplace walls.',
    narrative:
      'Designed around panoramic perimeter glazing, Villa Brera required an interior surface capable of reflecting natural daylight softly without the thermal fragility of natural stone. Large-format 120×278 cm slabs create uninterrupted lines across the reception hall, dining gallery, and private library.',
    heroImage: '/assets/aistudio/image_0f6788d2.png',
    secondaryImage: '/assets/aistudio/image_43b99048.png',
    productSlugs: ['calacatta-oro', 'ivory-limestone'],
    collectionSlugs: ['calacatta-collection', 'minimal-stone-collection'],
  },
  {
    id: 'proj-2',
    slug: 'palazzo-atrium-hotel',
    title: 'Palazzo Atrium & Lobby',
    location: 'Zurich, Switzerland (Demonstration Case Study)',
    category: 'Hospitality',
    year: '2026',
    architecturalFirm: 'Atelier Helvetia (Fictional Demo)',
    areaSqm: '1,450 m²',
    summary:
      'Monumental timber-ribbed hospitality reception elevated with book-matched Statuario White floor and double-height feature cladding.',
    narrative:
      'Welcoming over 400 daily guests, the lobby demanded PEI Class IV wear resilience paired with pure alabaster brilliance. Precision-rectified Statuario slabs frame the custom reception desk and extend continuously beneath curved oak colonnades.',
    heroImage: '/assets/aistudio/image_977ef0ad.png',
    secondaryImage: '/assets/aistudio/image_908cfe01.png',
    productSlugs: ['statuario-white', 'carrara-classic'],
    collectionSlugs: ['statuario-collection'],
  },
  {
    id: 'proj-3',
    slug: 'solis-coastal-villa',
    title: 'Solis Coastal Travertine Villa',
    location: 'Marbella, Spain (Demonstration Case Study)',
    category: 'Luxury Villas',
    year: '2025',
    architecturalFirm: 'Koster & Associados (Fictional Demo)',
    areaSqm: '920 m²',
    summary:
      'Sun-drenched Mediterranean courtyard villa wrapped in fluted travertine wall panels and seamless indoor-outdoor honed porcelain flooring.',
    narrative:
      'To dissolve the threshold between the double-height living room and poolside palm courtyard, the architects paired 10 mm Honed Travertine Beige indoors with 20 mm R11 Bronze Travertine pavers on the terrace.',
    heroImage: '/assets/aistudio/image_d627d5e3.png',
    secondaryImage: '/img/surfaces/travertine-beige.svg',
    productSlugs: ['travertine-beige', 'bronze-travertine', 'sandstone-natural'],
    collectionSlugs: ['travertine-collection'],
  },
  {
    id: 'proj-4',
    slug: 'monolith-culinary-atelier',
    title: 'Monolith Culinary Atelier',
    location: 'London, United Kingdom (Demonstration Case Study)',
    category: 'Retail',
    year: '2026',
    architecturalFirm: 'Harrow Spatial Lab (Fictional Demo)',
    areaSqm: '410 m²',
    summary:
      'Bespoke flagship kitchen showroom showcasing mitered 12 mm Pietra Grey island volumes against warm Calacatta Oro floor plates.',
    narrative:
      'Demonstrating active culinary durability, the central monolithic island and full-height backsplash utilize heat-proof, acid-resistant Pietra Grey and Silver Root vitrified surfaces paired with warm contrasting marble-effect flooring.',
    heroImage: '/assets/aistudio/image_9e25065c.png',
    secondaryImage: '/img/surfaces/pietra-grey.svg',
    productSlugs: ['pietra-grey', 'silver-root', 'calacatta-oro'],
    collectionSlugs: ['pietra-collection', 'calacatta-collection'],
  },
  {
    id: 'proj-5',
    slug: 'veridian-botanical-house',
    title: 'Veridian Botanical Atrium',
    location: 'Singapore (Demonstration Case Study)',
    category: 'Office',
    year: '2026',
    architecturalFirm: 'Meridian Architects APAC (Fictional Demo)',
    areaSqm: '1,180 m²',
    summary:
      'Executive headquarters blending jewel-toned Onyx wall cladding with crisp white marble-effect staircase treads and indoor landscaping.',
    narrative:
      'Seeking an arrival gallery that embodies biophilic calm, Veridian pairs dramatic emerald-mineral Onyx wall slabs with precision-mitered Carrara Classic treads floating over an illuminated indoor planter.',
    heroImage: '/assets/aistudio/image_8bd79b63.png',
    secondaryImage: '/img/surfaces/onyx-pearl.svg',
    productSlugs: ['onyx-pearl', 'carrara-classic', 'concrete-ash'],
    collectionSlugs: ['onyx-collection', 'statuario-collection', 'concrete-collection'],
  },
  {
    id: 'proj-6',
    slug: 'atelier-nocturne-gallery',
    title: 'Atelier Nocturne Flagship',
    location: 'Paris, France (Demonstration Case Study)',
    category: 'Commercial',
    year: '2025',
    architecturalFirm: 'Maison Delacroix (Fictional Demo)',
    areaSqm: '760 m²',
    summary:
      'High-contrast luxury reception gallery uniting Nero Marquina obsidian floors with warm bronze-veined Calacatta feature walls.',
    narrative:
      'Crafted as a private client salon for international collectors, the space contrasts dramatic dark floor reflections with luminous ivory vertical partitions, calibrated for 2700K gallery illumination.',
    heroImage: '/assets/aistudio/image_69456e94.png',
    secondaryImage: '/assets/aistudio/image_bae053e9.png',
    productSlugs: ['nero-marquina', 'calacatta-oro', 'imperial-grey'],
    collectionSlugs: ['pietra-collection', 'calacatta-collection', 'terrazzo-collection'],
  },
];
