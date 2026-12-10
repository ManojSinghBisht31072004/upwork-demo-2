import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { HotelManagementPage } from './pages/HotelManagementPage';
import { CommercialRealEstatePage } from './pages/CommercialRealEstatePage';
import { StudentHousingPage } from './pages/StudentHousingPage';
import { PeopleBenefitsRiskPage } from './pages/PeopleBenefitsRiskPage';
import { TransitionProcessPage } from './pages/TransitionProcessPage';
import { ServicesAndFeesPage } from './pages/ServicesAndFeesPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ResultsPage } from './pages/ResultsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/owner-services"
            element={<Navigate to="/owner-services/hotels" replace />}
          />
          <Route
            path="/owner-services/hotels"
            element={<HotelManagementPage />}
          />
          <Route
            path="/owner-services/commercial"
            element={<CommercialRealEstatePage />}
          />
          <Route
            path="/owner-services/student-housing"
            element={<StudentHousingPage />}
          />
          <Route
            path="/owner-services/people-benefits-risk"
            element={<PeopleBenefitsRiskPage />}
          />
          <Route
            path="/owner-services/transition"
            element={<TransitionProcessPage />}
          />
          <Route
            path="/owner-services/services-and-fees"
            element={<ServicesAndFeesPage />}
          />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/resources/:slug" element={<ResourceDetailPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
