import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMarket } from '@/context/MarketContext';
import type { MarketTrendPoint } from '@/services/marketService';

interface MarketCapTrendChartProps {
  data: MarketTrendPoint[];
}

function formatAxisTrillionOrBillion(val: number): string {
  if (val < 1) {
    return `$${Math.round(val * 1000)}B`;
  }
  return `$${val.toFixed(2)}T`;
}

export function MarketCapTrendChart({ data }: MarketCapTrendChartProps) {
  const { theme } = useMarket();
  const isDark = theme === 'dark';

  const gridColor = isDark ? '#162442' : '#E2E8F0';
  const tickColor = isDark ? '#6D82A6' : '#64748B';
  const strokeColor = isDark ? '#38BDF8' : '#2563EB';
  const dotColor = isDark ? '#22D3EE' : '#2563EB';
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
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -6, bottom: 0 }}>
          <defs>
            <linearGradient id="mcapAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity={isDark ? 0.42 : 0.24} />
              <stop offset="65%" stopColor="#0EA5E9" stopOpacity={isDark ? 0.14 : 0.08} />
              <stop offset="100%" stopColor={isDark ? '#0B1326' : '#FFFFFF'} stopOpacity={0} />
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
            domain={['dataMin - 0.03', 'dataMax + 0.03']}
            tickFormatter={formatAxisTrillionOrBillion}
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={62}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value: unknown) => [formatAxisTrillionOrBillion(Number(value)), 'Market Cap']}
          />
          <Area
            type="monotone"
            dataKey="marketCap"
            stroke={strokeColor}
            strokeWidth={2.2}
            fill="url(#mcapAreaGrad)"
            activeDot={{ r: 4, fill: dotColor, stroke: '#FFFFFF', strokeWidth: 1.5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
