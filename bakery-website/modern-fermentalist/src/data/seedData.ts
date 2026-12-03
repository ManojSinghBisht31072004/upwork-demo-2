import { APP_CONFIG } from '@/config';
import type {
  BakerySettings,
  BreadDropEvent,
  CommunityEvent,
  FaqItem,
  Order,
  Product,
  SiteContent,
  Testimonial,
} from '@/types/bakery';

function offsetIso(daysFromNow: number, hoursOffset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  d.setHours(d.getHours() + hoursOffset, 0, 0, 0);
  return d.toISOString();
}

function offsetDateOnly(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod_country_sourdough',
    slug: 'country-sourdough-loaf',
    name: 'Country Sourdough Loaf',
    category: 'Sourdough Loaves',
    price: 12,
    shortDescription: 'Our signature 36-hour cold-fermented boule with a caramelized blistered crust.',
    description:
      'Hand-mixed with organic Northeast stone-milled bread flour, freshly milled whole wheat, filtered water, and Atlantic sea salt. Cold-proofed for 36 hours for an open, custardy crumb and balanced tang.',
    ingredients: 'Organic unbleached bread flour, organic whole wheat flour, filtered water, wild levain, sea salt.',
    allergens: ['Wheat'],
    weight: '900g boule',
    fermentationHours: 36,
    image: '/images/country-sourdough.jpg',
    isActive: true,
    isFeatured: true,
    isSeasonal: false,
    defaultInventoryLimit: 18,
    tastingNotes: 'Toasted hazelnut crust, mild yogurt acidity, honeyed wheat finish.',
  },
  {
    id: 'prod_seeded_sourdough',
    slug: 'seeded-sourdough',
    name: 'Seeded Sourdough',
    category: 'Sourdough Loaves',
    price: 14,
    shortDescription: 'Country dough folded and rolled in toasted sesame, golden flax, sunflower, and pepitas.',
    description:
      'Built on our classic country levain and loaded inside and out with a four-seed soaker. Toasting the seeds prior to soaking releases deep nutty aromatics while keeping the crumb tender for days.',
    ingredients: 'Organic bread flour, whole grain spelt, toasted white & black sesame, golden flax, sunflower seeds, pumpkin seeds, sea salt.',
    allergens: ['Wheat', 'Sesame'],
    weight: '950g batard',
    fermentationHours: 38,
    image: '/images/seeded-sourdough.jpg',
    isActive: true,
    isFeatured: true,
    isSeasonal: false,
    defaultInventoryLimit: 14,
    tastingNotes: 'Roasted sesame aroma, earthy spelt depth, deeply crunchy seeded bark.',
  },
  {
    id: 'prod_cinnamon_rolls',
    slug: 'cinnamon-rolls',
    name: 'Cinnamon Rolls',
    category: 'Sweet Bakes',
    price: 18,
    shortDescription: 'Four-pack of naturally leavened sourdough brioche rolls with Madagascar vanilla glaze.',
    description:
      'Feather-light sourdough brioche laminated with cultured Normandy-style butter, dark brown sugar, and true Ceylon cinnamon. Finished warm from the deck oven with whipped vanilla bean cream cheese icing.',
    ingredients: 'Organic flour, cultured butter, pasture-raised eggs, whole milk, dark brown sugar, Ceylon cinnamon, cream cheese, vanilla bean, levain.',
    allergens: ['Wheat', 'Dairy', 'Eggs'],
    weight: 'Box of 4 generous rolls',
    fermentationHours: 28,
    image: '/images/cinnamon-rolls.jpg',
    isActive: true,
    isFeatured: true,
    isSeasonal: false,
    defaultInventoryLimit: 12,
    tastingNotes: 'Warm Ceylon spice, tangy cream cheese silkiness, cloud-soft brioche pull.',
  },
  {
    id: 'prod_rosemary_focaccia',
    slug: 'rosemary-focaccia',
    name: 'Rosemary Focaccia',
    category: 'Focaccia & Flatbreads',
    price: 15,
    shortDescription: 'High-hydration olive oil sourdough slab dimpled with garden rosemary and flaky sea salt.',
    description:
      'Cold-fermented for 48 hours at 85% hydration and baked in cast iron coated with cold-pressed Sicilian extra virgin olive oil. Crisp golden bottom, airy honeycomb interior, aromatic fresh rosemary.',
    ingredients: 'Organic bread flour, cold-pressed Sicilian olive oil, fresh rosemary, Maldon flaky sea salt, wild levain.',
    allergens: ['Wheat'],
    weight: '9x11 inch half-slab',
    fermentationHours: 48,
    image: '/images/rosemary-focaccia.jpg',
    isActive: true,
    isFeatured: true,
    isSeasonal: false,
    defaultInventoryLimit: 16,
    tastingNotes: 'Fruity olive oil richness, crisp golden edges, fragrant piney rosemary.',
  },
  {
    id: 'prod_seasonal_special',
    slug: 'seasonal-special-loaf',
    name: 'Seasonal Special Loaf',
    category: 'Seasonal Specials',
    price: 16,
    shortDescription: 'Roasted Mission Fig, Toasted Walnut & Hudson Valley Wildflower Honey Sourdough.',
    description:
      'Our rotating small-batch seasonal release. Slow-roasted Mission figs macerated in warm wildflower honey and folded with toasted California walnuts into a whole-grain rye-kissed sourdough base.',
    ingredients: 'Organic bread flour, dark rye, Mission figs, toasted walnuts, wildflower honey, wild levain, sea salt.',
    allergens: ['Wheat', 'Tree Nuts (Walnuts)'],
    weight: '920g batard',
    fermentationHours: 40,
    image: '/images/seasonal-special.jpg',
    isActive: true,
    isFeatured: true,
    isSeasonal: true,
    defaultInventoryLimit: 10,
    tastingNotes: 'Jammy caramelized fig, buttery roasted walnut, subtle floral sweetness.',
  },
];

