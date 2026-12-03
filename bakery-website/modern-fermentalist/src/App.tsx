import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from '@/components/AdminLayout';
import { PublicLayout } from '@/components/PublicLayout';
import { ScrollToTop } from '@/components/ScrollToTop';
import { ToastContainer } from '@/components/ToastContainer';
import { BakeryProvider } from '@/context/BakeryContext';
import { AboutPage } from '@/pages/AboutPage';
import { BreadDropsPage } from '@/pages/BreadDropsPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { ContactPage } from '@/pages/ContactPage';
import { EventsPage } from '@/pages/EventsPage';
import { FaqsPage } from '@/pages/FaqsPage';
import { HomePage } from '@/pages/HomePage';
import { OrderConfirmationPage } from '@/pages/OrderConfirmationPage';
import { OrderPage } from '@/pages/OrderPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { SeasonalPage } from '@/pages/SeasonalPage';
import { AdminCatalogPage } from '@/pages/admin/AdminCatalogPage';
import { AdminDropsPage } from '@/pages/admin/AdminDropsPage';
import { AdminOrdersPage } from '@/pages/admin/AdminOrdersPage';
import { AdminOverviewPage } from '@/pages/admin/AdminOverviewPage';
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage';

export default function App() {
  return (
    <BakeryProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Storefront & Preorder Platform */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/bread-drops" element={<BreadDropsPage />} />
            <Route path="/seasonal" element={<SeasonalPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation/:orderNumber" element={<OrderConfirmationPage />} />
          </Route>

          {/* Baker Admin Dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="catalog" element={<AdminCatalogPage />} />
            <Route path="drops" element={<AdminDropsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </BakeryProvider>
  );
}
