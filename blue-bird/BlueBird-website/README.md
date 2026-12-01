# Bluebird Windows & Maintenance — Perth Website

A portable Vite + React + TypeScript + Tailwind CSS web application for **Bluebird Windows & Maintenance** (Perth, Western Australia), featuring dedicated service pages, a 6-step quotation request builder with photo previews, and an owner-controlled booking approval workflow.

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm** (bundled with Node.js)

## Quick Start

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite development server on port `3000` |
| `npm start` | Alias for starting the Vite dev server on port `3000` |
| `npm run build` | Run TypeScript typechecking (`tsc`) and build production bundle into `/dist` |
| `npm run preview` | Preview the production `/dist` build locally on port `3000` |
| `npm run lint` | Type-check all TypeScript files without emitting output |

## Folder Structure

```text
public/
  favicon.svg                 # Site favicon
  robots.txt                  # Search engine crawler instructions
  sitemap.xml                 # XML sitemap of all pages and service routes
  images/                     # Static photography & bespoke SVG visuals
src/
  config.ts                   # Brand name, verified phone/email, colors & copy
  index.css                   # Tailwind CSS theme tokens & typography rules
  main.tsx                    # React entry point
  App.tsx                     # React Router route configuration
  components/                 # Reusable UI building blocks (Header, Footer, ServiceCard, etc.)
  pages/                      # One file per screen (Home, About, Services, ServiceDetail, Quote, Contact, OwnerPortal, Legal)
  data/                       # Editable catalog & reference data (services, Perth suburbs, before/after demos, sample enquiries)
  hooks/                      # Reusable React hooks (e.g. useDocumentTitle)
  utils/                      # Storage persistence, reference generator & validation helpers
  types/                      # Shared TypeScript interfaces
```

## Customising Content & Design

- **Business details & copy**: Edit `src/config.ts`.
- **Services, FAQs & imagery**: Edit `src/data/services.ts`.
- **Perth suburbs & postcodes**: Edit `src/data/serviceAreas.ts`.
- **Brand palette & fonts**: Edit `tailwind.config.js` and `src/index.css`.

## Adding a Page or Component

1. Create a new component in `src/components/MyComponent.tsx` or a new page in `src/pages/MyPage.tsx`.
2. Register the page route inside `src/App.tsx` using `<Route path="/my-page" element={<MyPage />} />`.
3. Add the route URL to `public/sitemap.xml` and navigation links in `src/components/Header.tsx` or `src/components/Footer.tsx`.

## Managing Dependencies

```bash
# Add a dependency
npm install <package-name>

# Update dependencies
npm update

# Remove a dependency
npm uninstall <package-name>
```

## Adding or Replacing Images

Place all local images inside `public/images/` using lowercase hyphenated filenames (for example `public/images/hero-perth-residence.png`) and reference them with root-relative paths (`/images/hero-perth-residence.png`). Files inside `public/` are copied directly into `dist/` during `npm run build` and served cleanly by Vercel.

## Prototype vs. Production Integrations

This standalone frontend prototype persists submitted quote enquiries in browser `localStorage` and displays simulated email and Google Calendar previews after quote submission and owner approval. Before going live with automated emails, cloud file storage, or calendar syncing, connect your preferred backend or Wix Automations / Google Calendar credentials via environment variables documented in `.env.example`.

## Deploying to Vercel

1. Push this project to a Git repository (GitHub, GitLab, or Bitbucket), or import it directly in Vercel.
2. Keep the default **Vite** framework preset:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. `vercel.json` is already included so direct refreshes on React Router routes (such as `/services/window-cleaning` or `/quote`) resolve cleanly to `index.html`.
