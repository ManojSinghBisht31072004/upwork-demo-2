# Ruamchok Mall & Ruamchok Market — Web Prototype

A portable Vite + React + TypeScript + Tailwind CSS multi-page prototype for **Ruamchok Mall** and **Ruamchok Market** in Chiang Mai, Thailand. Includes full English / Thai switching, dual-brand experiences, interactive store directory, promotions, upcoming & past events archive, B2B commercial leasing, and a frontend CMS demonstration dashboard (`/admin`).

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+**

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000` (with `--host=0.0.0.0` enabled).

## Available Scripts

- `npm run dev` — Start Vite dev server on port 3000
- `npm start` — Alias to start Vite dev server on port 3000
- `npm run build` — Run TypeScript check (`tsc`) and build production output into `dist/`
- `npm run preview` — Preview the production `dist/` bundle locally
- `npm run lint` — Run TypeScript typechecking (`tsc --noEmit`)

## Folder Structure

```text
public/
  favicon.svg              # Site favicon
  img/                     # All static images, brand logos, and SVG artwork plates
src/
  config.ts                # Brand colors, environment defaults, and contact placeholders
  index.css                # Tailwind CSS v4 setup & bilingual Thai/English font definitions
  main.tsx                 # React entry point
  App.tsx                  # React Router routes for all 12 public pages + /admin CMS demo
  types/cms.ts             # TypeScript interfaces for Stores, Promotions, Events, Leasing, Pages, Media
  data/                    # Structured EN/TH demo data (stores, promotions, events, leasing, translations)
  context/AppContext.tsx   # Language switcher & localStorage-persisted CMS demo CRUD state
  hooks/                   # Custom React hooks (SEO document title updater)
  utils/                   # Localization and date formatting utilities
  components/              # Reusable UI cards, Header, Footer, SearchModal, SafeImage, Forms
  pages/                   # Individual screen components
```

## How to Add a New Page or Component

1. Create a reusable UI piece inside `src/components/MyComponent.tsx` or a new route screen inside `src/pages/MyPage.tsx`.
2. Register the route in `src/App.tsx` inside `<Routes>`.
3. Add navigation labels in `src/data/translations.ts` (both `en` and `th`) and add the link in `src/components/Header.tsx`.

## How to Manage Dependencies

- **Add a package:** `npm install <package-name>`
- **Update a package:** `npm update <package-name>`
- **Remove a package:** `npm uninstall <package-name>`

> Note: `esbuild: ^0.28.0` is pinned in `devDependencies` inside `package.json`.

## How to Replace or Add Images

1. Place new image files inside `public/img/` using lowercase hyphenated filenames (for example `public/img/my-new-banner.jpg`).
2. Reference them using root-relative URLs such as `/img/my-new-banner.jpg` (never include `public/` in the URL).
3. Optionally register new image paths in `src/data/cmsDefaults.ts` (`INITIAL_MEDIA_ASSETS`) or via the `/admin` Media Library tab.

## Deploy to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project into Vercel with **Framework Preset: Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already configured with SPA fallback rewrites (`/(.*) -> /index.html`) so refreshing any React Router route works seamlessly.
