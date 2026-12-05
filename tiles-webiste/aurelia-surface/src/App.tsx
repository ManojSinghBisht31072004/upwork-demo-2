import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LocaleProvider } from '@/context/LocaleContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { InquiryModal } from '@/components/InquiryModal';
import { SearchModal } from '@/components/SearchModal';
import { initAnalyticsPlaceholders } from '@/utils/analytics';

import { HomePage } from '@/pages/HomePage';
import { CollectionsPage } from '@/pages/CollectionsPage';
import { CollectionDetailPage } from '@/pages/CollectionDetailPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { KnowledgeCentrePage } from '@/pages/KnowledgeCentrePage';
import { ArticleDetailPage } from '@/pages/ArticleDetailPage';
import { InspirationPage } from '@/pages/InspirationPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { AboutPage } from '@/pages/AboutPage';
import { TradePage } from '@/pages/TradePage';
import { ContactPage } from '@/pages/ContactPage';
import { VisibilityDemoPage } from '@/pages/VisibilityDemoPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    initAnalyticsPlaceholders();
  }, []);

  return (
    <BrowserRouter>
      <LocaleProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#242421]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:slug" element={<CollectionDetailPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/knowledge-centre" element={<KnowledgeCentrePage />} />
              <Route path="/knowledge-centre/:slug" element={<ArticleDetailPage />} />
              <Route path="/inspiration" element={<InspirationPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/trade" element={<TradePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/visibility-demo" element={<VisibilityDemoPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <InquiryModal />
          <SearchModal />
        </div>
      </LocaleProvider>
    </BrowserRouter>
  );
}
