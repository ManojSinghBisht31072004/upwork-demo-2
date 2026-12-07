import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { APP_CONFIG } from '@/config/theme';
import { INITIAL_NOTIFICATIONS } from '@/data/mockMarketData';
import { watchlistService } from '@/services/watchlistService';
import type { NetworkFilter, NotificationItem, TimeRange, UserSettings } from '@/types/market';

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'dark',
  defaultNetwork: 'all',
  defaultTimeRange: '24H',
  currency: 'USD',
  compactRows: false,
  simulatedPulse: false,
};

function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKeys.settings);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function loadLastTokenId(): string {
  try {
    return localStorage.getItem(APP_CONFIG.storageKeys.lastTokenId) || 'eth';
  } catch {
    return 'eth';
  }
}

interface MarketContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setTheme: (theme: 'dark' | 'light') => void;
  network: NetworkFilter;
  setNetwork: (network: NetworkFilter) => void;
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
  watchlistIds: string[];
  isWatchlisted: (tokenId: string) => boolean;
  toggleWatchlist: (tokenId: string) => void;
  removeFromWatchlist: (tokenId: string) => void;
  resetWatchlist: () => void;
  notifications: NotificationItem[];
  unreadCount: number;
  markAllNotificationsRead: () => void;
  settings: UserSettings;
  updateSettings: (partial: Partial<UserSettings>) => void;
  lastViewedTokenId: string;
  setLastViewedTokenId: (id: string) => void;
  proModalOpen: boolean;
  setProModalOpen: (open: boolean) => void;
}

const MarketContext = createContext<MarketContextValue | null>(null);

export function MarketProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(loadSettings);
  const [network, setNetwork] = useState<NetworkFilter>(settings.defaultNetwork);
  const [timeRange, setTimeRange] = useState<TimeRange>(settings.defaultTimeRange);
  const [watchlistIds, setWatchlistIds] = useState<string[]>(() =>
    watchlistService.getWatchlistIds(),
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [lastViewedTokenId, setLastViewedTokenIdState] = useState<string>(loadLastTokenId);
  const [proModalOpen, setProModalOpen] = useState(false);

  const theme = settings.theme;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const updateSettings = useCallback((partial: Partial<UserSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      try {
        localStorage.setItem(APP_CONFIG.storageKeys.settings, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const setTheme = useCallback(
    (nextTheme: 'dark' | 'light') => {
      updateSettings({ theme: nextTheme });
    },
    [updateSettings],
  );

  const toggleTheme = useCallback(() => {
    updateSettings({ theme: theme === 'dark' ? 'light' : 'dark' });
  }, [theme, updateSettings]);

  const isWatchlisted = useCallback(
    (tokenId: string) => watchlistIds.includes(tokenId),
    [watchlistIds],
  );

  const toggleWatchlist = useCallback((tokenId: string) => {
    setWatchlistIds((prev) => {
      const next = prev.includes(tokenId)
        ? prev.filter((id) => id !== tokenId)
        : [...prev, tokenId];
      return watchlistService.saveWatchlistIds(next);
    });
  }, []);

  const removeFromWatchlist = useCallback((tokenId: string) => {
    setWatchlistIds((prev) => {
      const next = prev.filter((id) => id !== tokenId);
      return watchlistService.saveWatchlistIds(next);
    });
  }, []);

  const resetWatchlist = useCallback(() => {
    const next = watchlistService.resetToDefaults();
    setWatchlistIds(next);
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const setLastViewedTokenId = useCallback((id: string) => {
    setLastViewedTokenIdState(id);
    try {
      localStorage.setItem(APP_CONFIG.storageKeys.lastTokenId, id);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <MarketContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        network,
        setNetwork,
        timeRange,
        setTimeRange,
        watchlistIds,
        isWatchlisted,
        toggleWatchlist,
        removeFromWatchlist,
        resetWatchlist,
        notifications,
        unreadCount,
        markAllNotificationsRead,
        settings,
        updateSettings,
        lastViewedTokenId,
        setLastViewedTokenId,
        proModalOpen,
        setProModalOpen,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
}

export function useMarket(): MarketContextValue {
  const ctx = useContext(MarketContext);
  if (!ctx) {
    throw new Error('useMarket must be used within a MarketProvider');
  }
  return ctx;
}
