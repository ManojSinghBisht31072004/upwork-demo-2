import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMarket } from '@/context/MarketContext';
import type { MarketTrendPoint } from '@/services/marketService';

interface TradingVolumeChartProps {
  data: MarketTrendPoint[];
}

export function TradingVolumeChart({ data }: TradingVolumeChartProps) {
  const { theme } = useMarket();
  const isDark = theme === 'dark';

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
    <div className="h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="volBarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? '#8B5CF6' : '#6366F1'} />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity={isDark ? 0.6 : 0.78} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            minTickGap={22}
          />
          <YAxis
            tickFormatter={(v: number) => `$${v.toFixed(0)}B`}
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={50}
          />
          <Tooltip
            cursor={{ fill: isDark ? 'rgba(59, 130, 246, 0.08)' : 'rgba(37, 99, 235, 0.06)' }}
            contentStyle={tooltipStyle}
            formatter={(value: unknown) => [`$${Number(value).toFixed(1)}B`, '24h Volume']}
          />
          <Bar
            dataKey="volume"
            fill="url(#volBarGrad)"
            radius={[4, 4, 0, 0]}
            maxBarSize={18}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
