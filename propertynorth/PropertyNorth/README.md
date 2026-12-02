# PropertyNorth — Canadian Real Estate Search Platform

**Tagline:** Find the right property. Make your next move.

PropertyNorth is a portable, frontend Vite + React + TypeScript prototype demonstrating how three distinct Canadian real estate portals—**Residential Rentals**, **Residential Properties for Sale**, and **Commercial Real Estate**—can share a unified data-driven architecture and Canadian address-based property lookup experience.

> **Prototype Data Notice:** All listings, address records, zoning fields, and city charts use local sample demonstration data. No live CREA, MLS®, REALTOR.ca, tax, or ownership feeds are connected.

## Prerequisites

- **Node.js 18+** (LTS recommended)
- **npm 9+**

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start development server on http://localhost:3000
npm run dev

# Alternative start command
npm start

# 3. Typecheck only
npm run lint

# 4. Build for production (outputs to /dist)
npm run build

# 5. Preview the production build locally
npm run preview
```

## Project Structure

```text
public/
  favicon.svg
  img/                  # Local static photography & SVG logo served at /img/*
src/
  components/           # Reusable UI components (one component per file)
  config.ts             # Brand settings, portal definitions, and Canadian cities
  context/              # React Context for saved properties & recent searches (localStorage)
  data/                 # Sample Canadian property dataset (isolated from UI)
  pages/                # Route screens for Rentals, For Sale, Commercial, Lookup, Details, Saved
  services/             # Data service layer (future MLS / CREA / address API integration point)
  types/                # Shared TypeScript interfaces
  utils/                # CAD currency, square footage, date, and address formatters
  App.tsx               # React Router routes and application shell
  index.css             # Tailwind CSS v4 imports and design tokens
  main.tsx              # Application entry point
vercel.json             # SPA rewrite rule so direct React Router refreshes work on Vercel
```

## Routes

- `/rentals` and `/rentals/search` — Residential Rentals portal
- `/homes-for-sale` and `/homes-for-sale/search` — Residential Properties for Sale portal
- `/commercial` and `/commercial/search` — Commercial Real Estate portal (For Sale & For Lease)
- `/address-lookup` — Canadian address lookup directory (listed, unlisted, and unavailable records)
- `/property/:id` — Unified property detail page
- `/saved` — Saved properties & recent searches

## Adding a Page or Component

1. **Add a component:** Create a new file in `src/components/YourComponent.tsx` and import it via `@/components/YourComponent`.
2. **Add a page:** Create `src/pages/YourPage.tsx` and register its `<Route path="..." element={<YourPage />} />` in `src/App.tsx`.
3. **Update brand or city configuration:** Edit `src/config.ts`.

## Managing Dependencies

```bash
# Add a runtime package
npm install <package-name>

# Add a dev dependency
npm install -D <package-name>

# Update or remove a package
npm update <package-name>
npm uninstall <package-name>
```

## Adding Local Images

1. Place new image files inside `public/img/` using lowercase hyphenated filenames (for example `public/img/ottawa-condo.jpg`).
2. Reference them with root-relative paths such as `/img/ottawa-condo.jpg`.
3. Never use `./public/...` or relative filesystem paths—Vite copies everything in `public/` directly into `dist/` for Vercel deployment.

## Connecting Real Canadian Property Data Later

Replace the mock lookups inside `src/services/propertyService.ts` with calls to your backend API or approved Canadian real estate feeds (e.g., CREA DDF®, regional boards, licensed Canadian address lookup APIs, and commercial brokerage feeds). Configure endpoint URLs using `VITE_*` variables documented in `.env.example`.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (or import the folder via Vercel CLI).
2. In Vercel, keep the default **Vite** preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already included so client-side React Router routes (such as `/homes-for-sale`, `/commercial`, or `/property/pn-rec-tor-301`) resolve cleanly on browser refresh.
