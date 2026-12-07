import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMarket } from '@/context/MarketContext';
import type { PricePoint } from '@/types/market';
import { formatCompactUsd, formatPrice } from '@/utils/formatters';

interface TokenAreaVolumeChartProps {
  points: PricePoint[];
  positive: boolean;
  currency?: 'USD' | 'EUR' | 'BTC';
  height?: number;
}

export function TokenAreaVolumeChart({
  points,
  positive,
  currency = 'USD',
  height = 360,
}: TokenAreaVolumeChartProps) {
  const { theme } = useMarket();
  const isDark = theme === 'dark';

  const strokeColor = positive
    ? isDark
      ? '#10B981'
      : '#059669'
    : isDark
      ? '#EF4444'
      : '#DC2626';
  const gridColor = isDark ? '#162442' : '#E2E8F0';
  const tickColor = isDark ? '#6D82A6' : '#64748B';
  const tooltipStyle = isDark
    ? {
        backgroundColor: '#0A1224',
        borderColor: '#233863',
        borderRadius: '10px',
        fontSize: '12px',
        color: '#EDF2FB',
      }
    : {
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD5E1',
        borderRadius: '10px',
        fontSize: '12px',
        color: '#0F172A',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
      };

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={points} margin={{ top: 12, right: 12, left: 4, bottom: 0 }}>
          <defs>
            <linearGradient id="tokenPriceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity={isDark ? 0.35 : 0.22} />
              <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            minTickGap={24}
          />
          <YAxis
            yAxisId="price"
            orientation="right"
            domain={['auto', 'auto']}
            tickFormatter={(v: number) => formatPrice(v, currency)}
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={76}
          />
          <YAxis yAxisId="vol" hide domain={[0, (max: number) => max * 4]} />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(val: unknown, name: unknown) => {
              if (name === 'price') return [formatPrice(Number(val), currency), 'Price'];
              return [formatCompactUsd(Number(val), currency), 'Volume'];
            }}
          />
          <Bar
            yAxisId="vol"
            dataKey="volume"
            fill={isDark ? 'rgba(59, 130, 246, 0.25)' : 'rgba(37, 99, 235, 0.16)'}
            radius={[2, 2, 0, 0]}
            maxBarSize={12}
          />
          <Area
            yAxisId="price"
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            strokeWidth={2}
            fill="url(#tokenPriceGrad)"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
