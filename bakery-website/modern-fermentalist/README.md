# The Modern Fermentalist — Website & Bread Drop Preorder Platform

An artisan sourdough microbakery website, online Bread Drop preorder experience, and Baker Admin Dashboard built for **The Modern Fermentalist** in Staten Island, New York.

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+**

## Getting Started Locally

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000` with network host access enabled.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm start` | Alias to start Vite dev server on port 3000 |
| `npm run build` | Type-check with TypeScript and build production bundle into `/dist` |
| `npm run preview` | Preview the production `/dist` bundle locally on port 3000 |
| `npm run lint` | Run TypeScript static type checks (`tsc --noEmit`) |

## Project Structure

```text
public/
  favicon.svg                 # Browser tab icon
  images/                     # All static photography & SVG assets served at /images/*
src/
  config.ts                   # Brand constants, pickup address, API mode settings
  index.css                   # Tailwind CSS v4 tokens & locally bundled Fontsource fonts
  main.tsx                    # React entry point
  App.tsx                     # React Router route table (Public + Admin)
  types/bakery.ts             # Domain TypeScript interfaces
  utils/format.ts             # Currency, date, event status, and inventory math helpers
  data/seedData.ts            # Realistic seeded products, multi-drop events, and orders
  services/bakeryApi.ts       # Clean API abstraction (GET /api/menu, POST /api/order)
  context/BakeryContext.tsx   # Reactive state store, persistent shopping bag, toasts
  components/                 # Reusable UI components (Navbar, Footer, CartDrawer, Layouts)
  pages/                      # Public storefront & ordering screens
  pages/admin/                # Baker Admin Dashboard screens
```

## Static Images Checklist

All static assets live inside `/public` and are referenced via root-relative URLs (case-sensitive for Vercel):

- `/public/favicon.svg` -> `/favicon.svg`
- `/public/images/logo-mark.svg` -> `/images/logo-mark.svg`
- `/public/images/staten-island-map.svg` -> `/images/staten-island-map.svg`
- `/public/images/hero-bakery.jpg` -> `/images/hero-bakery.jpg`
- `/public/images/country-sourdough.jpg` -> `/images/country-sourdough.jpg`
- `/public/images/seeded-sourdough.jpg` -> `/images/seeded-sourdough.jpg`
- `/public/images/cinnamon-rolls.jpg` -> `/images/cinnamon-rolls.jpg`
- `/public/images/rosemary-focaccia.jpg` -> `/images/rosemary-focaccia.jpg`
- `/public/images/seasonal-special.jpg` -> `/images/seasonal-special.jpg`

To add new images, drop lowercase hyphenated files into `public/images/` and reference them as `/images/your-file.jpg`.

## Adding a Page or Component

1. Create a reusable component in `src/components/MyComponent.tsx` or a new page in `src/pages/MyPage.tsx`.
2. Register new routes in `src/App.tsx` inside `<Route element={<PublicLayout />}>` or `<Route path="/admin" element={<AdminLayout />}>`.
3. Add navigation links in `src/components/Navbar.tsx`, `src/components/Footer.tsx`, or `src/components/AdminLayout.tsx`.

## Managing Dependencies

- Add a package: `npm install <package-name>`
- Update a package: `npm update <package-name>`
- Remove a package: `npm uninstall <package-name>`

## Production Google Sheets Integration Architecture

This proof of concept persists demo state in `localStorage` via `src/services/bakeryApi.ts` while enforcing the production contract:

- **`GET /api/menu`**: Returns active drops, catalog products, authoritative prices, live remaining stock, and pickup slot capacities.
- **`POST /api/order`**: Validates customer inputs, event open/close schedules, pickup slot capacity, atomic inventory locking, authoritative price computation, and idempotency keys to prevent duplicate orders.

When connecting your production Cloudflare Pages Functions + Google Apps Script backend, copy `.env.example` to `.env` and configure:

```bash
VITE_API_MODE="live"
VITE_API_BASE_URL="https://your-bakery-domain.com"
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com) with the default **Vite** framework preset:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. `vercel.json` is included so React Router client-side URLs (e.g. `/bread-drops`, `/order`, `/admin/orders`) resolve cleanly on refresh.
