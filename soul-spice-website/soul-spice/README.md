# Soul & Spice — Southern Soul. Caribbean Flavour.

A portable, responsive Vite + React + TypeScript storefront for **Soul & Spice**, a Southern and Caribbean food pop-up brand. Built with Tailwind CSS and React Router, ready for local development and Vercel deployment.

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm** (included with Node.js)

## Quick Start

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000` with host access enabled.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite dev server on port `3000` (`--host=0.0.0.0`) |
| `npm start` | Alias to start the Vite dev server on port `3000` |
| `npm run build` | Type-checks with `tsc --noEmit` and outputs production bundle to `dist/` |
| `npm run preview` | Serves the production `dist/` build locally on port `3000` |
| `npm run lint` | Runs TypeScript type validation (`tsc --noEmit`) |

## Project Folder Structure

```text
public/
  favicon.svg              # Site favicon
  images/                  # All local food, event, and brand images
src/
  components/              # Reusable UI components (Navbar, Footer, DishCard, CartDrawer, etc.)
  context/                 # React context for cart state and session currency
  data/                    # Centralized menu items, events, currencies, and demo testimonials
  pages/                   # Screen-level route views (Home, Menu, Events, Order, About, Contact)
  types/                   # TypeScript interfaces
  utils/                   # Currency formatting & locale suggestion helpers
  config.ts                # Brand copy, demo contact info, and VITE_* env configuration
  App.tsx                  # React Router routes and layout shell
  main.tsx                 # React entry point
  index.css                # Tailwind CSS theme tokens and surface utilities
```

## Environment Variables

Copy `.env.example` to `.env` if you want to customize optional client variables:

- `VITE_APP_TITLE` — Display brand title (defaults to `Soul & Spice`)
- `VITE_DEFAULT_CURRENCY` — Fallback currency (`USD`, `GBP`, `EUR`, or `CAD`)
- `VITE_STRIPE_PUBLIC_KEY` — Optional publishable key placeholder for future Stripe checkout wiring

## How to Customize

- **Add a Page**: Create a component in `src/pages/`, register a `<Route>` in `src/App.tsx`, and add a link in `src/components/Navbar.tsx` and `src/components/Footer.tsx`.
- **Add a Component**: Create a focused `.tsx` file in `src/components/` and import it with `@/components/...`.
- **Update Menu or Events**: Edit `src/data/menu.ts` or `src/data/events.ts`. Note that sample exchange rates in `src/data/currencies.ts` and order confirmation flows are for demonstration only.
- **Add / Update / Remove Dependencies**:
  ```bash
  npm install <package-name>
  npm update <package-name>
  npm uninstall <package-name>
  ```
- **Add Images**: Place lowercase, hyphenated image files inside `public/images/` (e.g., `public/images/oxtail-stew.jpg`) and reference them with root-relative paths (`/images/oxtail-stew.jpg`).

## Local Image Assets Checklist

All static images live in `public/` and resolve via root-relative paths:

- `/favicon.svg`
- `/images/logo-palm.svg`
- `/images/hero-jerk-sunset.png`
- `/images/jerk-chicken-rice-peas.png`
- `/images/southern-comfort-feast.png`
- `/images/popup-airstream-night.png`
- `/images/tropical-drinks.png`
- `/images/caribbean-curry-goat.jpg`
- `/images/jamaican-patties.jpg`
- `/images/caribbean-shrimp.jpg`
- `/images/cast-iron-mac-cheese.jpg`
- `/images/chef-preparation.jpg`
- `/images/customer-sarah.jpg`

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **Vercel** using the default **Vite** framework preset:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. `vercel.json` is already included with SPA rewrites (`/(.*) -> /index.html`) so direct visits or page refreshes on routes like `/menu` or `/events` work cleanly.