export function createSeedEvents(): BreadDropEvent[] {
  const satPickup = offsetDateOnly(3);
  const seasonalPickup = offsetDateOnly(6);
  const nextWeekPickup = offsetDateOnly(10);
  const pastPickup = offsetDateOnly(-4);

  return [
    {
      id: 'evt_weekly_drop_current',
      slug: 'saturday-weekly-bread-drop',
      title: 'Saturday Weekly Bread Drop',
      type: 'Weekly Bread Drop',
      subtitle: 'Our signature weekend bake — limited small-batch deck-oven loaves and morning rolls.',
      description:
        'Preorder your weekend sourdough and morning pastries for porch pickup in West Brighton. Every loaf is mixed Thursday, cold-fermented Friday, and baked fresh before dawn on Saturday.',
      opensAt: offsetIso(-2, -4),
      closesAt: offsetIso(2, 6),
      pickupDate: satPickup,
      pickupLocation: APP_CONFIG.pickupAddress,
      isActive: true,
      productIds: [
        'prod_country_sourdough',
        'prod_seeded_sourdough',
        'prod_cinnamon_rolls',
        'prod_rosemary_focaccia',
        'prod_seasonal_special',
      ],
      inventoryByProduct: {
        prod_country_sourdough: { limit: 18, sold: 14 },
        prod_seeded_sourdough: { limit: 14, sold: 12 },
        prod_cinnamon_rolls: { limit: 8, sold: 7 }, // 1 left to test last-item sold-out flow immediately
        prod_rosemary_focaccia: { limit: 14, sold: 9 },
        prod_seasonal_special: { limit: 10, sold: 8 },
      },
      pickupSlots: [
        {
          id: 'slot_sat_0900',
          eventId: 'evt_weekly_drop_current',
          date: satPickup,
          startTime: '09:00',
          endTime: '10:00',
          label: '9:00 AM – 10:00 AM',
          maxOrders: 4,
          bookedOrders: 4, // Full slot demo!
        },
        {
          id: 'slot_sat_1000',
          eventId: 'evt_weekly_drop_current',
          date: satPickup,
          startTime: '10:00',
          endTime: '11:00',
          label: '10:00 AM – 11:00 AM',
          maxOrders: 8,
          bookedOrders: 3,
        },
        {
          id: 'slot_sat_1100',
          eventId: 'evt_weekly_drop_current',
          date: satPickup,
          startTime: '11:00',
          endTime: '12:00',
          label: '11:00 AM – 12:00 PM',
          maxOrders: 8,
          bookedOrders: 2,
        },
      ],
    },
    {
      id: 'evt_seasonal_harvest',
      slug: 'winter-table-seasonal-preorder',
      title: 'Winter Table Seasonal Preorder',
      type: 'Seasonal Preorder',
      subtitle: 'Curated dinner-party loaves, olive oil focaccia, and fig-walnut centerpieces.',
      description:
        'An independent mid-week seasonal drop created for dinner gatherings and gifting. Runs concurrently alongside our Saturday Bread Drop with its own dedicated oven schedule and stock.',
      opensAt: offsetIso(-1, -2),
      closesAt: offsetIso(4, 8),
      pickupDate: seasonalPickup,
      pickupLocation: APP_CONFIG.pickupAddress,
      isActive: true,
      productIds: [
        'prod_seasonal_special',
        'prod_rosemary_focaccia',
        'prod_country_sourdough',
        'prod_cinnamon_rolls',
      ],
      inventoryByProduct: {
        prod_seasonal_special: { limit: 12, sold: 6 },
        prod_rosemary_focaccia: { limit: 12, sold: 5 },
        prod_country_sourdough: { limit: 12, sold: 4 },
        prod_cinnamon_rolls: { limit: 8, sold: 5 },
      },
      pickupSlots: [
        {
          id: 'slot_sea_1500',
          eventId: 'evt_seasonal_harvest',
          date: seasonalPickup,
          startTime: '15:00',
          endTime: '16:30',
          label: '3:00 PM – 4:30 PM',
          maxOrders: 10,
          bookedOrders: 2,
        },
        {
          id: 'slot_sea_1630',
          eventId: 'evt_seasonal_harvest',
          date: seasonalPickup,
          startTime: '16:30',
          endTime: '18:00',
          label: '4:30 PM – 6:00 PM',
          maxOrders: 10,
          bookedOrders: 1,
        },
      ],
    },
    {
      id: 'evt_upcoming_drop',
      slug: 'next-weekend-artisan-bake',
      title: 'Next Weekend Artisan Bread Drop',
      type: 'Weekly Bread Drop',
      subtitle: 'Ordering opens next Wednesday at 10:00 AM Eastern.',
      description:
        'Preview next week’s bake menu ahead of time. Join our newsletter for early access reminders when the ordering window opens.',
      opensAt: offsetIso(4, 2),
      closesAt: offsetIso(9, 2),
      pickupDate: nextWeekPickup,
      pickupLocation: APP_CONFIG.pickupAddress,
      isActive: true,
      productIds: [
        'prod_country_sourdough',
        'prod_seeded_sourdough',
        'prod_rosemary_focaccia',
        'prod_cinnamon_rolls',
      ],
      inventoryByProduct: {
        prod_country_sourdough: { limit: 20, sold: 0 },
        prod_seeded_sourdough: { limit: 14, sold: 0 },
        prod_rosemary_focaccia: { limit: 14, sold: 0 },
        prod_cinnamon_rolls: { limit: 12, sold: 0 },
      },
      pickupSlots: [
        {
          id: 'slot_next_0900',
          eventId: 'evt_upcoming_drop',
          date: nextWeekPickup,
          startTime: '09:00',
          endTime: '10:30',
          label: '9:00 AM – 10:30 AM',
          maxOrders: 10,
          bookedOrders: 0,
        },
        {
          id: 'slot_next_1030',
          eventId: 'evt_upcoming_drop',
          date: nextWeekPickup,
          startTime: '10:30',
          endTime: '12:00',
          label: '10:30 AM – 12:00 PM',
          maxOrders: 10,
          bookedOrders: 0,
        },
      ],
    },
    {
      id: 'evt_closed_brunch',
      slug: 'last-saturday-bake-archive',
      title: 'Last Saturday Morning Bake',
      type: 'Special Event Menu',
      subtitle: 'Sold-out archive bake from last weekend.',
      description:
        'Ordering for this bake has closed and all preorders have been fulfilled. Browse our active drops above to reserve loaves from upcoming bakes.',
      opensAt: offsetIso(-9, 0),
      closesAt: offsetIso(-5, 0),
      pickupDate: pastPickup,
      pickupLocation: APP_CONFIG.pickupAddress,
      isActive: true,
      productIds: ['prod_country_sourdough', 'prod_seeded_sourdough', 'prod_cinnamon_rolls'],
      inventoryByProduct: {
        prod_country_sourdough: { limit: 16, sold: 16 },
        prod_seeded_sourdough: { limit: 12, sold: 12 },
        prod_cinnamon_rolls: { limit: 10, sold: 10 },
      },
      pickupSlots: [
        {
          id: 'slot_past_0900',
          eventId: 'evt_closed_brunch',
          date: pastPickup,
          startTime: '09:00',
          endTime: '11:00',
          label: '9:00 AM – 11:00 AM',
          maxOrders: 12,
          bookedOrders: 12,
        },
      ],
    },
  ];
}

