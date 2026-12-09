# Ruamchok Mall & Ruamchok Market — Visual & Real-Photography Upgrade Plan

This plan upgrades the prototype to use 100% real photographic imagery across every store, promotion, event, and hero slot while aligning the Homepage, Store Directory, Events, Leasing, and Contact pages with your attached visual design mockup (`image_485a9b8c.png`).

## User Review & Confirmed Decisions

> [!IMPORTANT]
> The following decisions were confirmed from your design review and are locked into this plan:

- **Real Photography Across All Content Cards**: Replace all illustrated SVG card graphics on stores, promotions, and past events with 12 distinct photorealistic photographs (combining our 6 existing real photographs with 6 newly generated Chiang Mai retail, culinary, lifestyle, concert, and Doi Suthep scenes), keeping clean vector SVG emblems strictly for the dual-brand logos and map graphic.
- **Homepage Mockup Alignment + Complete Flow**: Restructure the top of the Homepage to match the mockup (hero with overlapping dual-brand switcher, 4-pillar highlight bar, Discover Our Destinations, and side-by-side Upcoming Events + Stay Updated newsletter card) while keeping Explore Our Stores, Current Promotions, and Leasing Opportunities cleanly below.
- **Contact Page Mockup Alignment**: Match the two-column Contact layout from the mockup (scenic Chiang Mai temple hero, left-side map card + location/social block with clearly marked demo placeholders and Mall/Market hours, right-side contact form).

---

## 1. Overview & Core Concept

- **What It Delivers**: A cohesive dual-brand digital destination uniting **Ruamchok Mall** and **Ruamchok Market** in Chiang Mai, where every visual card is grounded in real editorial photography and every route maintains seamless English/Thai switching and live CMS demo editing.
- **Target Audience**: Local Chiang Mai shoppers and families, tourists exploring Northern Thai culture and dining, prospective retail/food tenants evaluating commercial spaces, and management stakeholders reviewing the CMS-ready prototype.
- **Key Value**: Elevates the visual credibility from illustrated prototype cards to presentation-grade destination photography while matching the exact visual hierarchy of the approved mockup.

---

## 2. User Experience & Visual Design

### Visual Identity & Theme

- **Aesthetic Direction**: Warm Chiang Mai editorial hospitality paired with contemporary architectural retail polish.
- **Color Palette & Tokens**:
  - `--canvas`: `#FAF9F6` warm alabaster canvas (60% neutral space)
  - `--surface`: `#FFFFFF` crisp card surfaces with hairline `#E7E5E4` borders
  - `--primary`: `#0F213E` deep midnight navy (hero backdrop, Mall identity, newsletter card)
  - `--accent`: `#D4A037` burnished champagne gold (primary CTAs, active underlines, checkmarks)
  - `--market-accent`: `#B45309` warm terracotta & `#0F766E` heritage teal (Market identity)
- **Typography & Hierarchy**:
  - *Display*: `Playfair Display` + `Noto Sans Thai` for editorial hero headlines (`Ruamchok Mall & Market`, `Discover Our Destinations`)
  - *Body & Controls*: `Plus Jakarta Sans` + `Noto Sans Thai` with `leading-[1.65]` optical spacing for Thai prose
  - *Tabular Metrics*: `JetBrains Mono` (`tabular-nums`) for unit numbers, dates, and CMS tables
- **Component Styling & Layout**:
  - Top bar: Dual brand emblems on the left, clean single-line navigation links in the center, and `TH | EN`, global search button, and golden `Contact Us` CTA on the right.
  - Overlapping Hero Brand Switcher: Centered floating two-option bar (`Ruamchok Mall | Ruamchok Market`) straddling the hero seam, linking directly into each destination or highlighting active context.
  - Zero-pill metadata restraint: Card metadata (`Mall · Fashion · Level 1`) renders as crisp unboxed text with `·` separators; interactive filters use clean segmented controls or underline tabs.

### Key Page Flows (Aligned to Mockup)

1. **Homepage Flow**:
   - **Hero & Brand Toggle**: Navy-to-twilight-mall hero (`Explore Our Brands ->`, `View Events`) -> overlapping `[Ruamchok Mall | Ruamchok Market]` switcher -> 4-column icon highlight strip (`100+ Stores & Boutiques`, `Dining Options`, `Exciting Events`, `Convenient Parking`).
   - **Discover Our Destinations**: Flanking subtle golden botanical accents -> 2 large rounded photo cards (`Ruamchok Mall` / `Ruamchok Market`).
   - **Upcoming Events & Stay Updated**: 2-column split pairing 3 horizontal/vertical Upcoming Event photo cards on the left with the dark navy `Stay Updated` newsletter subscription card (Chiang Mai temple backdrop + validated email subscribe handler) on the right.
   - **Store Showcase, Promotions & Leasing**: Interactive store search & category preview, featured promotions modal previews, and the B2B leasing showcase below.
