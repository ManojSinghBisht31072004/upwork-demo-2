import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import ScrollToTop from '@/src/components/ScrollToTop';
import HomePage from '@/src/pages/HomePage';
import PeopleOverviewPage from '@/src/pages/PeopleOverviewPage';
import ProcessOverviewPage from '@/src/pages/ProcessOverviewPage';
import TechnologyOverviewPage from '@/src/pages/TechnologyOverviewPage';
import ServiceDetailPage from '@/src/pages/ServiceDetailPage';
import AboutPage from '@/src/pages/AboutPage';
import InsightsPage from '@/src/pages/InsightsPage';
import InsightDetailPage from '@/src/pages/InsightDetailPage';
import ContactPage from '@/src/pages/ContactPage';
import NotFoundPage from '@/src/pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#092B50]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* 1. Home */}
            <Route path="/" element={<HomePage />} />

            {/* 2–5. People Pillar */}
            <Route path="/people" element={<PeopleOverviewPage />} />
            <Route
              path="/people/strategy-culture-alignment"
              element={<ServiceDetailPage slug="strategy-culture-alignment" />}
            />
            <Route
              path="/people/management-leadership-development"
              element={<ServiceDetailPage slug="management-leadership-development" />}
            />
            <Route
              path="/people/strategic-people-advisory"
              element={<ServiceDetailPage slug="strategic-people-advisory" />}
            />

            {/* 6–9. Process Pillar */}
            <Route path="/process" element={<ProcessOverviewPage />} />
            <Route
              path="/process/operational-excellence"
              element={<ServiceDetailPage slug="operational-excellence" />}
            />
            <Route
              path="/process/workforce-compliance-operations"
              element={<ServiceDetailPage slug="workforce-compliance-operations" />}
            />
            <Route
              path="/process/health-safety-risk"
              element={<ServiceDetailPage slug="health-safety-risk" />}
            />

            {/* 10–13. Technology Pillar */}
            <Route path="/technology" element={<TechnologyOverviewPage />} />
            <Route
              path="/technology/digital-transformation-advisory"
              element={<ServiceDetailPage slug="digital-transformation-advisory" />}
            />
            <Route
              path="/technology/digital-learning-workforce"
              element={<ServiceDetailPage slug="digital-learning-workforce" />}
            />
            <Route
              path="/technology/automation-integration"
              element={<ServiceDetailPage slug="automation-integration" />}
            />

            {/* 14–16. Company, Insights & Contact */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<InsightDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
