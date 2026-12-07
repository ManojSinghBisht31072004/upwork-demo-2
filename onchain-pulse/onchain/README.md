# ONCHAIN PULSE — Crypto Analytics & Market Intelligence

ONCHAIN PULSE is a dark-mode multi-chain cryptocurrency analytics terminal and market intelligence frontend prototype built with **React**, **TypeScript**, **Tailwind CSS**, **React Router**, **Recharts**, **TanStack Table**, and **Lightweight Charts**.

> **Demo Data Notice**: All prices, market capitalizations, liquidity pools, holders, and transactions in this prototype use deterministic simulated demo data. The service layer is structured cleanly for Phase 2 integration with CoinGecko, DEX Screener, blockchain RPCs, WebSocket streams, and Supabase.

## Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** 9+

## Getting Started

```bash
# Install dependencies
npm install

# Start development server on http://localhost:3000
npm run dev
```

## Available Scripts

- `npm run dev` — Start Vite dev server on `0.0.0.0:3000`
- `npm start` — Alias for starting the Vite dev server on `0.0.0.0:3000`
- `npm run build` — Run TypeScript typechecking (`tsc`) and build production bundle to `/dist`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript compiler checks (`tsc --noEmit`)

## Project Structure

```text
public/
  favicon.svg              App icon
  images/                  Static SVG visual assets
  img/                     Static asset mirror for portable deployments
src/
  config/                  Theme tokens & app configuration
  types/                   TypeScript domain & API interfaces
  data/                    Simulated market dataset & deterministic generators
  services/                Modular API-ready services (market, token, screener, watchlist, charts)
  hooks/                   React state & localStorage persistence hooks
  utils/                   Currency, compact number, address, and date formatters
  components/
    layout/                AppShell, Sidebar, TopBar, GlobalSearch
    charts/                Sparkline, MarketCapChart, VolumeChart, CandlestickChart, ComparisonChart
    common/                TokenIcon, NetworkBadge, PriceChange, EmptyState, DemoDataNotice
  pages/                   Overview, TokenScreener, TokenDetails, TrendingTokens, NewPairs, Watchlist, MarketAnalytics, Settings
```

## How to Add a Page or Component

1. Create a reusable component in `src/components/<group>/MyComponent.tsx`.
2. Create a page component in `src/pages/MyPage.tsx`.
3. Register the route in `src/App.tsx` and add the navigation item in `src/components/layout/Sidebar.tsx`.

## Managing Dependencies & Images

- **Dependencies**: Run `npm install <package>` or `npm uninstall <package>`. Keep `esbuild` in `devDependencies`.
- **Static Images**: Place static assets in `public/images/` using lowercase hyphenated filenames and reference them with root-relative paths (e.g., `/images/logo-mark.svg`).

## Environment Variables

Copy `.env.example` to `.env` when integrating live providers. Only `VITE_*` variables are exposed to the client; never store secret API keys or service-role keys in client code.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project into Vercel with the default **Vite** framework preset (`npm run build`, output directory `dist`).
3. `vercel.json` includes SPA rewrite rules so all React Router paths resolve cleanly on page refresh.