export function createSeedOrders(events: BreadDropEvent[]): Order[] {
  const currentDrop = events[0];
  const seasonalDrop = events[1];
  const closedDrop = events[3];

  return [
    {
      id: 'ord_seed_1041',
      orderNumber: 'MF-2026-1041',
      idempotencyKey: 'seed_key_1041',
      eventId: currentDrop.id,
      eventTitle: currentDrop.title,
      customerName: 'Elena Marchetti',
      customerEmail: 'elena.marchetti@example.com',
      customerPhone: '(718) 555-0132',
      pickupDate: currentDrop.pickupDate,
      pickupSlotId: 'slot_sat_0900',
      pickupSlotLabel: '9:00 AM – 10:00 AM',
      paymentMethod: 'Zelle',
      notes: 'Could you please leave the loaf whole (unsliced)? Thank you!',
      items: [
        { productId: 'prod_country_sourdough', productName: 'Country Sourdough Loaf', unitPrice: 12, quantity: 2, lineTotal: 24 },
        { productId: 'prod_cinnamon_rolls', productName: 'Cinnamon Rolls', unitPrice: 18, quantity: 1, lineTotal: 18 },
      ],
      totalAmount: 42,
      status: 'Confirmed',
      createdAt: offsetIso(-1, -6),
      updatedAt: offsetIso(-1, -5),
    },
    {
      id: 'ord_seed_1042',
      orderNumber: 'MF-2026-1042',
      idempotencyKey: 'seed_key_1042',
      eventId: currentDrop.id,
      eventTitle: currentDrop.title,
      customerName: 'Marcus Vance',
      customerEmail: 'mvance.si@example.com',
      customerPhone: '(917) 555-0188',
      pickupDate: currentDrop.pickupDate,
      pickupSlotId: 'slot_sat_1000',
      pickupSlotLabel: '10:00 AM – 11:00 AM',
      paymentMethod: 'Venmo',
      notes: 'Excited to try the fig walnut loaf this week.',
      items: [
        { productId: 'prod_seeded_sourdough', productName: 'Seeded Sourdough', unitPrice: 14, quantity: 1, lineTotal: 14 },
        { productId: 'prod_seasonal_special', productName: 'Seasonal Special Loaf', unitPrice: 16, quantity: 1, lineTotal: 16 },
        { productId: 'prod_rosemary_focaccia', productName: 'Rosemary Focaccia', unitPrice: 15, quantity: 1, lineTotal: 15 },
      ],
      totalAmount: 45,
      status: 'Confirmed',
      createdAt: offsetIso(-1, -2),
      updatedAt: offsetIso(-1, -1),
    },
    {
      id: 'ord_seed_1043',
      orderNumber: 'MF-2026-1043',
      idempotencyKey: 'seed_key_1043',
      eventId: currentDrop.id,
      eventTitle: currentDrop.title,
      customerName: 'Priya Nair',
      customerEmail: 'priya.nair@example.com',
      customerPhone: '(347) 555-0147',
      pickupDate: currentDrop.pickupDate,
      pickupSlotId: 'slot_sat_1000',
      pickupSlotLabel: '10:00 AM – 11:00 AM',
      paymentMethod: 'Cash',
      notes: 'Bringing exact change at pickup.',
      items: [
        { productId: 'prod_country_sourdough', productName: 'Country Sourdough Loaf', unitPrice: 12, quantity: 1, lineTotal: 12 },
        { productId: 'prod_rosemary_focaccia', productName: 'Rosemary Focaccia', unitPrice: 15, quantity: 2, lineTotal: 30 },
      ],
      totalAmount: 42,
      status: 'Pending',
      createdAt: offsetIso(0, -5),
      updatedAt: offsetIso(0, -5),
    },
    {
      id: 'ord_seed_1044',
      orderNumber: 'MF-2026-1044',
      idempotencyKey: 'seed_key_1044',
      eventId: currentDrop.id,
      eventTitle: currentDrop.title,
      customerName: 'Daniel O’Connor',
      customerEmail: 'doconnor@example.com',
      customerPhone: '(718) 555-0165',
      pickupDate: currentDrop.pickupDate,
      pickupSlotId: 'slot_sat_1100',
      pickupSlotLabel: '11:00 AM – 12:00 PM',
      paymentMethod: 'Zelle',
      notes: '',
      items: [
        { productId: 'prod_seeded_sourdough', productName: 'Seeded Sourdough', unitPrice: 14, quantity: 2, lineTotal: 28 },
      ],
      totalAmount: 28,
      status: 'Ready for Pickup',
      createdAt: offsetIso(0, -3),
      updatedAt: offsetIso(0, -1),
    },
    {
      id: 'ord_seed_1045',
      orderNumber: 'MF-2026-1045',
      idempotencyKey: 'seed_key_1045',
      eventId: seasonalDrop.id,
      eventTitle: seasonalDrop.title,
      customerName: 'Claire Beauregard',
      customerEmail: 'claire.b@example.com',
      customerPhone: '(646) 555-0192',
      pickupDate: seasonalDrop.pickupDate,
      pickupSlotId: 'slot_sea_1500',
      pickupSlotLabel: '3:00 PM – 4:30 PM',
      paymentMethod: 'Venmo',
      notes: 'Hosting friends for dinner — thank you!',
      items: [
        { productId: 'prod_seasonal_special', productName: 'Seasonal Special Loaf', unitPrice: 16, quantity: 2, lineTotal: 32 },
        { productId: 'prod_rosemary_focaccia', productName: 'Rosemary Focaccia', unitPrice: 15, quantity: 1, lineTotal: 15 },
      ],
      totalAmount: 47,
      status: 'Confirmed',
      createdAt: offsetIso(0, -2),
      updatedAt: offsetIso(0, -2),
    },
    {
      id: 'ord_seed_1038',
      orderNumber: 'MF-2026-1038',
      idempotencyKey: 'seed_key_1038',
      eventId: closedDrop.id,
      eventTitle: closedDrop.title,
      customerName: 'Hannah Goldberg',
      customerEmail: 'hgoldberg@example.com',
      customerPhone: '(718) 555-0119',
      pickupDate: closedDrop.pickupDate,
      pickupSlotId: 'slot_past_0900',
      pickupSlotLabel: '9:00 AM – 11:00 AM',
      paymentMethod: 'Zelle',
      notes: 'Regular Saturday pickup.',
      items: [
        { productId: 'prod_country_sourdough', productName: 'Country Sourdough Loaf', unitPrice: 12, quantity: 2, lineTotal: 24 },
        { productId: 'prod_cinnamon_rolls', productName: 'Cinnamon Rolls', unitPrice: 18, quantity: 1, lineTotal: 18 },
      ],
      totalAmount: 42,
      status: 'Completed',
      createdAt: offsetIso(-6, 0),
      updatedAt: offsetIso(-4, 0),
    },
  ];
}

