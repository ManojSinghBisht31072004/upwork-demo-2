# SOLEN — Southern California Lifestyle & Apparel Brand Prototype

A complete, portable Vite + React + TypeScript storefront prototype for **SOLEN**, a Southern California contemporary fashion and mental wellness apparel brand.

> **Prototype Disclaimer:** Product data, waitlist signups, and cart state are powered by local demo data and browser `localStorage` (`solen_cart_v1`). No live Shopify payments, customer accounts, or email marketing webhooks are connected. Data types and models are structured cleanly to connect to the Shopify Storefront API later.

---

## Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** 9+

---

## Quick Start

```bash
npm install
npm run dev
```

The development server starts on **`http://localhost:3000`** with network host binding enabled (`0.0.0.0`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server on port `3000` (`--host=0.0.0.0`) |
| `npm start` | Alias for `npm run dev` |
| `npm run build` | Type-checks with `tsc` and outputs production bundle to `dist/` |
| `npm run preview` | Serves the production `dist/` build locally on port `3000` |
| `npm run lint` | Runs `tsc --noEmit` to validate TypeScript types and imports |

---

## Project Structure

```text
public/
  favicon.svg                     # Brand monogram favicon
  images/                         # Static product & editorial imagery (served at /images/*)
src/
  config/
    brand.ts                      # Central provisional brand name, tagline, palette & contact tokens
  context/
    CartContext.tsx               # Shopping bag state + localStorage persistence
  data/
    products.ts                   # Sample apparel catalog & variant swatches
    editorial.ts                  # Testimonials, 3x3 Instagram grid & brand voice guide
  types/
    store.ts                      # Storefront TypeScript interfaces
  components/
    BrandMark.tsx                 # Wordmark & architectural monogram SVG components
    CartDrawer.tsx                # Slide-out shopping bag & simulated demo checkout
    Footer.tsx                    # Editorial footer, newsletter & policy dialogs
    Navbar.tsx                    # Responsive 3-zone header, announcement bar & mobile drawer
    ProductCard.tsx               # Catalog card with colorway swatches & quick view
    QuickViewModal.tsx            # Fast size/color selection modal
    SafeImage.tsx                 # Image wrapper with graceful fallback frame
    SizeGuideModal.tsx            # Tabular unisex fit chart modal
  pages/
    HomePage.tsx                  # Editorial hero, capsules, bestsellers, mission & gallery
    ShopPage.tsx                  # Filterable & sortable product catalog
    ProductDetailPage.tsx         # Gallery, variant selectors, accordions & sticky mobile buy bar
    StoryPage.tsx                 # Brand story, empowerment mission & craftsmanship
    LaunchPage.tsx                # Mobile-first pre-launch countdown & early access waitlist
    BrandStudioPage.tsx           # Brand Guidelines & Interactive Instagram/Canva Studio
    ContactPage.tsx               # Studio address, prototype FAQ & inquiry form
  App.tsx                         # React Router configuration & layout shell
  index.css                       # Tailwind CSS v4 theme configuration
  main.tsx                        # React mount entry point
vercel.json                       # SPA fallback rewrite for React Router routes
.env.example                      # Optional Vite environment variables for future Shopify wiring
```

---

## Customizing the Brand

1. **Rename the Brand or Update Taglines:** Edit `src/config/brand.ts` (`BRAND_CONFIG`). All pages, headers, footers, and social templates read directly from this file.
2. **Add a Page:** Create a new component in `src/pages/`, add its `<Route>` in `src/App.tsx`, and link to it from `src/components/Navbar.tsx` or `src/components/Footer.tsx`.
3. **Add a Product:** Append a new `Product` object to `PRODUCTS` in `src/data/products.ts` and place its image inside `public/images/` using lowercase hyphenated filenames.
4. **Add or Update Images:** Place static images in `public/images/` (e.g., `public/images/new-hoodie.jpg`) and reference them with root-relative paths (`/images/new-hoodie.jpg`).
5. **Manage Dependencies:** Run `npm install <package>` or `npm remove <package>`, then verify with `npm run build`.

---

## Environment Variables

Copy `.env.example` to `.env` when ready to connect live services. All client-accessible variables must use the `VITE_` prefix:

- `VITE_SHOPIFY_STORE_DOMAIN` — Your `.myshopify.com` domain
- `VITE_SHOPIFY_STOREFRONT_TOKEN` — Public Storefront API access token
- `VITE_BRAND_CONTACT_EMAIL` — Studio concierge email address

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in **Vercel** using the default **Vite** preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already included so direct navigation and browser refreshes on nested routes (such as `/shop`, `/product/solace-atelier-hoodie`, or `/brand`) rewrite cleanly to `/index.html`.
