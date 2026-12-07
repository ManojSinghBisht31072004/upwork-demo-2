import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { MarketProvider } from '@/context/MarketContext';
import { MarketAnalyticsPage } from '@/pages/MarketAnalyticsPage';
import { NewPairsPage } from '@/pages/NewPairsPage';
import { OverviewPage } from '@/pages/OverviewPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { TokenDetailsPage } from '@/pages/TokenDetailsPage';
import { TokenScreenerPage } from '@/pages/TokenScreenerPage';
import { TrendingTokensPage } from '@/pages/TrendingTokensPage';
import { WatchlistPage } from '@/pages/WatchlistPage';

export default function App() {
  return (
    <BrowserRouter>
      <MarketProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/markets" element={<TokenScreenerPage />} />
            <Route path="/screener" element={<TokenScreenerPage />} />
            <Route path="/trending" element={<TrendingTokensPage />} />
            <Route path="/new-pairs" element={<NewPairsPage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
            <Route path="/token/:id" element={<TokenDetailsPage />} />
            <Route path="/token" element={<Navigate to="/token/eth" replace />} />
            <Route path="/analytics" element={<MarketAnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </MarketProvider>
    </BrowserRouter>
  );
}
