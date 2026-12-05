# AURELIA SURFACES — Surfaces That Define Spaces

A luxury international porcelain, ceramic, vitrified tile, and large-format architectural surfaces web application built with Vite, React, TypeScript, Tailwind CSS, and React Router.

## Prerequisites

- Node.js 18+
- npm 9+

## Quick Start

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000` (with `--host=0.0.0.0`).

## Available Scripts

- `npm run dev` — Start Vite development server on port 3000
- `npm start` — Alias for `npm run dev`
- `npm run build` — Run TypeScript type check (`tsc --noEmit`) and build production bundle to `dist/`
- `npm run preview` — Preview the production build locally on port 3000
- `npm run lint` — Run TypeScript compiler checks (`tsc --noEmit`)

## Folder Structure

```text
public/
  assets/aistudio/     # Architectural interior photography
  img/                 # Brand favicon, logos, and bespoke SVG surface material plates
  robots.txt           # Search crawler directives
  sitemap.xml          # Route sitemap for technical SEO
src/
  components/          # Reusable UI, navigation, modal, SEO, and architectural cards
  context/             # Locale, modal, and site-wide interaction state
  data/                # CMS-ready typed data (brand, collections, products, articles, projects, faqs, geoDemo)
  pages/               # Route screens (Home, Collections, Products, Knowledge Centre, Projects, Trade, Contact, GEO Demo)
  types/               # Shared TypeScript interfaces
  utils/               # PDF datasheet/catalogue generator, SEO helpers, analytics hooks
  App.tsx              # Router and layout wrapper
  main.tsx             # Application entry point
  index.css            # Tailwind CSS v4 tokens and editorial typography rules
```

## Adding Content or Pages

- **Add Products / Collections / Articles / Projects**: Edit the corresponding TypeScript array in `src/data/` (`products.ts`, `collections.ts`, `articles.ts`, `projects.ts`). All UI routes dynamically reflect updates.
- **Add a Page**: Create a file in `src/pages/` and register its route in `src/App.tsx` and `public/sitemap.xml`.
- **Add a Component**: Create a modular `.tsx` file in `src/components/`.
- **Manage Dependencies**: Run `npm install <package>` or `npm uninstall <package>`. Always keep `esbuild: "^0.28.0"` in `devDependencies`.
- **Add Images**: Place new assets in `public/img/` using lowercase hyphenated filenames and reference them with root-relative paths (`/img/filename.jpg`).

## Environment Variables

Copy `.env.example` to `.env` if configuring optional analytics or demo contact endpoints:

- `VITE_GA_MEASUREMENT_ID` — Optional Google Analytics 4 measurement ID
- `VITE_GSC_VERIFICATION` — Optional Google Search Console verification code
- `VITE_DEMO_WHATSAPP_NUMBER` — Configurable demo WhatsApp number
- `VITE_SITE_URL` — Canonical site URL for production metadata

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel using the **Vite** framework preset (`Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is included so all React Router routes resolve cleanly on page refresh.
