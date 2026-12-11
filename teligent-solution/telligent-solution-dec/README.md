# Telligent Solutions — Corporate Website

Multi-page corporate consultancy website for **Telligent Solutions** (Workforce Transformation & Business Consultancy, Ireland), built as a portable Vite + React + TypeScript + Tailwind CSS application.

## Prerequisites

- **Node.js** 18+ (recommended 20 LTS or 22 LTS)
- **npm** 9+

## Getting Started Locally

```bash
npm install
npm run dev
```

The development server starts on **port 3000** (`http://localhost:3000`) with `--host=0.0.0.0` enabled.

### Available npm Scripts

- `npm run dev` — Start the Vite development server on port 3000
- `npm start` — Alias for starting the development server on port 3000
- `npm run build` — Run TypeScript type-checking (`tsc --noEmit`) and build production assets to `dist/`
- `npm run preview` — Preview the production build locally on port 3000
- `npm run lint` — Run TypeScript compiler checks (`tsc --noEmit`)

## Folder Structure

```text
public/
  favicon.svg                  # Browser tab icon
  images/                      # All local static images and brand SVGs (referenced as /images/...)
src/
  config.ts                    # Brand constants, theme hex tokens, and VITE_* env references
  index.css                    # Tailwind CSS v4 theme variables and base typography
  main.tsx                     # React entry point
  App.tsx                      # React Router configuration for all 16 pages + article detail
  components/
    Footer.tsx                 # Navy corporate footer
    ImageWithFallback.tsx      # Resilient image wrapper with fallback container
    Navbar.tsx                 # White header with desktop dropdowns & mobile expandable menu
    PillarOverviewTemplate.tsx # Reusable template for People, Process & Technology overviews
    SearchModal.tsx            # Global search across services, pillars & insights
    ServicePageTemplate.tsx    # Reusable template for all 9 individual service pages
  data/
    company.ts                 # About page working approach, sample leadership & partner profiles
    insights.ts                # CMS-ready articles & sample case study data
    navigation.ts              # Primary header dropdowns & footer links
    services.ts                # Data for all 3 pillar overviews and 9 individual service pages
  pages/
    HomePage.tsx               # Homepage
    PeopleOverviewPage.tsx     # People Overview
    ProcessOverviewPage.tsx    # Process Overview
    TechnologyOverviewPage.tsx # Technology Overview
    ServiceDetailPage.tsx      # Dynamic wrapper rendering any of the 9 service pages
    AboutPage.tsx              # About, leadership & partners
    InsightsPage.tsx           # Insights hub with search & category filters
    InsightDetailPage.tsx      # Reusable article detail page
    ContactPage.tsx            # Validated enquiry form with service carry-over
    NotFoundPage.tsx           # 404 fallback
  types/
    index.ts                   # Shared TypeScript interfaces
  utils/
    seo.ts                     # Document <title> and <meta> description updater
```

## How to Add a Page or Component

1. **Add a reusable component**: Create a `.tsx` file under `src/components/` and export it as a React functional component.
2. **Add a new service page**: Add a new `ServiceDetail` entry in `src/data/services.ts`, add its route in `src/App.tsx`, and add its link in `src/data/navigation.ts`.
3. **Add a standalone page**: Create `src/pages/YourPage.tsx` (call `useDocumentTitle()` for SEO) and register a `<Route path="/your-route" element={<YourPage />} />` in `src/App.tsx`.

## How to Add, Update or Remove Dependencies

- **Add a runtime package**: `npm install <package-name>`
- **Add a dev dependency**: `npm install -D <package-name>`
- **Update a package**: `npm update <package-name>`
- **Remove a package**: `npm uninstall <package-name>`

*(Note: `esbuild` is pinned at `^0.28.0` in `devDependencies`.)*

## How to Add Images

1. Save image files directly into `public/images/` using lowercase filenames with hyphens (for example, `public/images/office-team.jpg`).
2. Reference them in code using root-relative URLs: `<img src="/images/office-team.jpg" alt="..." />`.
3. Verify exact filename casing, as Vercel deployments are case-sensitive.

## Connecting to WordPress or a Headless CMS Later

Insights (`src/data/insights.ts`) and Services (`src/data/services.ts`) are separated from UI components with explicit TypeScript schemas (`InsightArticle`, `ArticleContentBlock`, `ServiceDetail`). To connect a live CMS later:

1. Set `VITE_CMS_API_URL` in `.env` (documented in `.env.example`).
2. Replace or hydrate the static arrays in `src/data/insights.ts` and `src/data/services.ts` using `fetch(\`\${SITE_CONFIG.cmsEndpoint}/...\`)`.

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket (or run `npx vercel` from the project root).
2. Vercel auto-detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. `vercel.json` is already included with SPA rewrites (`"source": "/(.*)" -> "/index.html"`) so all React Router URLs work on direct load and browser refresh.
