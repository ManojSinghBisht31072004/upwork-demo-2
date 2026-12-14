import { MEDIA } from './media';

export type ProductCategory =
  | 'Extracts'
  | 'Chaga Tea'
  | 'Capsules'
  | 'Raw Chaga'
  | 'Tinctures'
  | 'Creams'
  | 'Oils';

export type VesselStyle =
  | 'amber-jar'
  | 'kraft-pouch'
  | 'tea-box'
  | 'capsule-bottle'
  | 'raw-chunks'
  | 'dropper-bottle'
  | 'cream-jar'
  | 'oil-bottle';

export interface ProductVariant {
  id: string;
  label: string;
  weightOrVolume: string;
  pricePlaceholder: number;
  skuPlaceholder: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  vesselStyle: VesselStyle;
  featured: boolean;
  shortDescription: string;
  fullDescription: string;
  pricePlaceholder: number;
  reviewPlaceholderNote: string;
  supportsSubscriptionPreview: boolean;
  subscriptionDiscountLabel?: string;
  heroImage: string;
  secondaryImages: string[];
  variants: ProductVariant[];
  ingredients: string[];
  usageInstructions: string;
  sourcingAndExtraction: string;
  faqs: ProductFAQ[];
}

export const PRODUCT_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Extracts',
  'Chaga Tea',
  'Capsules',
  'Raw Chaga',
  'Tinctures',
  'Creams',
  'Oils',
];

