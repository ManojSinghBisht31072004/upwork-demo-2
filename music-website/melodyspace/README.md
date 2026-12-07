# MelodySpace — Online Music Education Platform

**Tagline:** Learn Music. Find Your Rhythm.

MelodySpace is a responsive, client-facing frontend prototype for a modern online music education platform connecting music students with professional conservatory-trained instructors. Built with Vite, React, TypeScript, Tailwind CSS, React Router, Lucide Icons, Recharts, and the Web Audio API.

---

## Prerequisites

- **Node.js 18+** (LTS recommended)
- **npm 9+**

---

## Local Development

```bash
npm install
npm run dev
```

The development server starts on **http://localhost:3000** with network host enabled.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server on port `3000` |
| `npm start` | Alias for starting the Vite development server on port `3000` |
| `npm run build` | Type-check (`tsc`) and build the production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` bundle locally on port `3000` |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |

---

## Project Structure

```text
public/
  favicon.svg                 # Browser tab icon
  images/                     # Brand mark + real photography for courses & faculty
src/
  config.ts                   # Brand colors, copy, pricing plans, and asset paths
  index.css                   # Tailwind CSS v4 theme tokens and base typography
  main.tsx                    # React entry point
  App.tsx                     # React Router route table
  context/
    AppContext.tsx            # Local state & localStorage persistence across roles
  data/
    mockData.ts               # Courses, instructors, live classes, chords, and quizzes
  types/
    index.ts                  # Shared TypeScript interfaces and types
  utils/
    audio.ts                  # Web Audio API piano, chord, interval, and metronome engine
    storage.ts                # localStorage serialization helpers
  components/
    Navbar.tsx                # Public top bar & mobile navigation drawer
    Footer.tsx                # Editorial footer with newsletter subscription
    CourseCard.tsx            # Reusable course catalogue card
    DashboardShell.tsx        # Collapsible sidebar + top bar + demo role switcher
    HorizontalTabs.tsx        # Side-by-side workspace section tabs
    LiveSessionModal.tsx      # Interactive live studio demonstration room
    MessagingPanel.tsx        # Student-instructor inbox
    SafeImage.tsx             # Resilient image component with fallback state
    practice/
      VirtualPiano.tsx        # Playable 2-octave Web Audio piano
      ChordLibrary.tsx        # Piano & SVG guitar chord reference with audio playback
      TheoryExercises.tsx     # Audio ear-training & theory quiz
      PracticeTimer.tsx       # Stopwatch, metronome, daily goal, and session logger
  pages/
    HomePage.tsx              # Public editorial landing page
    CoursesPage.tsx           # Searchable & filterable course catalog
    CourseDetailPage.tsx      # Course overview, curriculum, preview modal, enrollment
    AuthPage.tsx              # Local Sign In, Sign Up, Reset Password, Demo Switcher
    LessonPlayerPage.tsx      # Video lesson interface, notes, resources, curriculum
    StudentDashboard.tsx      # 5-section student workspace
    TeacherDashboard.tsx      # 5-section teacher workspace & course builder
    AdminDashboard.tsx        # 4-section admin console & course approvals
```

---

## How to Customize

### Adding a New Page or Component
1. Create a component file in `src/components/` or a screen in `src/pages/`.
2. Register new routes in `src/App.tsx` using `<Route path="..." element={<YourPage />} />`.
3. Update brand colors, copy, or pricing plans centrally in `src/config.ts` and `src/index.css`.

### Managing Dependencies
- **Add:** `npm install <package-name>`
- **Update:** `npm update <package-name>`
- **Remove:** `npm uninstall <package-name>`

### Adding Images & Static Assets
1. Place all images inside `/public/images/` using lowercase hyphenated filenames (e.g. `public/images/piano-studio.jpg`).
2. Reference them using root-relative paths (`/images/piano-studio.jpg`). Never include `public/` in the URL path.

---

## Deploying to Vercel

This project includes a `vercel.json` rewrite rule so React Router routes work seamlessly on browser refresh.

1. Push the repository to GitHub, GitLab, or Bitbucket (or import the extracted folder via Vercel CLI).
2. In Vercel, select **Vite** as the framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy — all files inside `public/` are automatically served from root (`/`).