2. **Store Directory Flow**:
   - Full-bleed shopping hero banner -> centered search bar -> `All / Mall / Market` switcher -> category icon filter bar (`Fashion`, `Food & Beverage`, `Beauty & Wellness`, `Lifestyle`, `Electronics`, `More`) -> 3-column real-photo store cards with `View Details ->`.
3. **Events Hub Flow**:
   - Live concert twilight hero -> 4 underline tabs (`Upcoming`, `Past Events`, `Gallery`, `Videos`) -> horizontal event cards with photo thumbnail, date, category, and `Learn More ->`, plus inline filterable Gallery lightbox and Video Recap modal previews.
4. **Leasing Opportunities Flow**:
   - Retail lifestyle hero -> split `Grow Your Business in Chiang Mai` overview with checklist + `Enquire Now ->` beside a tall modern retail interior photograph -> filterable commercial spaces -> validated B2B enquiry form.
5. **Contact Us Flow**:
   - Golden hour Chiang Mai temple hero -> 2-column layout with stylized Chiang Mai map + `Our Location` placeholder details (address, phone, email, Mall/Market hours, social icons) on the left and a validated `Your Name * / Email Address * / Your Message *` form on the right.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Real Photography Coverage Strategy**
  - *Chosen Approach*: Generate 6 new photorealistic images in a single batch (shoppers in mall, artisan café, Thai/Japanese culinary spread, minimalist tech & lifestyle boutique, live concert stage, golden-hour Chiang Mai temple) and pair them with our 6 existing real photographs to give 12 distinct real `.jpg` photographs across all banners and cards.
  - *Why*: Eliminates all illustrated SVG card art as requested while respecting the platform's 6-image-per-turn generation limit and keeping every asset local under `/public/img/` for zero broken links on Vercel.
  - *Alternatives Considered*: Keeping SVGs for secondary cards (rejected per user feedback `"only give the real image"`) or using external stock URLs (prohibited for reliability).
- **Decision 2: Stay Updated Newsletter Persistence**
  - *Chosen Approach*: Wire the Homepage `Stay Updated` email input into the local CMS state (`enquiries` / subscriber record) with instant email validation and bilingual confirmation feedback.
  - *Why*: Ensures every visible control on the Homepage has a genuine, stateful handler visible in the `/admin` demo console.

---

## 4. Technical Architecture & Data Strategy

```text
┌──────────────────────────────────────────────────────────────────────┐
│                   Global AppProvider (EN / TH + CMS)                 │
│     • Persisted Language State & Live Translation Lookup             │
│     • 12 Real .jpg Photographs + Dual SVG Logos in /public/img/      │
│     • CRUD State: Stores, Promotions, Events, Spaces, Subscribers    │
└───────────────────────────────┬──────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
┌───────────────┐       ┌───────────────┐       ┌───────────────┐
│ Persistent    │       │ Public Pages  │       │ Demo CMS      │
│ Shell         │       │ (12 Routes)   │       │ (/admin)      │
│ • Dual Logos  │       │ • Home Mockup │       │ • Overview    │
│ • TH/EN Bar   │       │ • Mall/Market │       │ • Stores/Promo│
│ • Global      │       │ • Directory   │       │ • Events/Media│
│   Search Modal│       │ • Events Tabs │       │ • Enquiries & │
│ • Contact CTA │       │ • Leasing/B2B │       │   Newsletter  │
└───────────────┘       │ • Contact Map │       └───────────────┘
                        └───────────────┘
```

- **Media & Data Synchronization**: All store, promotion, event, and media library catalog entries in the data modules and default media registry will be updated to point exclusively to the 12 real `.jpg` files in `/public/img/`, and obsolete SVG card illustrations will be cleaned up so the production bundle stays lean and consistent.
- **Interactive State Mapping**:
  - Homepage Brand Toggle switches active brand context and navigates to `/mall` or `/market`.
  - Directory Category Icon Bar filters the 16 sample stores live alongside search text and destination tabs.
  - Events 4-Tab Bar (`Upcoming`, `Past Events`, `Gallery`, `Videos`) switches views inline while keeping deep links to `/events/:slug` and `/events/archive` working.
  - Contact and Newsletter forms validate inputs, record demo submissions into CMS state, and surface clear confirmation messages in both English and Thai.
