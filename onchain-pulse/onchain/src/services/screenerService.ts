import { APP_CONFIG } from '@/config/theme';
import type { FilterPreset, ScreenerFilters, ServiceResponse, Token } from '@/types/market';
import { wrapDemoResponse } from './apiClient';

export const DEFAULT_SCREENER_FILTERS: ScreenerFilters = {
  search: '',
  network: 'all',
  marketCap: 'all',
  volume: 'all',
  liquidity: 'all',
  change24h: 'all',
  age: 'all',
  category: 'all',
};

export const BUILT_IN_PRESETS: FilterPreset[] = [
  {
    id: 'preset-high-momentum',
    name: 'High-Momentum Gainers',
    isBuiltIn: true,
    createdAt: '2026-01-01T00:00:00Z',
    filters: {
      ...DEFAULT_SCREENER_FILTERS,
      change24h: 'hot',
      volume: '10m',
    },
  },
  {
    id: 'preset-deep-liquidity-defi',
    name: 'Deep Liquidity DeFi',
    isBuiltIn: true,
    createdAt: '2026-01-01T00:00:00Z',
    filters: {
      ...DEFAULT_SCREENER_FILTERS,
      category: 'DeFi',
      liquidity: '10m',
    },
  },
  {
    id: 'preset-solana-active',
    name: 'Solana Active Flow',
    isBuiltIn: true,
    createdAt: '2026-01-01T00:00:00Z',
    filters: {
      ...DEFAULT_SCREENER_FILTERS,
      network: 'solana',
      volume: '10m',
    },
  },
  {
    id: 'preset-fresh-launches',
    name: 'New Listings (< 30d)',
    isBuiltIn: true,
    createdAt: '2026-01-01T00:00:00Z',
    filters: {
      ...DEFAULT_SCREENER_FILTERS,
      age: '30d',
    },
  },
];

export const screenerService = {
  filterTokens(tokens: Token[], filters: ScreenerFilters): ServiceResponse<Token[]> {
    const q = filters.search.trim().toLowerCase();

    const filtered = tokens.filter((t) => {
      if (q) {
        const match =
          t.name.toLowerCase().includes(q) ||
          t.symbol.toLowerCase().includes(q) ||
          t.contractAddress.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (filters.network !== 'all' && t.network !== filters.network) return false;
      if (filters.category !== 'all' && t.category !== filters.category) return false;

      if (filters.marketCap !== 'all') {
        if (filters.marketCap === 'micro' && t.marketCap >= 100_000_000) return false;
        if (
          filters.marketCap === 'mid' &&
          (t.marketCap < 100_000_000 || t.marketCap >= 1_000_000_000)
        )
          return false;
        if (
          filters.marketCap === 'large' &&
          (t.marketCap < 1_000_000_000 || t.marketCap >= 10_000_000_000)
        )
          return false;
        if (filters.marketCap === 'mega' && t.marketCap < 10_000_000_000) return false;
      }

      if (filters.volume !== 'all') {
        if (filters.volume === '1m' && t.volume24h < 1_000_000) return false;
        if (filters.volume === '10m' && t.volume24h < 10_000_000) return false;
        if (filters.volume === '100m' && t.volume24h < 100_000_000) return false;
        if (filters.volume === '1b' && t.volume24h < 1_000_000_000) return false;
      }

      if (filters.liquidity !== 'all') {
        if (filters.liquidity === '1m' && t.liquidity < 1_000_000) return false;
        if (filters.liquidity === '10m' && t.liquidity < 10_000_000) return false;
        if (filters.liquidity === '50m' && t.liquidity < 50_000_000) return false;
      }

      if (filters.change24h !== 'all') {
        if (filters.change24h === 'gainers' && t.change24h <= 0) return false;
        if (filters.change24h === 'hot' && t.change24h < 10) return false;
        if (filters.change24h === 'losers' && t.change24h >= 0) return false;
        if (filters.change24h === 'pullback' && t.change24h > -5) return false;
      }

      if (filters.age !== 'all') {
        if (filters.age === '7d' && t.ageDays > 7) return false;
        if (filters.age === '30d' && t.ageDays > 30) return false;
        if (filters.age === '1y' && t.ageDays > 365) return false;
        if (filters.age === 'mature' && t.ageDays <= 365) return false;
      }

      return true;
    });

    return wrapDemoResponse(filtered);
  },

  loadCustomPresets(): FilterPreset[] {
    try {
      const raw = localStorage.getItem(APP_CONFIG.storageKeys.filterPresets);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveCustomPreset(name: string, filters: ScreenerFilters): FilterPreset[] {
    const existing = this.loadCustomPresets();
    const next: FilterPreset = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      filters: { ...filters },
      isBuiltIn: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [next, ...existing];
    localStorage.setItem(APP_CONFIG.storageKeys.filterPresets, JSON.stringify(updated));
    return updated;
  },

  deleteCustomPreset(id: string): FilterPreset[] {
    const updated = this.loadCustomPresets().filter((p) => p.id !== id);
    localStorage.setItem(APP_CONFIG.storageKeys.filterPresets, JSON.stringify(updated));
    return updated;
  },
};
