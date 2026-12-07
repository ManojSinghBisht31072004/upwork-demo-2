import type { CandlePoint, PricePoint, ServiceResponse, TimeRange, Token } from '@/types/market';
import { wrapDemoResponse } from './apiClient';

function hashStr(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

const RANGE_META: Record<
  TimeRange,
  { points: number; stepSeconds: number; volatility: number }
> = {
  '1H': { points: 30, stepSeconds: 120, volatility: 0.008 },
  '24H': { points: 48, stepSeconds: 1800, volatility: 0.025 },
  '7D': { points: 56, stepSeconds: 10800, volatility: 0.055 },
  '30D': { points: 60, stepSeconds: 43200, volatility: 0.11 },
  '90D': { points: 60, stepSeconds: 129600, volatility: 0.18 },
  '1Y': { points: 52, stepSeconds: 604800, volatility: 0.32 },
};

function formatTimeLabel(tsSeconds: number, range: TimeRange): string {
  const d = new Date(tsSeconds * 1000);
  if (range === '1H' || range === '24H') {
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  }
  if (range === '7D' || range === '30D') {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' });
}

export const chartService = {
  getTokenCandles(token: Token, range: TimeRange = '24H'): ServiceResponse<CandlePoint[]> {
    const meta = RANGE_META[range];
    const seed = hashStr(token.id + range);
    const nowSec = Math.floor(Date.now() / 1000);
    const alignedNow = nowSec - (nowSec % meta.stepSeconds);

    const targetChangePct =
      range === '1H'
        ? token.change1h / 100
        : range === '24H'
          ? token.change24h / 100
          : range === '7D'
            ? token.change7d / 100
            : (token.change7d / 100) * (range === '30D' ? 1.8 : range === '90D' ? 2.6 : 4.2);

    const endPrice = token.price;
    const startPrice = Math.max(endPrice * 0.15, endPrice / (1 + Math.max(-0.75, targetChangePct)));
    const candles: CandlePoint[] = [];
    let prevClose = startPrice;

    for (let i = 0; i < meta.points; i++) {
      const t = alignedNow - (meta.points - 1 - i) * meta.stepSeconds;
      const progress = i / Math.max(1, meta.points - 1);
      const wave =
        Math.sin(i * 0.45 + seed * 12) * meta.volatility * 0.55 +
        Math.cos(i * 0.9 + seed * 7) * meta.volatility * 0.25;
      const trendPrice = startPrice + (endPrice - startPrice) * progress;
      const close =
        i === meta.points - 1 ? endPrice : Math.max(endPrice * 0.05, trendPrice * (1 + wave));

      const open = prevClose;
      const bodyHigh = Math.max(open, close);
      const bodyLow = Math.min(open, close);
      const wickFactor = (0.004 + hashStr(`${token.id}-${i}-wick`) * 0.014) * (range === '1H' ? 0.5 : 1);
      const high = bodyHigh * (1 + wickFactor);
      const low = Math.max(bodyLow * 0.5, bodyLow * (1 - wickFactor));

      const baseVol = token.volume24h / Math.max(1, meta.points);
      const volMultiplier = 0.65 + hashStr(`${token.id}-${i}-vol`) * 0.85;
      const volume = Math.round(baseVol * volMultiplier);

      candles.push({
        time: t,
        open: Number(open.toPrecision(6)),
        high: Number(high.toPrecision(6)),
        low: Number(low.toPrecision(6)),
        close: Number(close.toPrecision(6)),
        volume,
      });

      prevClose = close;
    }

    return wrapDemoResponse(candles);
  },

  getTokenPriceSeries(token: Token, range: TimeRange = '24H'): ServiceResponse<PricePoint[]> {
    const candles = this.getTokenCandles(token, range).data;
    const points: PricePoint[] = candles.map((c) => ({
      label: formatTimeLabel(c.time, range),
      timestamp: c.time * 1000,
      price: c.close,
      volume: c.volume,
    }));
    return wrapDemoResponse(points);
  },
};
