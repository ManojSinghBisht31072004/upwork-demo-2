import { APP_CONFIG } from '@/config/theme';
import { MOCK_TOKENS } from '@/data/mockMarketData';
import type { ServiceResponse, TimeRange, Token } from '@/types/market';
import { wrapDemoResponse } from './apiClient';
import { chartService } from './chartService';

const DEFAULT_WATCHLIST_IDS = ['btc', 'eth', 'sol', 'pepe', 'aero'];

export const watchlistService = {
  getWatchlistIds(): string[] {
    try {
      const raw = localStorage.getItem(APP_CONFIG.storageKeys.watchlist);
      if (!raw) {
        localStorage.setItem(APP_CONFIG.storageKeys.watchlist, JSON.stringify(DEFAULT_WATCHLIST_IDS));
        return DEFAULT_WATCHLIST_IDS;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === 'string');
      }
      return DEFAULT_WATCHLIST_IDS;
    } catch {
      return DEFAULT_WATCHLIST_IDS;
    }
  },

  saveWatchlistIds(ids: string[]): string[] {
    const unique = Array.from(new Set(ids));
    try {
      localStorage.setItem(APP_CONFIG.storageKeys.watchlist, JSON.stringify(unique));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
    return unique;
  },

  getWatchlistTokens(ids: string[]): ServiceResponse<Token[]> {
    const map = new Map(MOCK_TOKENS.map((t) => [t.id, t]));
    const items = ids.map((id) => map.get(id)).filter((t): t is Token => Boolean(t));
    return wrapDemoResponse(items);
  },

  resetToDefaults(): string[] {
    return this.saveWatchlistIds(DEFAULT_WATCHLIST_IDS);
  },

  getComparisonSeries(
    tokens: Token[],
    range: TimeRange = '7D',
  ): Array<Record<string, string | number>> {
    if (tokens.length === 0) return [];
    const seriesByToken = tokens.map((token) => ({
      symbol: token.symbol,
      points: chartService.getTokenPriceSeries(token, range).data,
    }));

    const baseLen = seriesByToken[0]?.points.length ?? 0;
    const rows: Array<Record<string, string | number>> = [];

    for (let i = 0; i < baseLen; i++) {
      const row: Record<string, string | number> = {
        label: seriesByToken[0].points[i].label,
      };
      for (const item of seriesByToken) {
        const startPrice = item.points[0]?.price || 1;
        const currPrice = item.points[i]?.price || startPrice;
        const pctChange = ((currPrice - startPrice) / startPrice) * 100;
        row[item.symbol] = Number(pctChange.toFixed(2));
      }
      rows.push(row);
    }

    return rows;
  },
};