export const PRODUCTS: Product[] = [
  {
    id: 'chaga-extract-powder',
    slug: 'siberian-chaga-extract-powder',
    name: 'Siberian Chaga Extract Powder',
    subtitle: 'Freeze-Dried Dual Water & Ethanol Extract',
    category: 'Extracts',
    vesselStyle: 'amber-jar',
    featured: true,
    shortDescription:
      'Pure concentrated extract produced from wild-harvested Siberian birch chaga using low-temperature freeze-drying.',
    fullDescription:
      'Prepared from wild Inonotus obliquus harvested from mature silver birch trees across the Sayan Mountains region. Our extraction process combines gentle water decoction and botanical concentration followed by freeze-drying to preserve water-soluble compounds without synthetic carriers, fillers, or flow agents.',
    pricePlaceholder: 49.0,
    reviewPlaceholderNote: 'Sample rating placeholder · Verified customer reviews connect via WooCommerce',
    supportsSubscriptionPreview: true,
    subscriptionDiscountLabel: 'Recurring replenishment preview (10% planned savings)',
    heroImage: MEDIA.heroForest,
    secondaryImages: [MEDIA.ritualTea, MEDIA.macroBark],
    variants: [
      {
        id: 'extract-50g',
        label: '50g Amber Jar',
        weightOrVolume: '50 g (approx. 50 servings)',
        pricePlaceholder: 49.0,
        skuPlaceholder: 'SC-EXT-050',
      },
      {
        id: 'extract-100g',
        label: '100g Apothecary Pouch',
        weightOrVolume: '100 g (approx. 100 servings)',
        pricePlaceholder: 84.0,
        skuPlaceholder: 'SC-EXT-100',
      },
      {
        id: 'extract-250g',
        label: '250g Reserve Pouch',
        weightOrVolume: '250 g (approx. 250 servings)',
        pricePlaceholder: 185.0,
        skuPlaceholder: 'SC-EXT-250',
      },
    ],
    ingredients: [
      '100% Wild-Harvested Siberian Chaga (Inonotus obliquus) sclerotium extract',
      'No fillers, no maltodextrin, no mycelium on grain, no added chemicals',
    ],
    usageInstructions:
      'Stir 1/4 to 1/2 teaspoon (approx. 0.5 g – 1 g) into 200 ml of hot water, tea, coffee, or warm broth. Dissolves cleanly without straining.',
    sourcingAndExtraction:
      'Harvested seasonally from living birch trees in remote Siberian taiga forests. Cleaned of outer wood debris, gently extracted, and freeze-dried at low temperatures.',
    faqs: [
      {
        question: 'Does the extract powder dissolve completely in hot water?',
        answer:
          'Yes. Because the fibrous chitin walls have been extracted and freeze-dried, the fine dark powder dissolves smoothly in hot water or warm beverages.',
      },
      {
        question: 'Are any starches or grain fillers included?',
        answer:
          'No. Sayan Chaga Extract Powder contains only wild Siberian chaga sclerotium extract without added starches, fillers, or anti-caking agents.',
      },
    ],
  },
  {
    id: 'wild-chaga-tea',
    slug: 'wild-siberian-chaga-tea',
    name: 'Wild Siberian Chaga Tea',
    subtitle: 'Fine-Cut Loose Birch Chaga Infusion',
    category: 'Chaga Tea',
    vesselStyle: 'tea-box',
    featured: true,
    shortDescription:
      'Coarsely milled wild Siberian chaga ready for traditional steeping, French press, or slow stovetop simmering.',
    fullDescription:
      'Traditionally prepared across Siberia as an everyday amber-hued infusion, our loose chaga tea is milled to a uniform steepable grade from air-dried wild sclerotia. Expect a quiet, earthy profile reminiscent of dark birch bark, damp forest floor, and subtle vanilla-wood notes without bitterness or caffeine.',
    pricePlaceholder: 29.0,
    reviewPlaceholderNote: 'Sample rating placeholder · Verified customer reviews connect via WooCommerce',
    supportsSubscriptionPreview: true,
    subscriptionDiscountLabel: 'Monthly tea replenishment preview (10% planned savings)',
    heroImage: MEDIA.ritualTea,
    secondaryImages: [MEDIA.macroBark, MEDIA.winterBirch],
    variants: [
      {
        id: 'tea-100g',
        label: '100g Loose Leaf Box',
        weightOrVolume: '100 g',
        pricePlaceholder: 29.0,
        skuPlaceholder: 'SC-TEA-100',
      },
      {
        id: 'tea-250g',
        label: '250g Kraft Refill',
        weightOrVolume: '250 g',
        pricePlaceholder: 54.0,
        skuPlaceholder: 'SC-TEA-250',
      },
    ],
    ingredients: [
      '100% Wild-Harvested Siberian Chaga (Inonotus obliquus), finely milled',
      'Naturally caffeine-free',
    ],
    usageInstructions:
      'Steep 1 to 2 teaspoons in 250 ml of freshly boiled water for 10–15 minutes in a teapot or French press, or simmer gently for 20 minutes for a deeper mahogany brew. Strain before serving.',
    sourcingAndExtraction:
      'Wild-harvested from mature birch trees in Siberia, inspected by hand, air-dried at controlled temperatures, and milled without bleaching or flavourings.',
    faqs: [
      {
        question: 'Can loose chaga tea grounds be steeped more than once?',
        answer:
          'Yes. Traditional preparation often re-steeps the remaining granules once more until the infusion turns pale amber.',
      },
      {
        question: 'Does chaga tea contain caffeine?',
        answer:
          'No. Wild chaga tea is naturally caffeine-free and can be enjoyed morning or evening.',
      },
    ],
  },
  {
    id: 'chaga-capsules',
    slug: 'siberian-chaga-capsules',
    name: 'Siberian Chaga Capsules',
    subtitle: 'Pure Extract in Plant-Based Capsules',
    category: 'Capsules',
    vesselStyle: 'capsule-bottle',
    featured: true,
    shortDescription:
      'Measured daily servings of our freeze-dried Siberian chaga extract encapsulated for travel and effortless routines.',
    fullDescription:
      'Designed for consistency when brewing tea is impractical, Sayan Chaga Capsules enclose our pure freeze-dried wild chaga extract inside plant-derived cellulose shells. Each batch preserves the same single-origin Siberian forest sourcing as our loose extract powder.',
    pricePlaceholder: 44.0,
    reviewPlaceholderNote: 'Sample rating placeholder · Verified customer reviews connect via WooCommerce',
    supportsSubscriptionPreview: true,
    subscriptionDiscountLabel: 'Recurring replenishment preview (10% planned savings)',
    heroImage: MEDIA.macroBark,
    secondaryImages: [MEDIA.sayanTaiga, MEDIA.heroForest],
    variants: [
      {
        id: 'caps-60',
        label: '60 Capsules',
        weightOrVolume: '60 plant-based capsules (400 mg each)',
        pricePlaceholder: 44.0,
        skuPlaceholder: 'SC-CAP-060',
      },
      {
        id: 'caps-120',
        label: '120 Capsules',
        weightOrVolume: '120 plant-based capsules (400 mg each)',
        pricePlaceholder: 78.0,
        skuPlaceholder: 'SC-CAP-120',
      },
    ],
    ingredients: [
      'Wild Siberian Chaga (Inonotus obliquus) freeze-dried extract',
      'Plant-based hydroxypropyl methylcellulose (HPMC) capsule shell',
      'No magnesium stearate, silica, or synthetic binders',
    ],
    usageInstructions:
      'Take 2 capsules daily with warm water or alongside a meal, or open capsules directly into warm beverages.',
    sourcingAndExtraction:
      'Filled exclusively with single-origin Siberian chaga extract prepared without chemical solvents or grain substrates.',
    faqs: [
      {
        question: 'Are the capsules suitable for plant-based diets?',
        answer:
          'Yes, the shells are made from plant-derived cellulose rather than animal gelatin.',
      },
      {
        question: 'Is the powder inside identical to the loose Extract Powder?',
        answer:
          'Yes, it is the same pure freeze-dried Siberian chaga extract in pre-measured form.',
      },
    ],
  },
  {
    id: 'raw-chaga-chunks',
    slug: 'raw-wild-siberian-chaga-chunks',
    name: 'Raw Wild Chaga Chunks',
    subtitle: 'Hand-Trimmed Whole Sayan Birch Sclerotia',
    category: 'Raw Chaga',
    vesselStyle: 'raw-chunks',
    featured: true,
    shortDescription:
      'Whole air-dried chunks of wild Siberian chaga showcasing the charcoal-black crust and golden-cinnamon interior.',
    fullDescription:
      'For purists who value the unhurried ritual of traditional decoction. Each chunk is hand-trimmed from sustainably harvested wild Siberian chaga, carefully cleared of outer birch bark remnants, and slowly dried to preserve its dense woody structure. Re-usable across multiple simmering sessions.',
    pricePlaceholder: 36.0,
    reviewPlaceholderNote: 'Sample rating placeholder · Verified customer reviews connect via WooCommerce',
    supportsSubscriptionPreview: false,
    heroImage: MEDIA.macroBark,
    secondaryImages: [MEDIA.winterBirch, MEDIA.ritualTea],
    variants: [
      {
        id: 'raw-250g',
        label: '250g Kraft Bag',
        weightOrVolume: '250 g whole dried chunks',
        pricePlaceholder: 36.0,
        skuPlaceholder: 'SC-RAW-250',
      },
      {
        id: 'raw-500g',
        label: '500g Harvest Reserve',
        weightOrVolume: '500 g whole dried chunks',
        pricePlaceholder: 64.0,
        skuPlaceholder: 'SC-RAW-500',
      },
    ],
    ingredients: [
      '100% Raw Wild-Harvested Siberian Chaga (Inonotus obliquus) pieces',
      'Unprocessed and unextracted whole botanical material',
    ],
    usageInstructions:
      'Place 2–3 medium chunks (approx. 15–20 g) into 1 litre of water. Bring just below a boil and simmer gently covered for 45–90 minutes until deep dark brown. Store remaining damp chunks refrigerated in water or freeze between brews; a batch may be simmered 2–3 times.',
    sourcingAndExtraction:
      'Harvested exclusively from live birch trees in Siberia during cold months when sap dormancy concentrates the sclerotium, then carefully air-dried.',
    faqs: [
      {
        question: 'How many times can I reuse raw chaga chunks?',
        answer:
          'Whole chunks can typically be simmered two to three times before the liquid loses its deep mahogany colour and earthy aroma.',
      },
      {
        question: 'Why does the chunk have both a black exterior and a golden-brown core?',
        answer:
          'The dark outer crust contains concentrated natural melanin formed in response to harsh Siberian weather, while the inner amber mass holds woody polysaccharides and birch-derived compounds.',
      },
    ],
  },
  {
    id: 'chaga-liquid-tincture',
    slug: 'siberian-chaga-dual-tincture',
    name: 'Chaga Dual Liquid Extract',
    subtitle: 'Concentrated Hydro-Ethanolic Dropper Tincture',
    category: 'Tinctures',
    vesselStyle: 'dropper-bottle',
    featured: false,
    shortDescription:
      'Two-stage water and organic spirit extraction bottled in UV-protective amber glass with graduated glass pipette.',
    fullDescription:
      'Crafted through sequential hot-water extraction and gentle botanical maceration, this dual liquid extract captures both water-soluble beta-glucans and alcohol-soluble triterpenes including betulinic acid naturally present in birch-grown chaga.',
    pricePlaceholder: 58.0,
    reviewPlaceholderNote: 'Sample rating placeholder · Verified customer reviews connect via WooCommerce',
    supportsSubscriptionPreview: true,
    subscriptionDiscountLabel: 'Recurring replenishment preview (10% planned savings)',
    heroImage: MEDIA.sayanTaiga,
    secondaryImages: [MEDIA.macroBark, MEDIA.ritualTea],
    variants: [
      {
        id: 'tincture-50ml',
        label: '50ml Amber Dropper',
        weightOrVolume: '50 ml (approx. 50 dropper servings)',
        pricePlaceholder: 58.0,
        skuPlaceholder: 'SC-TIN-050',
      },
      {
        id: 'tincture-100ml',
        label: '100ml Apothecary Dropper',
        weightOrVolume: '100 ml (approx. 100 dropper servings)',
        pricePlaceholder: 98.0,
        skuPlaceholder: 'SC-TIN-100',
      },
    ],
    ingredients: [
      'Wild Siberian Chaga (Inonotus obliquus) fruiting sclerotium',
      'Purified spring water & organic grain alcohol (25% ABV)',
    ],
    usageInstructions:
      'Add 1 full dropper (1 ml) directly under the tongue or stir into warm tea, water, or morning coffee.',
    sourcingAndExtraction:
      'Dual-extracted in small batches from Siberian birch chaga to deliver both hydrophilic and lipophilic botanical fractions.',
    faqs: [
      {
        question: 'Why use a dual extraction for liquid chaga?',
        answer:
          'Hot water draws out polysaccharides and beta-glucans, while botanical spirit helps extract birch-derived triterpenes such as betulin and inotodiol.',
      },
    ],
  },
  {
    id: 'chaga-botanical-cream',
    slug: 'siberian-chaga-botanical-cream',
    name: 'Chaga Botanical Recovery Cream',
    subtitle: 'Topical Siberian Chaga & Birch Emulsion',
    category: 'Creams',
    vesselStyle: 'cream-jar',
    featured: false,
    shortDescription:
      'Rich barrier-nourishing botanical skin cream formulated with concentrated Siberian chaga extract and cold-pressed oils.',
    fullDescription:
      'Drawing on long-standing northern traditions of topical botanical balms during harsh winters, this velvety emulsion pairs wild Siberian chaga extract with soothing plant lipids to comfort dry, weather-exposed skin without synthetic fragrance or mineral oils.',
    pricePlaceholder: 62.0,
    reviewPlaceholderNote: 'Sample rating placeholder · Verified customer reviews connect via WooCommerce',
    supportsSubscriptionPreview: false,
    heroImage: MEDIA.winterBirch,
    secondaryImages: [MEDIA.heroForest, MEDIA.macroBark],
    variants: [
      {
        id: 'cream-50ml',
        label: '50ml Miron / Amber Jar',
        weightOrVolume: '50 ml',
        pricePlaceholder: 62.0,
        skuPlaceholder: 'SC-CRM-050',
      },
    ],
    ingredients: [
      'Aqua, Inonotus Obliquus (Chaga) Extract, Hippophae Rhamnoides (Sea Buckthorn) Oil, Betula Alba Bark Extract, Shea Butter, Vitamin E',
      'Formulated without parabens, silicones, or synthetic perfumes',
    ],
    usageInstructions:
      'Warm a small amount between clean fingertips and press gently onto cleansed face, hands, or dry areas morning and night.',
    sourcingAndExtraction:
      'Topical chaga extract prepared from wild Siberian sclerotia blended into a stable plant-based emulsion.',
    faqs: [
      {
        question: 'Does the cream leave dark chaga residue on skin?',
        answer:
          'No. Although it carries a natural warm beige tint from botanical extracts, it absorbs cleanly without staining.',
      },
    ],
  },
  {
    id: 'chaga-birch-oil',
    slug: 'siberian-chaga-birch-body-oil',
    name: 'Siberian Chaga & Birch Oil',
    subtitle: 'Slow-Infused Botanical Body & Scalp Oil',
    category: 'Oils',
    vesselStyle: 'oil-bottle',
    featured: false,
    shortDescription:
      'Warm macerated oil infusing wild Siberian chaga and birch bark in cold-pressed cedar nut and sunflower lipids.',
    fullDescription:
      'Created for evening massage and post-bath nourishment, our botanical oil slowly macerates finely crushed Siberian chaga alongside fragrant birch bark in cold-pressed Siberian cedar nut oil.',
    pricePlaceholder: 52.0,
    reviewPlaceholderNote: 'Sample rating placeholder · Verified customer reviews connect via WooCommerce',
    supportsSubscriptionPreview: false,
    heroImage: MEDIA.sayanTaiga,
    secondaryImages: [MEDIA.winterBirch, MEDIA.macroBark],
    variants: [
      {
        id: 'oil-100ml',
        label: '100ml Glass Flacon',
        weightOrVolume: '100 ml',
        pricePlaceholder: 52.0,
        skuPlaceholder: 'SC-OIL-100',
      },
    ],
    ingredients: [
      'Pinus Sibirica (Siberian Cedar Nut) Seed Oil, Helianthus Annuus Seed Oil, Inonotus Obliquus Extract, Betula Alba Bark Oil',
    ],
    usageInstructions:
      'Apply 4–6 drops to damp skin after bathing or massage sparingly into dry ends and scalp.',
    sourcingAndExtraction:
      'Macerated slowly over several weeks at gentle warmth to preserve delicate plant fatty acids.',
    faqs: [
      {
        question: 'What does the oil smell like?',
        answer:
          'It carries a subtle, dry woody aroma from cold-pressed cedar nut oil and birch bark with no added essential oil perfume.',
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string, limit = 3): Product[] {
  return PRODUCTS.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
