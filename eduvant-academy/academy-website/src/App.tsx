import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from '@/src/components/Layout';
import { HomePage } from '@/src/pages/HomePage';
import { ProgramsPage } from '@/src/pages/ProgramsPage';
import { ProgramDetailPage } from '@/src/pages/ProgramDetailPage';
import { AboutPage } from '@/src/pages/AboutPage';
import { FacultyPage } from '@/src/pages/FacultyPage';
import { ResultsPage } from '@/src/pages/ResultsPage';
import { StudyAbroadPage } from '@/src/pages/StudyAbroadPage';
import { SuccessStoriesPage } from '@/src/pages/SuccessStoriesPage';
import { BlogPage } from '@/src/pages/BlogPage';
import { ArticleDetailPage } from '@/src/pages/ArticleDetailPage';
import { ContactPage } from '@/src/pages/ContactPage';

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-[#0F2342]">
        We Could Not Find That Page
      </h1>
      <p className="mt-3 text-base text-slate-600">
        The academic page or program link you requested may have moved.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-md bg-[#0F2342] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#18335E]"
        >
          Return Home
        </Link>
        <Link
          to="/programs"
          className="rounded-md border border-[#0F2342] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2342] hover:bg-[#F3F1EC]"
        >
          Browse Programs
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/programs/:slug" element={<ProgramDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faculty" element={<FacultyPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/study-abroad" element={<StudyAbroadPage />} />
          <Route path="/success-stories" element={<SuccessStoriesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticleDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
