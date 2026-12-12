import {BrowserRouter, Link, Route, Routes} from 'react-router-dom';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import {AppProvider} from '@/context/AppContext';
import AboutPage from '@/pages/AboutPage';
import AiAssistantPage from '@/pages/AiAssistantPage';
import AuthPage from '@/pages/AuthPage';
import ContactPage from '@/pages/ContactPage';
import CourseDetailPage from '@/pages/CourseDetailPage';
import CoursesPage from '@/pages/CoursesPage';
import DashboardPage from '@/pages/DashboardPage';
import HomePage from '@/pages/HomePage';
import InsightsPage from '@/pages/InsightsPage';
import LegalPage from '@/pages/LegalPage';
import ProfilePage from '@/pages/ProfilePage';
import SimulatorPage from '@/pages/SimulatorPage';

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-bold text-white">404</h1>
      <p className="mt-2 text-sm text-slate-400">
        The page you requested could not be found.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008]"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:id" element={<CourseDetailPage />} />
            <Route path="/ai-assistant" element={<AiAssistantPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/simulator" element={<SimulatorPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<AuthPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/privacy" element={<LegalPage />} />
            <Route path="/terms" element={<LegalPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
