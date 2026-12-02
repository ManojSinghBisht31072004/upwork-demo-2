# TaskFlow — Microtask Marketplace Platform (Frontend MVP)

**Tagline:** Complete tasks. Earn rewards. Grow together.

TaskFlow is a portable Vite + React + TypeScript frontend prototype demonstrating a synchronized microtask marketplace with two distinct, connected experiences:
- **Worker Portal**: Browse tasks, claim assignments with slot reservation checks, submit evidence/notes, monitor review status and feedback, and request withdrawals.
- **Admin Dashboard**: Manage tasks (create, edit, pause, activate, close), review worker submissions with evidence previews (approve, reject with reason, request changes), manage worker accounts, process withdrawal requests, and view analytics plus a production architecture blueprint.

All state is shared between Worker and Admin views and persisted locally via `localStorage` (`taskflow_mvp_state_v1`).

---

## Prerequisites

- **Node.js**: `18+` (LTS recommended)
- **npm**: `9+`

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on http://localhost:3000 (host 0.0.0.0)
npm run dev

# Alternatively:
npm start
```

### Build, Lint & Preview

```bash
# Typecheck
npm run lint

# Typecheck + production bundle into /dist
npm run build

# Preview production build locally on port 3000
npm run preview
```

---

## Folder Structure

```text
public/
  favicon.svg                 # Browser tab icon
  images/                     # Static SVG assets referenced via /images/...
src/
  components/                 # Reusable UI components (PortalLayout, ModalDrawer, StatusBadge, etc.)
  context/                    # AppContext.tsx (shared state & localStorage persistence)
  data/                       # mockData.ts (seed workers, tasks, submissions, transactions, payouts)
  pages/
    LoginPage.tsx             # Role selector (Worker Demo / Admin Demo)
    worker/                   # Worker Portal screens
    admin/                    # Admin Dashboard screens
  types/                      # TypeScript domain interfaces (index.ts)
  utils/                      # Currency, date, and ID helpers (format.ts)
  config.ts                   # Centralized app strings, categories, and storage key
  App.tsx                     # React Router routes and role guards
  index.css                   # Bundled @fontsource fonts and Tailwind CSS v4 setup
  main.tsx                    # React entrypoint
vercel.json                   # SPA fallback rewrites for client-side React Router routes
```

---

## How to Extend the Project

- **Add a new page**: Create a `.tsx` file under `src/pages/worker/` or `src/pages/admin/`, register its `<Route>` in `src/App.tsx`, and add a navigation link inside `src/components/PortalLayout.tsx`.
- **Add a reusable component**: Create a small single-responsibility file inside `src/components/`.
- **Manage dependencies**:
  - Add a package: `npm install <package-name>`
  - Update a package: `npm update <package-name>`
  - Remove a package: `npm uninstall <package-name>`
- **Add images or static assets**: Place files inside `public/images/` using lowercase hyphenated filenames (e.g., `public/images/my-asset.svg`) and reference them with root-relative paths (`/images/my-asset.svg`).

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (or import directly via Vercel CLI).
2. Vercel auto-detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. `vercel.json` is already included so refreshing any `/worker/*` or `/admin/*` React Router route serves `index.html` cleanly without 404 errors.
