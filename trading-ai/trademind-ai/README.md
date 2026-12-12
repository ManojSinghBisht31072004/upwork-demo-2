# TradeMind AI — Learn. Analyse. Trade.

TradeMind AI is a portable **AI-Driven Share Trading Education Website** built with **Vite + React + TypeScript + Tailwind CSS + React Router + Lucide React**. It provides structured trading courses, interactive quizzes, an educational AI learning assistant (demo mode with server-proxy adapter), a market education library, a $100,000 paper trading simulator, and a student dashboard.

> **Educational Scope Notice:** All market charts, simulated prices, AI demo explanations, and virtual trading balances are strictly for educational study. This application does not execute real trades or provide personalized financial advice.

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

The development server runs at **`http://localhost:3000`** with host binding enabled (`0.0.0.0:3000`).

### Available Scripts

- `npm run dev` — Starts Vite dev server on `0.0.0.0:3000`
- `npm start` — Alias for `npm run dev`
- `npm run build` — Runs strict TypeScript check (`tsc`) and builds production bundle into `dist/`
- `npm run preview` — Serves the production build locally on `0.0.0.0:3000`
- `npm run lint` — Runs `tsc --noEmit` to verify types and imports

---

## Environment Variables

Copy `.env.example` to `.env` if customizing public client variables:

```env
VITE_APP_NAME="TradeMind AI"
VITE_APP_TAGLINE="Learn. Analyse. Trade."
VITE_AI_API_ENDPOINT=""
VITE_ENABLE_DEMO_MODE="true"
```

- Only variables prefixed with `VITE_` are exposed to the browser bundle.
- **Never** place private LLM, brokerage, or database keys in `VITE_*` variables.

---

## Project Structure

```text
public/
  favicon.svg                         # App icon
  img/                                # Static image assets served from /img/*
    course-ai-strategies.png
    course-stock-basics.jpg
    course-technical-analysis.png
    hero-ai-trading.jpg
    insights-mobile-terminal.jpg
    trader-mentorship.png
    trademind-logo.svg
src/
  components/                         # Reusable UI & chart components
  context/                            # AppContext (localStorage persistence)
  data/                               # Educational course, market, & FAQ datasets
  pages/                              # One file per application screen (12 pages)
  services/                           # AI Learning Assistant adapter
  types/                              # Shared TypeScript interfaces
  utils/                              # Formatters & input sanitization helpers
  App.tsx                             # React Router configuration
  config.ts                           # App constants & VITE_* env reader
  index.css                           # Tailwind CSS v4 styles & theme tokens
  main.tsx                            # React root mount
vercel.json                           # SPA rewrite rules for React Router on Vercel
```

---

## How to Extend the Project

- **Add a Page:** Create `src/pages/YourPage.tsx` and register its `<Route>` inside `src/App.tsx`.
- **Add a Component:** Create `src/components/YourComponent.tsx` and import it using `@/components/YourComponent`.
- **Add Images:** Place lowercase, hyphenated image files inside `public/img/` and reference them with root-relative paths such as `/img/your-image.jpg`.
- **Manage Dependencies:** Use `npm install <package>` to add or `npm uninstall <package>` to remove packages cleanly. Keep `"esbuild": "^0.28.0"` in `devDependencies`.

---

## Connecting a Real AI API, Auth & Database

### 1. Connecting a Real AI API (Secure Proxy Pattern)
Never call third-party AI APIs directly from React with a browser key. Instead:
1. Build a backend endpoint (e.g., `/api/assistant` using Express, Vercel Serverless Functions, or Next.js API routes).
2. Store your LLM provider key (`GEMINI_API_KEY` or `OPENAI_API_KEY`) strictly in server environment variables.
3. Point `VITE_AI_API_ENDPOINT="/api/assistant"` in your environment. `src/services/aiAssistantService.ts` automatically forwards prompts to that endpoint and falls back to the demo engine if unavailable.

### 2. Connecting Authentication, Database & Production Security
For production multi-user accounts and cross-device persistence:
- **Authentication:** Replace the demo auth methods in `src/context/AppContext.tsx` with a real auth provider (e.g., Supabase Auth, Auth0, Firebase Auth, or HttpOnly cookie-based sessions with Argon2/bcrypt password hashing).
- **Authorization (RBAC):** Enforce `student`, `mentor`, and `admin` role checks on your backend API routes—never rely solely on `ProtectedRoute` in the UI.
- **Database Protection:** Persist courses, lesson progress, and paper portfolios in PostgreSQL or Firestore using parameterized queries / ORM schemas and row-level access controls.
- **Rate Limiting & Validation:** Apply sliding-window rate limits on `/api/login`, `/api/register`, and `/api/assistant`, validate request schemas server-side (e.g., with Zod), and set strict Content-Security-Policy (CSP) headers.

---

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in **Vercel**.
3. Keep the default Vite framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. `vercel.json` is already included so deep React Router links (`/courses/stock-market-basics`, `/simulator`, `/dashboard`) resolve to `/index.html` on page refresh.
