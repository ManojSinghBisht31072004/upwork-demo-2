import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { AppProvider } from '@/context/AppContext';
import { AboutPage } from '@/pages/AboutPage';
import { AdminDashboardPage } from '@/pages/AdminDashboardPage';
import { ContactPage } from '@/pages/ContactPage';
import { EventDetailPage } from '@/pages/EventDetailPage';
import { EventsPage } from '@/pages/EventsPage';
import { HomePage } from '@/pages/HomePage';
import { LeasingPage } from '@/pages/LeasingPage';
import { MallPage } from '@/pages/MallPage';
import { MarketPage } from '@/pages/MarketPage';
import { PastEventsArchivePage } from '@/pages/PastEventsArchivePage';
import { PromotionsPage } from '@/pages/PromotionsPage';
import { StoreDetailPage } from '@/pages/StoreDetailPage';
import { StoresDirectoryPage } from '@/pages/StoresDirectoryPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route
            path="*"
            element={
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/mall" element={<MallPage />} />
                  <Route path="/market" element={<MarketPage />} />
                  <Route path="/stores" element={<StoresDirectoryPage />} />
                  <Route path="/stores/:slug" element={<StoreDetailPage />} />
                  <Route path="/promotions" element={<PromotionsPage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/events/archive" element={<PastEventsArchivePage />} />
                  <Route path="/events/:slug" element={<EventDetailPage />} />
                  <Route path="/leasing" element={<LeasingPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
