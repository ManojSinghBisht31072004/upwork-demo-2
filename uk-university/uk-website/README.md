# Meridian Education — International Education Consultancy Website

A portable Vite + React 18 + TypeScript + Tailwind CSS web application for an international education consultancy guiding students from India and China toward university admissions in the United Kingdom, United States, and Canada.

## Prerequisites

- **Node.js 18+** (LTS recommended)
- **npm** (included with Node.js)

## Quick Start

Install dependencies and launch the local development server on `http://localhost:3000`:

```bash
npm install
npm run dev
```

## Available Scripts

- `npm run dev` — Start Vite development server (`0.0.0.0:3000`)
- `npm start` — Alias for `vite` (`0.0.0.0:3000`)
- `npm run build` — Run TypeScript type-checking (`tsc`) and build production assets into `dist/`
- `npm run preview` — Serve the production `dist/` build locally on port `3000`
- `npm run lint` — Run TypeScript verification (`tsc --noEmit`)

## Environment Variables

Copy `.env.example` to `.env` if you wish to customize public client variables:

```bash
cp .env.example .env
```

All client-side variables must be prefixed with `VITE_`:
- `VITE_APP_NAME`
- `VITE_CONTACT_EMAIL`
- `VITE_CONTACT_PHONE_IN`
- `VITE_CONTACT_PHONE_CN`

## Folder Structure

```text
public/
  favicon.svg                 # Site favicon
  images/                     # Local static images served from /images/*
src/
  config.ts                   # Brand copy, navigation links, and VITE_* env config
  index.css                   # Tailwind CSS directives and local Fontsource fonts
  main.tsx                    # React 18 entry point
  App.tsx                     # React Router route definitions
  components/                 # Reusable UI components (one component per file)
  pages/                      # Five screen views (Home, Destinations, Services, About, Contact)
  data/                       # Content modules (destinations, services, about, testimonials)
  hooks/                      # Custom hooks (SEO page titles, scroll-to-top)
  types/                      # Shared TypeScript interfaces
  utils/                      # Form validation utilities
```

## How to Customize Content

- **Navigation, Brand Name, and Contact Details:** Edit `src/config.ts`.
- **Theme Colors & Font Families:** Edit `tailwind.config.js`.
- **Destinations, Services, Team & Sample Testimonials:** Edit the typed data files inside `src/data/`.
- **Adding a Page:** Create a new component inside `src/pages/`, register a `<Route>` in `src/App.tsx`, and add a link in `src/config.ts`.
- **Adding a Component:** Create a new `.tsx` file inside `src/components/` and import it using `@/components/<ComponentName>`.

## Managing Dependencies

- Add a package: `npm install <package-name>`
- Update packages: `npm update`
- Remove a package: `npm uninstall <package-name>`

## Adding Images

Place static image files inside `public/images/` using lowercase hyphenated filenames (for example, `public/images/campus-tour.jpg`). Reference them in JSX using root-relative paths:

```tsx
<img src="/images/campus-tour.jpg" alt="Campus tour" />
```

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel using the default **Vite** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already included so React Router routes resolve cleanly on page refresh.
