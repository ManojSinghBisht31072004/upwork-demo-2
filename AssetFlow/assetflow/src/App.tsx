import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastContainer } from './components/ToastContainer';
import { AppStateProvider } from './context/AppStateContext';
import { ApplicationReviewPage } from './pages/ApplicationReviewPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { AutomationHistoryPage } from './pages/AutomationHistoryPage';
import { DashboardOverviewPage } from './pages/DashboardOverviewPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LendersPage } from './pages/LendersPage';
import { SettingsPage } from './pages/SettingsPage';
import { SignInPage } from './pages/SignInPage';
import { SolutionsPage } from './pages/SolutionsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/signin" element={<SignInPage />} />

          <Route path="/dashboard" element={<DashboardOverviewPage />} />
          <Route path="/dashboard/applications" element={<ApplicationsPage />} />
          <Route path="/dashboard/applications/:id" element={<ApplicationReviewPage />} />
          <Route path="/dashboard/documents" element={<DocumentsPage />} />
          <Route path="/dashboard/lenders" element={<LendersPage />} />
          <Route path="/dashboard/automation" element={<AutomationHistoryPage />} />
          <Route path="/dashboard/settings" element={<SettingsPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppStateProvider>
  );
}
