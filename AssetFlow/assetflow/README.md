# AssetFlow — Asset Finance Workflow Automation Prototype

**Tagline:** Smarter Asset Finance. Stronger Operations.

AssetFlow is a portable Vite + React + TypeScript + Tailwind CSS demonstration prototype showcasing how Microsoft 365 (Outlook, SharePoint, Teams, Power Automate, and Copilot) could streamline commercial asset finance operations — from email intake and document verification to illustrative lender matching and structured application notes.

> **Demonstration Notice:** All application records, Copilot summaries, document checks, and lender profiles are simulated frontend data stored locally in `localStorage`. No live Microsoft Graph, Copilot, or lender APIs are connected.

---

## Prerequisites

- **Node.js 18+** (Node 20 or 22 recommended)
- **npm** (bundled with Node.js)

---

## Local Development Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on http://localhost:3000 (host 0.0.0.0)
npm run dev

# Or use start alias
npm start

# 3. Type-check and build for production into ./dist
npm run build

# 4. Preview the production build locally
npm run preview

# 5. Run TypeScript type check
npm run lint
```

---

## Project Folder Structure

```text
├── public/
│   ├── favicon.svg
│   └── images/                 # All static images & SVG illustrations (served from /images/...)
├── src/
│   ├── components/             # Reusable UI components (headers, footers, charts, badges, layout)
│   ├── context/                # AppStateContext (React state + localStorage persistence + toasts)
│   ├── data/                   # Demonstration datasets (applications, sample lenders, automation logs)
│   ├── pages/                  # Route screen components (Homepage, Solutions, Dashboard, Review, etc.)
│   ├── types/                  # TypeScript interfaces and enums
│   ├── utils/                  # Currency/date formatters and illustrative lender policy engine
│   ├── App.tsx                 # React Router configuration
│   ├── config.ts               # Central brand copy and VITE_* env configuration
│   ├── index.css               # Tailwind CSS v4 entry and theme variables
│   └── main.tsx                # Application mount point
├── .env.example                # Environment variable template (VITE_*)
├── index.html                  # Root HTML entry point
├── package.json                # Dependencies (including esbuild ^0.28.0) and scripts
├── tsconfig.json               # TypeScript configuration with @/* path alias
├── tsconfig.node.json          # Vite config TypeScript project reference
├── vercel.json                 # SPA rewrite configuration for Vercel deployment
└── vite.config.ts              # Portable Vite configuration (port 3000, host 0.0.0.0)
```

---

## How to Add or Edit Pages & Components

1. **Add a component**: Create `src/components/MyComponent.tsx` and import it using relative paths or `@/components/MyComponent`.
2. **Add a page**: Create `src/pages/MyPage.tsx`, then register a `<Route path="/my-route" element={<MyPage />} />` in `src/App.tsx`.
3. **Edit sample data**: Update `src/data/applications.ts`, `src/data/lenders.ts`, or `src/data/automation.ts`. Reset local storage via **Settings → Demo Workspace → Restore Original Demo Data** to load fresh seed data.

---

## How to Add, Update, or Remove Dependencies

- Add a package: `npm install <package-name>`
- Add a dev dependency: `npm install -D <package-name>`
- Update a package: `npm update <package-name>`
- Remove a package: `npm uninstall <package-name>`

---

## How to Add Images

Place all static images inside `public/images/` using lowercase, hyphenated filenames (for example `public/images/office-banner.jpg`) and reference them with root-relative paths in JSX:

```tsx
<img src="/images/office-banner.jpg" alt="Office banner" />
```

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (or run `npx vercel` from the project root).
2. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already included so all React Router routes (`/dashboard`, `/dashboard/applications/AF-1024`, etc.) work cleanly on direct page refresh.
