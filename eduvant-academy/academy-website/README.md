# Eduvant Academy — Competitive Exam & Study Abroad Coaching

A complete, multi-page frontend web prototype for **Eduvant Academy** (*Your Ambition. Our Guidance. Your Future.*), built with Vite, React, TypeScript, React Router, and Tailwind CSS.

> **Demo Notice:** All enrollment statistics, exam results, student stories, faculty profiles, and enquiry/counselling form submissions are illustrative demo data and client-side interactions. No form data is transmitted to a live backend.

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+**

## Installation & Local Development

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000` (`--host=0.0.0.0`).

### Available Scripts

- `npm run dev` — Start the Vite development server on port 3000
- `npm start` — Alias to start the Vite development server on port 3000
- `npm run build` — Run TypeScript typechecking (`tsc`) and build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally on port 3000
- `npm run lint` — Run TypeScript compiler checks (`tsc --noEmit`)

## Project Folder Structure

```text
public/
  favicon.svg              # Academy brand favicon
  img/                     # Static photographic assets served from /img/*
src/
  config.ts                # Brand identity, navigation links, contact info, and theme constants
  types/                   # TypeScript interfaces for programs, faculty, results, blog, and forms
  data/                    # Structured demo content (programs, faculty, results, countries, blog, stories)
  hooks/                   # Reusable hooks (usePageMeta for per-route SEO titles/descriptions)
  utils/                   # Validation helpers and formatting utilities
  components/              # Reusable UI components (Navbar, MegaMenu, Footer, Forms, Modals, SVG plates)
  pages/                   # Route screens (Home, Programs, ProgramDetail, About, Faculty, Results, StudyAbroad, SuccessStories, Blog, ArticleDetail, Contact)
  App.tsx                  # Router configuration and global counselling modal provider
  index.css                # Tailwind CSS v4 theme tokens and typography setup
  main.tsx                 # Application entry point
vercel.json                # SPA rewrite configuration for React Router on Vercel
```

## How to Add a Page or Component

1. **Add a component:** Create a new file in `src/components/MyComponent.tsx` and export it cleanly with typed props.
2. **Add a page:** Create `src/pages/MyPage.tsx`, call `usePageMeta(...)` at the top of the component for SEO metadata, and register the `<Route path="/my-page" element={<MyPage />} />` inside `src/App.tsx`.
3. **Update data:** Add or edit content records in `src/data/` rather than hardcoding copy inside components.

## How to Add, Update, or Remove Dependencies

- Add a package: `npm install <package-name>`
- Update a package: `npm update <package-name>`
- Remove a package: `npm uninstall <package-name>`

## How to Add Images

Place static image files inside `public/img/` using lowercase hyphenated filenames (for example, `public/img/campus-auditorium.jpg`). Reference them anywhere in JSX using root-relative URLs:

```tsx
<img src="/img/campus-auditorium.jpg" alt="Eduvant Academy auditorium" />
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. `vercel.json` is already configured with SPA rewrites so direct refreshes on routes like `/programs/jee-main-advanced` or `/study-abroad` resolve to `index.html`.
