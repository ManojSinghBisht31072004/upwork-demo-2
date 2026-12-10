# Popli Management Group

Corporate web application for **Popli Management Group** — full-service hotel, commercial real estate, multifamily, and student housing management across Western Canada.

Built with **Vite + React + TypeScript + Tailwind CSS + React Router** and configured for zero-config deployment to Vercel.

---

## Tech Stack

- **Framework**: React + TypeScript + Vite
- **Routing**: React Router (`react-router-dom`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: Lucide React (`lucide-react`)
- **Build & Tooling**: TypeScript (`tsc`), Vite, `esbuild`

---

## Project Structure

```text
├── public/
│   └── images/               # Local images & SVG assets (root-relative /images/...)
├── src/
│   ├── components/           # Reusable UI, navigation, footer, modals, and SVG art
│   ├── data/                 # Centralized site copy, services, fees, bios, and articles
│   ├── hooks/                # Custom React hooks (document title, scroll-to-top)
│   ├── pages/                # Route-level pages matching the full site map
│   ├── types/                # Shared TypeScript interfaces
│   ├── utils/                # Environment config and Owner Packet download helper
│   ├── App.tsx               # React Router route definitions
│   ├── index.css             # Tailwind CSS import and brand design tokens
│   └── main.tsx              # Application entry point
├── index.html                # Root HTML template and Google Fonts
├── package.json              # Scripts and dependencies
├── tsconfig.json             # TypeScript compiler configuration
├── vercel.json               # SPA rewrite rules for React Router on Vercel
├── vite.config.ts            # Vite server/preview config (0.0.0.0:3000)
└── .env.example              # Public VITE_* environment variables template
```

---

## Pages & Routes

- `/` — Home
- `/owner-services/hotels` — Hotel Management (interactive 6-service showcase, owner pressures, revenue leakage controls, family-run transitions)
- `/owner-services/commercial` — Commercial Real Estate & Multifamily
- `/owner-services/student-housing` — Student Housing
- `/owner-services/people-benefits-risk` — People, Benefits & Risk (with complimentary assessment form)
- `/owner-services/transition` — 90-Day Transition Process, Roles & Approvals, and Reporting Calendar (with sample report previews)
- `/owner-services/services-and-fees` — Services Coverage, Fee Schedule, Commission Disclosure & Owner Packet download
- `/about` — Story, Belief Pillars (interactive), and Leadership Profiles
- `/results` — Grande Prairie Turnaround & Delta Opening Case Study
- `/resources` — Filterable Guides & Articles + Newsletter Signup
- `/resources/:slug` — Individual Guide & Article Reader
- `/careers` — Culture & Open Roles (with interactive application modal)
- `/contact` — Complimentary Assessment Request Form, 5-Step Onboarding & Direct Contact Details
- `/privacy` — Privacy Policy

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables (Optional)

Copy `.env.example` to `.env` and customize any public contact details (all client-side variables use the `VITE_` prefix):

```bash
cp .env.example .env
```

### 3. Run Development Server

Both `dev` and `start` launch Vite on `0.0.0.0:3000`:

```bash
npm run dev
# or
npm start
```

### 4. Type Check & Build for Production

```bash
npm run lint
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

---

## Image Assets (`/public/images`)

All visual assets live under `/public/images` and are referenced via root-relative URLs (`/images/...`) so they work cleanly locally and on Vercel without external CDN dependencies:

| Filename | Path | Usage |
| --- | --- | --- |
| `popli-favicon.svg` | `/images/popli-favicon.svg` | Browser favicon |
| `hero-hotel.jpg` | `/images/hero-hotel.jpg` | Home hero hotel architectural photo & Management Guide article |
| `service-hotel-ops.jpg` | `/images/service-hotel-ops.jpg` | Hotel Management service, Careers hero & Teams pillar |
| `service-asset.jpg` | `/images/service-asset.jpg` | Asset Management service, Owners pillar & Theft Controls article |
| `service-revenue.jpg` | `/images/service-revenue.jpg` | Revenue & Sales service, Guests pillar & Pricing Moves article |
| `service-brand.jpg` | `/images/service-brand.jpg` | Brand & Franchise service & AI in Operations article |
| `service-construction.jpg` | `/images/service-construction.jpg` | Development & Construction service & Capital Decisions article |
| `service-risk.jpg` | `/images/service-risk.jpg` | Risk & Compliance service, People/Benefits/Risk hero & WCB article |
| `leadership-akanshu.jpg` | `/images/leadership-akanshu.jpg` | Akanshu Popli portrait |
| `leadership-jasmine.jpg` | `/images/leadership-jasmine.jpg` | Jasmine Jivraj portrait |
| `leadership-satinder.jpg` | `/images/leadership-satinder.jpg` | Satinder Sharma, CA portrait |
| `leadership-jeevan.jpg` | `/images/leadership-jeevan.jpg` | Jeevan Garmilla, P.Eng. portrait |

To swap any SVG illustration with photography, drop your `.jpg`, `.png`, or `.webp` file into `public/images/` and update the corresponding `/images/...` path in `src/data/siteData.ts` or the page component.

---

## Deploying to Vercel

1. Push the project to GitHub, GitLab, or Bitbucket (or import the ZIP directly in the Vercel dashboard).
2. Vercel auto-detects Vite:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. `vercel.json` is already configured with SPA fallback rewrites (`/(.*) -> /index.html`) so direct navigation and refreshes on nested React Router routes work seamlessly.
