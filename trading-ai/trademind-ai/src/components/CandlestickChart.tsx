import {useState} from 'react';
import type {Candle} from '@/types';
import {formatCurrency} from '@/utils/formatters';

interface CandlestickChartProps {
  candles: Candle[];
  height?: number;
  showVolume?: boolean;
  showEma?: boolean;
}

export default function CandlestickChart({
  candles,
  height = 320,
  showVolume = true,
  showEma = true,
}: CandlestickChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (candles.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-white/10 bg-[#070D14] text-sm text-slate-400">
        No candlestick bars available.
      </div>
    );
  }

  const width = 760;
  const padLeft = 14;
  const padRight = 64;
  const padTop = 18;
  const volumeHeight = showVolume ? 54 : 0;
  const chartBottom = height - volumeHeight - 24;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = chartBottom - padTop;

  const minLow = Math.min(...candles.map((c) => c.low));
  const maxHigh = Math.max(...candles.map((c) => c.high));
  const priceRange = Math.max(0.5, maxHigh - minLow);
  const paddedMin = minLow - priceRange * 0.08;
  const paddedMax = maxHigh + priceRange * 0.08;
  const totalRange = paddedMax - paddedMin;

  const yScale = (price: number) =>
    padTop + ((paddedMax - price) / totalRange) * plotHeight;

  const maxVol = Math.max(...candles.map((c) => c.volume), 1);

  // Simple 5-period EMA for clean visual trend reference
  const k = 2 / (5 + 1);
  const emaValues: number[] = [];
  candles.forEach((c, i) => {
    if (i === 0) {
      emaValues.push(c.close);
    } else {
      emaValues.push(c.close * k + emaValues[i - 1] * (1 - k));
    }
  });

  const stepX = plotWidth / candles.length;
  const candleWidth = Math.max(5, Math.min(14, stepX * 0.62));

  const emaPath = emaValues
    .map((val, i) => {
      const x = padLeft + i * stepX + stepX / 2;
      const y = yScale(val);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const gridLevels = [0.15, 0.4, 0.65, 0.9].map((ratio) => {
    const price = paddedMax - ratio * totalRange;
    return {
      price,
      y: yScale(price),
    };
  });

  const activeCandle =
    hoveredIndex !== null ? candles[hoveredIndex] : candles[candles.length - 1];

  return (
    <div className="space-y-3">
      {/* OHLC Readout Bar */}
      {activeCandle && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
            <span className="font-semibold text-slate-200">{activeCandle.time}</span>
            <span>
              O <span className="text-slate-200">{formatCurrency(activeCandle.open)}</span>
            </span>
            <span>
              H <span className="text-slate-200">{formatCurrency(activeCandle.high)}</span>
            </span>
            <span>
              L <span className="text-slate-200">{formatCurrency(activeCandle.low)}</span>
            </span>
            <span>
              C{' '}
              <span
                className={
                  activeCandle.close >= activeCandle.open
                    ? 'text-[#39F05A]'
                    : 'text-rose-400'
                }
              >
                {formatCurrency(activeCandle.close)}
              </span>
            </span>
          </div>
          {showEma && (
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="inline-block h-0.5 w-3 bg-[#16C8F5]" />
                EMA (5)
              </span>
            </div>
          )}
        </div>
      )}

      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#070D14]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="Simulated OHLC candlestick chart"
        >
          {/* Grid lines & right price axis */}
          {gridLevels.map((lvl, idx) => (
            <g key={idx}>
              <line
                x1={padLeft}
                y1={lvl.y}
                x2={width - padRight}
                y2={lvl.y}
                stroke="rgba(148,163,184,0.12)"
                strokeDasharray="3 3"
              />
              <text
                x={width - padRight + 8}
                y={lvl.y + 4}
                fill="#64748B"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {lvl.price.toFixed(2)}
              </text>
            </g>
          ))}

          {/* Hover vertical guide */}
          {hoveredIndex !== null && (
            <line
              x1={padLeft + hoveredIndex * stepX + stepX / 2}
              y1={padTop}
              x2={padLeft + hoveredIndex * stepX + stepX / 2}
              y2={height - 20}
              stroke="rgba(22, 200, 245, 0.3)"
              strokeDasharray="3 3"
            />
          )}

          {/* EMA Line */}
          {showEma && (
            <path
              d={emaPath}
              fill="none"
              stroke="#16C8F5"
              strokeWidth="1.75"
              strokeLinejoin="round"
              opacity="0.85"
            />
          )}

          {/* Candlesticks & Volume Bars */}
          {candles.map((c, idx) => {
            const centerX = padLeft + idx * stepX + stepX / 2;
            const isBull = c.close >= c.open;
            const fill = isBull ? '#39F05A' : '#F43F5E';

            const yHigh = yScale(c.high);
            const yLow = yScale(c.low);
            const yOpen = yScale(c.open);
            const yClose = yScale(c.close);

            const bodyTop = Math.min(yOpen, yClose);
            const bodyHeight = Math.max(2, Math.abs(yClose - yOpen));

            const volBarHeight = showVolume
              ? Math.max(4, (c.volume / maxVol) * (volumeHeight - 10))
              : 0;
            const volY = height - 20 - volBarHeight;

            return (
              <g
                key={c.time + idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-crosshair"
              >
                {/* Invisible hit column for easy hovering */}
                <rect
                  x={padLeft + idx * stepX}
                  y={padTop}
                  width={stepX}
                  height={height - padTop - 18}
                  fill="transparent"
                />
                {/* Wick */}
                <line
                  x1={centerX}
                  y1={yHigh}
                  x2={centerX}
                  y2={yLow}
                  stroke={fill}
                  strokeWidth="1.5"
                />
                {/* Real Body */}
                <rect
                  x={centerX - candleWidth / 2}
                  y={bodyTop}
                  width={candleWidth}
                  height={bodyHeight}
                  rx="1.5"
                  fill={fill}
                  opacity={hoveredIndex === idx ? 1 : 0.92}
                />

                {/* Volume Histogram */}
                {showVolume && (
                  <rect
                    x={centerX - candleWidth / 2}
                    y={volY}
                    width={candleWidth}
                    height={volBarHeight}
                    rx="1"
                    fill={fill}
                    opacity="0.28"
                  />
                )}

                {/* Sparse X Labels */}
                {idx % 5 === 0 && (
                  <text
                    x={centerX}
                    y={height - 5}
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {c.time}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
