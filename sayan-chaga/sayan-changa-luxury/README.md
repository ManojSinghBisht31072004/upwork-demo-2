# Sayan Chaga — Luxury Siberian Botanical Wellness Redesign

Editorial e-commerce redesign concept for **Sayan Chaga** (`sayanchaga.com`), pairing deep forest pine, warm birch ivory, antique gold, and original Siberian photography with custom botanical diagrams.

## Local Development

```bash
npm install
npm run dev
```

Available scripts:
- `npm run dev` — Run Vite dev server on `0.0.0.0:3000`
- `npm run build` — Type-check (`tsc --noEmit`) and build production bundle (`vite build`)
- `npm run preview` / `npm run start` — Serve production build on port `3000`
- `npm run lint` — Run TypeScript validation

## Architecture Notes

- **Multi-page Routing (`react-router-dom`)**: `/`, `/shop`, `/product/:slug`, `/origin`, `/about-chaga`, `/journal`, `/journal/:slug`, `/faq`, `/about`, and `/cart`.
- **SEO & Structured Data (`src/components/SeoHead.tsx`)**: Dynamic page titles, meta descriptions, Open Graph tags, canonical links, and JSON-LD blocks (`Organization`, `Product`, `Article`, `BreadcrumbList`, `FAQPage`).
- **WooCommerce Integration Readiness**: Product SKUs, variants, optional subscription previews, and cart state (`src/context/CartContext.tsx`) use local prototype state and placeholder pricing clearly marked for connection to a headless WooCommerce Storefront API (`wc/store/v1/cart`).