export const SEED_SITE_CONTENT: SiteContent = {
  announcementText: 'Saturday Weekly Bread Drop & Winter Table Preorder are now open for Staten Island pickup.',
  announcementEnabled: true,
  heroTitle: 'Slow-fermented sourdough, baked in small batches on Staten Island.',
  heroSubtitle:
    'Hand-shaped loaves using organic Northeast stone-milled grains, wild levain, and 36-hour cold fermentation. Reserve your loaves during our weekly Bread Drops.',
  bakerNoteTitle: 'Fermentation is patience you can taste.',
  bakerNoteBody:
    'We never use commercial yeast, dough conditioners, or shortcuts. Every loaf begins with our ten-year-old wild starter and regional flour milled in New York State, shaped by hand and baked on blazing-hot hearth stone.',
  pickupSummary: 'Porch pickup in West Brighton, Staten Island (exact directions included on your confirmation).',
  pickupHours: 'Saturdays 9:00 AM – 12:00 PM · Select Seasonal Drops Wed 3:00 PM – 6:00 PM',
};

export const SEED_SETTINGS: BakerySettings = {
  bakeryName: APP_CONFIG.brandName,
  pickupLocation: APP_CONFIG.pickupAddress,
  contactEmail: APP_CONFIG.contactEmail,
  contactPhone: APP_CONFIG.phone,
  zelleHandle: 'orders@modernfermentalist.com',
  venmoHandle: '@ModernFermentalist',
  lowStockThreshold: 3,
  maxQuantityPerProduct: 6,
  acceptedPayments: ['Zelle', 'Venmo', 'Cash'],
};

