import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { PortalId, RecentSearch } from '@/types/property';

const SAVED_STORAGE_KEY = 'propertynorth_saved_ids_v1';
const RECENT_STORAGE_KEY = 'propertynorth_recent_searches_v1';

interface PropertyContextValue {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  recentSearches: RecentSearch[];
  addRecentSearch: (query: string, portal: PortalId | 'address-lookup', propertyId?: string) => void;
  clearRecentSearches: () => void;
}

const PropertyContext = createContext<PropertyContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function PropertyProvider({ children }: { children: React.ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(SAVED_STORAGE_KEY, [])
  );

  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>(() =>
    readStorage<RecentSearch[]>(RECENT_STORAGE_KEY, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentSearches));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [recentSearches]);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  }, []);

  const addRecentSearch = useCallback(
    (query: string, portal: PortalId | 'address-lookup', propertyId?: string) => {
      const cleaned = query.trim();
      if (!cleaned) return;
      setRecentSearches((prev) => {
        const filtered = prev.filter(
          (item) =>
            !(
              item.query.toLowerCase() === cleaned.toLowerCase() &&
              item.portal === portal
            )
        );
        const next: RecentSearch = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          query: cleaned,
          portal,
          timestamp: new Date().toISOString(),
          propertyId,
        };
        return [next, ...filtered].slice(0, 6);
      });
    },
    []
  );

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const value = useMemo(
    () => ({
      savedIds,
      isSaved,
      toggleSaved,
      recentSearches,
      addRecentSearch,
      clearRecentSearches,
    }),
    [savedIds, isSaved, toggleSaved, recentSearches, addRecentSearch, clearRecentSearches]
  );

  return <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>;
}

export function usePropertyState(): PropertyContextValue {
  const ctx = useContext(PropertyContext);
  if (!ctx) {
    throw new Error('usePropertyState must be used within PropertyProvider');
  }
  return ctx;
}
