# NEXORA GROUP — Corporate B2B Website

**Tagline:** *Building Trust. Delivering Results.*

A portable, production-ready B2B corporate website built with **Vite + React + TypeScript + Tailwind CSS + React Router**. Designed for commercial credibility, tender/procurement readiness, and B2B lead generation with all sample company details clearly structured for easy editing.

---

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+**

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

The development server starts on **`http://localhost:3000`** with `host: 0.0.0.0` enabled.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server on port 3000 |
| `npm start` | Alias to start Vite development server |
| `npm run build` | Type-check with TypeScript (`tsc`) and build production bundle to `/dist` |
| `npm run preview` | Preview the production build locally on port 3000 |
| `npm run lint` | Run TypeScript compiler type check (`tsc --noEmit`) |

---

## Environment Variables

Copy `.env.example` to `.env` when connecting a live CRM webhook or updating public links:

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_WEBHOOK_URL` | Optional webhook endpoint (Formspree, HubSpot, Zapier, custom API) for live form submissions. Leave empty to run in frontend demonstration mode. |
| `VITE_WHATSAPP_NUMBER` | Public WhatsApp Business number in international format without `+` or spaces. |
| `VITE_SITE_URL` | Canonical production URL used for SEO metadata. |

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── img/                         # All static images served from /img/...
│       ├── hero-architecture.jpg
│       ├── about-engineering.jpg
│       ├── services-bridge.jpg
│       ├── project-commercial-tower.jpg
│       ├── project-industrial-facility.jpg
│       └── cta-skyline.jpg
├── src/
│   ├── config.ts                    # Central brand name, contact details, WhatsApp, nav links
│   ├── index.css                    # Tailwind theme tokens & bundled local fonts
│   ├── App.tsx                      # React Router routes
│   ├── main.tsx                     # Application entry point
│   ├── components/                  # Reusable UI components (Header, Footer, InquiryForm, etc.)
│   ├── pages/                       # Full page screens (Home, About, Services, Projects, etc.)
│   ├── data/                        # Editable sample content (company, services, projects, industries, procurement)
│   ├── hooks/                       # useSEO, useScrollTop
│   ├── utils/                       # Lead validation/webhook submission & document export
│   └── types/                       # Shared TypeScript interfaces
├── index.html                       # Root HTML with OpenGraph & Organization JSON-LD
├── vercel.json                      # SPA rewrite rule for React Router on Vercel
├── vite.config.ts                   # Vite configuration (port 3000, host enabled, @ alias)
└── package.json                     # Pinned dependencies including esbuild ^0.28.0
```

---

## Customizing Content

1. **Brand, Phone, Email & WhatsApp**: Edit `src/config.ts`.
2. **Metrics, Leadership & Testimonials**: Edit `src/data/company.ts`.
3. **Services**: Edit `src/data/services.ts` (automatically updates the dropdown menu, overview page, and detail pages).
4. **Case Studies**: Edit `src/data/projects.ts` with client-approved project records.
5. **Industries**: Edit `src/data/industries.ts`.
6. **Certifications & Compliance**: Edit `src/data/procurement.ts` — replace placeholder certification slots strictly with verified credentials.
7. **Theme Colors**: Edit `--color-navy-*` and `--color-steel-*` tokens in `src/index.css` and `tailwind.config.js`.

---

## How to Add a Page or Component

- **Add a Component**: Create `src/components/MyComponent.tsx` and import it via `@/components/MyComponent`.
- **Add a Page**:
  1. Create `src/pages/MyPage.tsx` and call `useSEO(...)` at the top of the component.
  2. Register a `<Route path="/my-page" element={<MyPage />} />` in `src/App.tsx`.
  3. Add the link to `SITE_CONFIG.navigation` in `src/config.ts` and `public/sitemap.xml`.

---

## Managing Dependencies

```bash
# Add a dependency
npm install <package-name>

# Update a dependency
npm update <package-name>

# Remove a dependency
npm uninstall <package-name>
```

---

## Adding or Replacing Images

1. Place lowercase, hyphenated image files inside `public/img/` (for example `public/img/new-project.jpg`).
2. Reference them using root-relative URLs: `/img/new-project.jpg` (never `./img/...` or `public/img/...`).
3. Update paths centrally in `src/config.ts` or the relevant `src/data/*.ts` file.

---

## Deploying to Vercel

1. Push the project to GitHub, GitLab, or Bitbucket (or import the extracted ZIP folder via Vercel CLI).
2. In Vercel, keep the default **Vite** preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add optional `VITE_*` environment variables in **Project Settings → Environment Variables**.
4. `vercel.json` is preconfigured with SPA rewrites so direct URL visits and page refreshes on routes like `/tender-procurement` or `/services/project-management` resolve cleanly.
