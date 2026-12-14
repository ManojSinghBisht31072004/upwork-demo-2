import { InstagramPost, Testimonial } from '../types/store';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Maya Alverez',
    role: 'Creative Producer',
    location: 'Santa Monica, CA',
    quote:
      'I used to default to stiff office wear that made me feel tense by noon. Switching to the Courtyard Uniform Set gave me structured polish on video calls and calm ease through late-night edits.',
    productPurchased: 'The Courtyard Uniform Set',
  },
  {
    id: 'test-2',
    name: 'Devon Brooks',
    role: 'Physical Therapist',
    location: 'Laguna Beach, CA',
    quote:
      'Most wellness brands feel performative. The 310gsm Grounded Tee just fits right—substantial weight, zero loud logos, and a quiet reminder inside the collar that grounds my morning routine.',
    productPurchased: 'The Grounded Heavyweight Tee',
  },
  {
    id: 'test-3',
    name: 'Hannah Chen',
    role: 'Architect & Studio Founder',
    location: 'Los Angeles, CA',
    quote:
      'The Morning Ritual Crewneck holds its shape after twenty washes without losing its softness. Knowing 1% supports local youth mental health collectives makes wearing it feel intentional.',
    productPurchased: 'Morning Ritual Crewneck',
  },
];

export const INSTAGRAM_GRID: InstagramPost[] = [
  {
    id: 'ig-1',
    title: 'Capsule 01 Campaign',
    type: 'Campaign',
    image: '/images/hero-socal-editorial.jpg',
    bgHex: '#1C1B19',
    textHex: '#F7F5F0',
    caption: 'Capsule 01 arrives in Laguna Beach. Heavyweight forms made for quiet confidence.',
  },
  {
    id: 'ig-2',
    title: 'Daily Grounding Quote',
    type: 'Quote',
    bgHex: '#EDE8DF',
    textHex: '#1C1B19',
    headline: 'Confidence is rarely loud. It is the stillness of knowing who you are.',
    subline: 'SOLEN · DAILY PRACTICE',
    caption: 'A quiet reminder for the week ahead. Save for Monday mornings.',
  },
  {
    id: 'ig-3',
    title: 'Studio Product Spotlight',
    type: 'Product',
    image: '/images/product-tee-sand.png',
    bgHex: '#F7F5F0',
    textHex: '#1C1B19',
    caption: '310gsm organic combed cotton. Boxy shoulder, grounded drape.',
  },
  {
    id: 'ig-4',
    title: 'Courtyard Portrait',
    type: 'Campaign',
    image: '/images/collection-courtyard-hoodie.jpg',
    bgHex: '#EAE4DA',
    textHex: '#1C1B19',
    caption: 'Sunlit afternoons in muted taupe. Designed in Southern California.',
  },
  {
    id: 'ig-5',
    title: 'Pre-Launch Announcement',
    type: 'Quote',
    bgHex: '#1C1B19',
    textHex: '#F7F5F0',
    headline: 'Capsule 01 — Founding Member Access',
    subline: '1% TO SOCAL MENTAL WELLNESS',
    caption: 'Join the waitlist for early access to our inaugural seasonal drop.',
  },
  {
    id: 'ig-6',
    title: 'Morning Ritual Crewneck',
    type: 'Product',
    image: '/images/product-crewneck-ivory.jpg',
    bgHex: '#EDE8DF',
    textHex: '#1C1B19',
    caption: 'Unbleached warm ivory loopback fleece. Protect your morning pace.',
  },
  {
    id: 'ig-7',
    title: 'Coastal Bluff Editorial',
    type: 'Campaign',
    image: '/images/story-laguna-bluff.jpg',
    bgHex: '#4F5E4E',
    textHex: '#F7F5F0',
    caption: 'Golden hour along the Laguna cliffs in coastal slate mineral dye.',
  },
  {
    id: 'ig-8',
    title: 'Atelier Principles',
    type: 'Journal',
    bgHex: '#A8844C',
    textHex: '#F7F5F0',
    headline: 'Three Things We Refuse to Rush: Sleep, Craft, Healing.',
    subline: 'ISSUE 01 · JOURNAL',
    caption: 'Notes from our founder on building a calmer uniform.',
  },
  {
    id: 'ig-9',
    title: 'Daily Essentials Flatlay',
    type: 'Product',
    image: '/images/product-accessories-essentials.jpg',
    bgHex: '#F7F5F0',
    textHex: '#1C1B19',
    caption: '18oz organic canvas carryall, washed cap, and archival linen journal.',
  },
];

export const BRAND_VOICE_GUIDELINES = [
  {
    principle: 'Calm Authority',
    weSay: '"Crafted to anchor your day in quiet confidence."',
    weAvoid: '"SLAY YOUR GOALS IN OUR ULTRA-COMFY FIT!!"',
  },
  {
    principle: 'Grounded Wellness',
    weSay: '"Clothing as a tactile reminder to breathe and move intentionally."',
    weAvoid: '"Manifest instant enlightenment and cosmic alignment."',
  },
  {
    principle: 'Material Honesty',
    weSay: '"480gsm California-milled organic cotton French terry."',
    weAvoid: '"Revolutionary miracle fabric technology."',
  },
  {
    principle: 'Inclusive Empowerment',
    weSay: '"Designed for real bodies in unhurried motion."',
    weAvoid: '"Fix your wardrobe flaws today."',
  },
];
