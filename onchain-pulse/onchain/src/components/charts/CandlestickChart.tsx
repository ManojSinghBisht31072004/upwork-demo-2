import {
  CandlestickSeries,
  ColorType,
  CrosshairMode,
  HistogramSeries,
  createChart,
  type UTCTimestamp,
} from 'lightweight-charts';
import { useEffect, useRef } from 'react';
import { useMarket } from '@/context/MarketContext';
import type { CandlePoint } from '@/types/market';

interface CandlestickChartProps {
  candles: CandlePoint[];
  height?: number;
}

export function CandlestickChart({ candles, height = 360 }: CandlestickChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useMarket();
  const isDark = theme === 'dark';

  useEffect(() => {
    const container = containerRef.current;
    if (!container || candles.length === 0) return;

    const chart = createChart(container, {
      width: container.clientWidth,
      height,
      layout: {
        background: { type: ColorType.Solid, color: isDark ? '#0B1222' : '#FFFFFF' },
        textColor: isDark ? '#7C90B5' : '#475569',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 11,
      },
      grid: {
        vertLines: { color: isDark ? '#14203B' : '#E2E8F0' },
        horzLines: { color: isDark ? '#14203B' : '#E2E8F0' },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: '#3B82F6',
          labelBackgroundColor: isDark ? '#1E3A8A' : '#2563EB',
        },
        horzLine: {
          color: '#3B82F6',
          labelBackgroundColor: isDark ? '#1E3A8A' : '#2563EB',
        },
      },
      rightPriceScale: {
        borderColor: isDark ? '#1A2948' : '#CBD5E1',
      },
      timeScale: {
        borderColor: isDark ? '#1A2948' : '#CBD5E1',
        timeVisible: true,
        secondsVisible: false,
      },
    });

    const samplePrice = candles[candles.length - 1]?.close ?? 1;
    const precision = samplePrice < 0.001 ? 7 : samplePrice < 1 ? 4 : 2;
    const minMove = Number((1 / Math.pow(10, precision)).toFixed(precision));

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: isDark ? '#10B981' : '#059669',
      downColor: isDark ? '#EF4444' : '#DC2626',
      borderVisible: false,
      wickUpColor: isDark ? '#10B981' : '#059669',
      wickDownColor: isDark ? '#EF4444' : '#DC2626',
      priceFormat: {
        type: 'price',
        precision,
        minMove,
      },
    });

    const volumeSeries = chart.addSeries(HistogramSeries, {
      color: '#2563EB',
      priceFormat: {
        type: 'volume',
      },
      priceScaleId: 'volume',
    });

    chart.priceScale('volume').applyOptions({
      scaleMargins: {
        top: 0.78,
        bottom: 0,
      },
    });

    candleSeries.setData(
      candles.map((c) => ({
        time: c.time as UTCTimestamp,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      })),
    );

    volumeSeries.setData(
      candles.map((c) => ({
        time: c.time as UTCTimestamp,
        value: c.volume,
        color:
          c.close >= c.open
            ? isDark
              ? 'rgba(16, 185, 129, 0.35)'
              : 'rgba(5, 150, 105, 0.28)'
            : isDark
              ? 'rgba(239, 68, 68, 0.35)'
              : 'rgba(220, 38, 38, 0.28)',
      })),
    );

    chart.timeScale().fitContent();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          chart.applyOptions({ width: Math.floor(entry.contentRect.width) });
        }
      }
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
    };
  }, [candles, height, isDark]);

  return (
    <div
      ref={containerRef}
      className="w-full rounded-lg overflow-hidden border border-[var(--border-hairline)]"
      style={{ height }}
    />
  );
}
