import {
  MOCK_CATEGORY_PERFORMANCE,
  MOCK_NETWORK_STATS,
  MOCK_TOKENS,
} from '@/data/mockMarketData';
import type {
  CategoryPerformance,
  MarketOverviewMetrics,
  NetworkFilter,
  NetworkStats,
  ServiceResponse,
  TimeRange,
} from '@/types/market';
import { wrapDemoResponse } from './apiClient';

export interface MarketTrendPoint {
  label: string;
  marketCap: number; // in trillions or billions depending on chart
  volume: number; // in billions
  altcoinMarketCap: number;
  gainers: number;
  losers: number;
  dexSharePct: number;
}

const NETWORK_SCALE: Record<NetworkFilter, number> = {
  all: 1,
  ethereum: 0.56,
  solana: 0.21,
  bsc: 0.14,
  base: 0.09,
};

export const marketService = {
  getOverviewMetrics(network: NetworkFilter = 'all'): ServiceResponse<MarketOverviewMetrics> {
    if (network === 'all') {
      return wrapDemoResponse({
        totalMarketCap: 3_240_000_000_000,
        marketCapChange24h: 2.8,
        volume24h: 142_700_000_000,
        volumeChange24h: 12.4,
        btcDominance: 58.7,
        btcDominanceChange: 0.1,
        trackedTokens: 12_458,
        trackedTokensDeltaPct: 3.1,
        sentimentScore: 72,
        sentimentLabel: 'Greed',
        gainersCount: 6_842,
        losersCount: 5_616,
        marketCapSparkline: [3.08, 3.12, 3.11, 3.15, 3.18, 3.16, 3.21, 3.19, 3.22, 3.24],
        volumeSparkline: [118, 121, 125, 122, 130, 128, 135, 139, 141, 142.7],
        btcDomSparkline: [58.2, 58.3, 58.4, 58.3, 58.5, 58.6, 58.5, 58.6, 58.6, 58.7],
        tokensSparkline: [11920, 12010, 12080, 12150, 12210, 12260, 12320, 12380, 12420, 12458],
      });
    }

    const netStats = MOCK_NETWORK_STATS.find((n) => n.id === network);
    const scale = NETWORK_SCALE[network];
    const networkTokens = MOCK_TOKENS.filter((t) => t.network === network);
    const gainersRatio =
      networkTokens.length > 0
        ? networkTokens.filter((t) => t.change24h >= 0).length / networkTokens.length
        : 0.58;
    const totalTokens = netStats?.trackedTokens ?? Math.round(12_458 * scale);
    const gainers = Math.round(totalTokens * gainersRatio);

    return wrapDemoResponse({
      totalMarketCap: Math.round(3_240_000_000_000 * scale),
      marketCapChange24h: network === 'solana' ? 5.2 : network === 'base' ? 4.6 : 2.9,
      volume24h: netStats?.volume24h ?? Math.round(142_700_000_000 * scale),
      volumeChange24h: network === 'solana' ? 16.4 : network === 'base' ? 14.1 : 10.2,
      btcDominance: 58.7,
      btcDominanceChange: 0.1,
      trackedTokens: totalTokens,
      trackedTokensDeltaPct: network === 'base' ? 6.4 : 3.4,
      sentimentScore: network === 'solana' ? 76 : network === 'base' ? 74 : 70,
      sentimentLabel: 'Greed',
      gainersCount: gainers,
      losersCount: totalTokens - gainers,
      marketCapSparkline: [3.08, 3.12, 3.11, 3.15, 3.18, 3.16, 3.21, 3.19, 3.22, 3.24].map(
        (v) => Number((v * scale).toFixed(2)),
      ),
      volumeSparkline: [118, 121, 125, 122, 130, 128, 135, 139, 141, 142.7].map((v) =>
        Number((v * scale).toFixed(1)),
      ),
      btcDomSparkline: [58.2, 58.3, 58.4, 58.3, 58.5, 58.6, 58.5, 58.6, 58.6, 58.7],
      tokensSparkline: [0.95, 0.96, 0.965, 0.97, 0.975, 0.98, 0.985, 0.99, 0.995, 1].map((r) =>
        Math.round(totalTokens * r),
      ),
    });
  },

  getMarketTrendSeries(
    range: TimeRange = '24H',
    network: NetworkFilter = 'all',
  ): ServiceResponse<MarketTrendPoint[]> {
    const scale = NETWORK_SCALE[network];
    const pointCount =
      range === '1H' ? 12 : range === '24H' ? 24 : range === '7D' ? 14 : range === '30D' ? 30 : range === '90D' ? 30 : 24;

    const labelsByRange = (idx: number): string => {
      if (range === '1H') return `${(idx * 5).toString().padStart(2, '0')}m`;
      if (range === '24H') {
        const hour = idx % 12 === 0 ? 12 : idx % 12;
        const suffix = idx < 12 ? 'AM' : 'PM';
        return `${hour}${suffix}`;
      }
      if (range === '7D') return `Day ${idx + 1}`;
      if (range === '30D') return `D-${30 - idx}`;
      if (range === '90D') return `W${idx + 1}`;
      return `M${(idx % 12) + 1}`;
    };

    const baseCap = (range === '1Y' ? 2.45 : range === '90D' ? 2.82 : range === '30D' ? 2.98 : 3.06) * scale;
    const endCap = 3.24 * scale;
    const step = (endCap - baseCap) / Math.max(1, pointCount - 1);

    const series: MarketTrendPoint[] = Array.from({ length: pointCount }, (_, i) => {
      const wave = Math.sin(i * 0.65) * 0.055 * scale + Math.cos(i * 1.15) * 0.028 * scale;
      const cap = i === pointCount - 1 ? endCap : Math.max(0.1, Number((baseCap + step * i + wave).toFixed(3)));
      const volBase = 74 * scale;
      const volWave = Math.sin(i * 0.45 + 0.6) * 26 * scale + (i / pointCount) * 42 * scale;
      const volume = Number(Math.max(5 * scale, volBase + volWave).toFixed(1));
      const gainers = Math.round(5800 + Math.sin(i * 0.5) * 900 + (i / pointCount) * 800);
      const losers = Math.max(2100, 12458 - gainers);

      return {
        label: labelsByRange(i),
        marketCap: cap,
        altcoinMarketCap: Number((cap * 0.413).toFixed(3)),
        volume,
        gainers,
        losers,
        dexSharePct: Number((16.5 + Math.sin(i * 0.35) * 2.1 + (i / pointCount) * 3.4).toFixed(1)),
      };
    });

    return wrapDemoResponse(series);
  },

  getCategoryPerformance(network: NetworkFilter = 'all'): ServiceResponse<CategoryPerformance[]> {
    if (network === 'all') {
      return wrapDemoResponse(MOCK_CATEGORY_PERFORMANCE);
    }
    const factor = network === 'solana' ? 1.18 : network === 'base' ? 1.12 : network === 'bsc' ? 0.92 : 1;
    const adjusted = MOCK_CATEGORY_PERFORMANCE.map((cat) => ({
      ...cat,
      change24h: Number((cat.change24h * factor).toFixed(1)),
      volume24h: Math.round(cat.volume24h * NETWORK_SCALE[network]),
      marketCap: Math.round(cat.marketCap * NETWORK_SCALE[network]),
    }));
    return wrapDemoResponse(adjusted);
  },

  getNetworkStats(): ServiceResponse<NetworkStats[]> {
    return wrapDemoResponse(MOCK_NETWORK_STATS);
  },
};
