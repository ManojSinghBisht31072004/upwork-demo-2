import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'resanord_saved_offer_ids';

export function useFavourites() {
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [savedIds]);

  const isSaved = useCallback(
    (offerId: string) => savedIds.includes(offerId),
    [savedIds],
  );

  const toggleSaved = useCallback((offerId: string) => {
    setSavedIds((prev) =>
      prev.includes(offerId)
        ? prev.filter((id) => id !== offerId)
        : [...prev, offerId],
    );
  }, []);

  const clearSaved = useCallback(() => {
    setSavedIds([]);
  }, []);

  return {
    savedIds,
    savedCount: savedIds.length,
    isSaved,
    toggleSaved,
    clearSaved,
  };
}