export const SEED_COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: 'ce_1',
    title: 'St. George Greenmarket Pop-Up Table',
    date: offsetDateOnly(12),
    time: '8:30 AM – 1:00 PM',
    location: 'St. Mark’s Place & Hyatt Street, Staten Island',
    category: 'Pop-Up Market',
    description:
      'Find us beside the orchard stand with fresh Country Boules, Rosemary Focaccia squares, and jars of active house sourdough starter.',
    spotsNote: 'Walk-up sales until sold out',
    linkedDropId: 'evt_weekly_drop_current',
  },
  {
    id: 'ce_2',
    title: 'Hands-On Wild Levain & Scoring Workshop',
    date: offsetDateOnly(19),
    time: '2:00 PM – 5:30 PM',
    location: 'Snug Harbor Cultural Center · Studio B',
    category: 'Workshop',
    description:
      'An intimate afternoon covering starter maintenance, hydration feel, coil folds, banneton shaping, and razor scoring. Leave with a shaped boule ready to bake at home.',
    spotsNote: 'Limited to 10 guests',
  },
  {
    id: 'ce_3',
    title: 'Winter Solstice Wine & Hearth Pairing',
    date: offsetDateOnly(26),
    time: '6:00 PM – 8:30 PM',
    location: 'West Brighton Tasting Room, Staten Island',
    category: 'Collaboration',
    description:
      'Featuring warm Fig & Walnut Sourdough, cultured sea-salt butter flights, and low-intervention natural wines poured by our local partners.',
    spotsNote: 'Preorder loaves available at event',
    linkedDropId: 'evt_seasonal_harvest',
  },
];

