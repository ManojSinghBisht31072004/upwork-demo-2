# Sylva Arc — Traditional Woodland Archery Club

A portable, bilingual (Ukrainian default / English) landing website for a traditional woodland archery club inspired by Celtic heritage, ancient forests, and instinctive archery.

## Prerequisites

- **Node.js 18+** (or 20+ LTS)
- **npm 9+**

## Quick Start

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000` (with host `0.0.0.0` enabled).

## Available Scripts

- `npm run dev` — Start the Vite development server on port 3000
- `npm start` — Alias to start the Vite development server
- `npm run build` — Run TypeScript type-checking (`tsc`) and build production assets to `dist/`
- `npm run preview` — Preview the production build locally on port 3000
- `npm run lint` — Run strict TypeScript validation (`tsc --noEmit`)

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Club bow-and-arrow emblem favicon
│   └── images/                  # Local photography assets served from /images/*
├── src/
│   ├── components/              # Modular, reusable UI sections and modals
│   ├── data/                    # Bilingual copy, training cards, and gallery data
│   ├── hooks/                   # Language context & scroll-reveal observer
│   ├── pages/                   # Routed page views
│   ├── types/                   # TypeScript interfaces for bilingual content
│   ├── utils/                   # Client-side form validation helpers
│   ├── config.ts                # Central club configuration & placeholder info
│   ├── App.tsx                  # Router and layout composition
│   ├── main.tsx                 # React entry point
│   └── index.css                # Tailwind CSS v4 theme & typography rules
├── .env.example                 # Optional VITE_* environment variables
├── vercel.json                  # SPA rewrite rules for React Router on Vercel
└── vite.config.ts               # Vite configuration (port 3000, @ alias)
```

## Customization

1. **Club Details & Placeholders**: Edit `src/config.ts` and `src/data/translations.ts` to replace placeholder phone numbers, Telegram handle, woodland address, schedules, and pricing with your club's real details.
2. **Google Maps Embed**: Set `VITE_GOOGLE_MAPS_EMBED_URL` in `.env` (see `.env.example`) to activate the live Google Maps iframe in the Contact section.
3. **Adding Images**: Place new images in `public/images/` using lowercase hyphenated filenames (e.g., `forest-camp.jpg`) and reference them as `/images/forest-camp.jpg`.
4. **Adding a Component or Page**: Create a new `.tsx` file under `src/components/` or `src/pages/` and register routes in `src/App.tsx`.
5. **Managing Dependencies**: Run `npm install <package>` or `npm uninstall <package>` as needed (`esbuild` is pinned to `^0.28.0` in `devDependencies`).

## Deploying to Vercel

This project is pre-configured for zero-config Vercel deployment:

1. Push the repository to GitHub, GitLab, or Bitbucket (or import the extracted folder via Vercel CLI).
2. Vercel detects **Vite** automatically (`npm run build`, output directory `dist`).
3. `vercel.json` handles SPA rewrites so React Router paths resolve cleanly on page refresh.
4. Optionally configure `VITE_GOOGLE_MAPS_EMBED_URL`, `VITE_CLUB_PHONE`, and `VITE_CLUB_TELEGRAM` in Vercel Project Settings -> Environment Variables.
