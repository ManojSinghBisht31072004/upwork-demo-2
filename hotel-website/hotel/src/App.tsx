import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AccountModal } from './components/AccountModal';
import { FavouritesDrawer } from './components/FavouritesDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { useFavourites } from './hooks/useFavourites';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { InspirationPage } from './pages/InspirationPage';
import { OfferDetailsPage } from './pages/OfferDetailsPage';
import { SearchResultsPage } from './pages/SearchResultsPage';

const AIRPORT_STORAGE_KEY = 'resanord_preferred_airport';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      window.setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const { savedIds, savedCount, isSaved, toggleSaved, clearSaved } =
    useFavourites();
  const [favouritesOpen, setFavouritesOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [preferredAirport, setPreferredAirport] = useState<string>(() => {
    try {
      return (
        window.localStorage.getItem(AIRPORT_STORAGE_KEY) || 'Stockholm Arlanda'
      );
    } catch {
      return 'Stockholm Arlanda';
    }
  });

  const handleSaveAirport = (airport: string) => {
    setPreferredAirport(airport);
    try {
      window.localStorage.setItem(AIRPORT_STORAGE_KEY, airport);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#242724]">
      <ScrollManager />
      <Header
        savedCount={savedCount}
        onOpenFavourites={() => setFavouritesOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                preferredAirport={preferredAirport}
                isSaved={isSaved}
                onToggleSave={toggleSaved}
              />
            }
          />
          <Route
            path="/resor"
            element={
              <SearchResultsPage isSaved={isSaved} onToggleSave={toggleSaved} />
            }
          />
          <Route
            path="/erbjudande/:id"
            element={
              <OfferDetailsPage isSaved={isSaved} onToggleSave={toggleSaved} />
            }
          />
          <Route path="/inspiration" element={<InspirationPage />} />
          <Route path="/information" element={<InfoPage />} />
          <Route
            path="*"
            element={
              <HomePage
                preferredAirport={preferredAirport}
                isSaved={isSaved}
                onToggleSave={toggleSaved}
              />
            }
          />
        </Routes>
      </main>

      <Footer />

      <FavouritesDrawer
        open={favouritesOpen}
        onClose={() => setFavouritesOpen(false)}
        savedIds={savedIds}
        onToggleSave={toggleSaved}
        onClearAll={clearSaved}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        preferredAirport={preferredAirport}
        onSaveAirport={handleSaveAirport}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