export const SEED_FAQS: FaqItem[] = [
  {
    id: 'faq_1',
    category: 'Ordering',
    question: 'How do weekly Bread Drops work?',
    answer:
      'Because every loaf undergoes a 36 to 48 hour natural fermentation in our small deck oven, we bake to order in scheduled drops. Select an open drop on the Bread Drops page, choose your items and pickup time window, and submit your preorder before the drop closes or sells out.',
  },
  {
    id: 'faq_2',
    category: 'Ordering',
    question: 'Can I order from two different Bread Drops?',
    answer:
      'Yes. Each Bread Drop (such as our Saturday Weekly Drop and a Seasonal Preorder) runs on its own oven schedule and inventory pool. Complete one checkout per drop so your pickup date and time slot stay neatly organized.',
  },
  {
    id: 'faq_3',
    category: 'Pickup',
    question: 'Where and when do I pick up my order?',
    answer:
      'Pickup takes place at our West Brighton microbakery window in Staten Island, NY during the 1-hour slot you select at checkout. Your confirmation receipt includes your order number and pickup window.',
  },
  {
    id: 'faq_4',
    category: 'Pickup',
    question: 'What if I am running late for my pickup slot?',
    answer:
      'Send us a quick email or text with your order number. We hold paid orders until 2:00 PM on pickup day in breathable paper bags so the crust stays crisp.',
  },
  {
    id: 'faq_5',
    category: 'Payment & Cancellations',
    question: 'Which payment methods do you accept?',
    answer:
      'We accept Zelle, Venmo, and exact Cash at pickup. Payment details and handles are shown clearly at checkout and on your order confirmation.',
  },
  {
    id: 'faq_6',
    category: 'Payment & Cancellations',
    question: 'What is your cancellation policy?',
    answer:
      'Because we mix dough 36 hours ahead of baking, cancellations are accepted up to 24 hours before the ordering window closes. Cancelled orders immediately release their loaves back into available drop stock for neighbors on Staten Island.',
  },
  {
    id: 'faq_7',
    category: 'Bread & Care',
    question: 'How should I store my sourdough loaf?',
    answer:
      'Keep your loaf cut-side down on a wooden board or inside a linen bread bag at room temperature for up to 3 days. Avoid refrigerating sourdough. For longer storage, slice the loaf and freeze in an airtight bag for up to 2 months—toast straight from frozen.',
  },
  {
    id: 'faq_8',
    category: 'Bread & Care',
    question: 'Do your bakes contain allergens?',
    answer:
      'All breads contain wheat gluten and are baked in a microbakery that handles sesame, tree nuts (walnuts), dairy, and eggs. Specific allergen notes are listed on every product card.',
  },
];

export const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test_1',
    quote:
      'We used to drive into Brooklyn every weekend for real crusty sourdough. The Modern Fermentalist’s Country Boule has a deeper caramelized crust and stays tender through Tuesday morning toast.',
    author: 'Elena Marchetti',
    neighborhood: 'West Brighton, Staten Island',
    favoriteBake: 'Country Sourdough Loaf',
  },
  {
    id: 'test_2',
    quote:
      'I set a calendar reminder every Wednesday for the Seeded Sourdough and Cinnamon Rolls. Pickup takes thirty seconds and the loaves are still singing on the cooling rack.',
    author: 'Marcus Vance',
    neighborhood: 'St. George, Staten Island',
    favoriteBake: 'Seeded Sourdough & Cinnamon Rolls',
  },
  {
    id: 'test_3',
    quote:
      'Ordered two Rosemary Focaccia slabs and the Fig & Walnut loaf for our family dinner—everyone asked which Manhattan bakery they came from. Thrilled this craft lives right here on the island.',
    author: 'Priya Nair',
    neighborhood: 'Grymes Hill, Staten Island',
    favoriteBake: 'Rosemary Focaccia',
  },
];
