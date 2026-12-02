import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/components/Footer';
import { MainHeader } from '@/components/MainHeader';
import { PropertyProvider } from '@/context/PropertyContext';
import { AddressLookupPage } from '@/pages/AddressLookupPage';
import { CommercialHomePage } from '@/pages/CommercialHomePage';
import { HomesForSaleHomePage } from '@/pages/HomesForSaleHomePage';
import { PortalSearchResultsPage } from '@/pages/PortalSearchResultsPage';
import { PropertyDetailPage } from '@/pages/PropertyDetailPage';
import { RentalsHomePage } from '@/pages/RentalsHomePage';
import { SavedPropertiesPage } from '@/pages/SavedPropertiesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F1F38]">
      <ScrollToTop />
      <MainHeader />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/rentals" replace />} />

          {/* Website 1: Residential Rentals */}
          <Route path="/rentals" element={<RentalsHomePage />} />
          <Route path="/rentals/search" element={<PortalSearchResultsPage portal="rentals" />} />

          {/* Website 2: Residential Properties for Sale */}
          <Route path="/homes-for-sale" element={<HomesForSaleHomePage />} />
          <Route path="/homes-for-sale/search" element={<PortalSearchResultsPage portal="sale" />} />

          {/* Website 3: Commercial Real Estate */}
          <Route path="/commercial" element={<CommercialHomePage />} />
          <Route path="/commercial/search" element={<PortalSearchResultsPage portal="commercial" />} />

          {/* Shared Address Lookup, Property Detail & Saved Pages */}
          <Route path="/address-lookup" element={<AddressLookupPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/saved" element={<SavedPropertiesPage />} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/rentals" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PropertyProvider>
        <AppShell />
      </PropertyProvider>
    </BrowserRouter>
  );
}
