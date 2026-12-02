import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getMarketSnapshot } from '@/services/propertyService';
import type { PortalId } from '@/types/property';

interface MarketSnapshotChartProps {
  portal: PortalId;
}

export function MarketSnapshotChart({ portal }: MarketSnapshotChartProps) {
  const data = getMarketSnapshot();

  const chartConfig =
    portal === 'rentals'
      ? {
          title: 'Sample Monthly Rent Across Major Canadian Cities',
          subtitle: 'Illustrative average monthly rent (CAD) calculated from the prototype dataset.',
          dataKey: 'avgMonthlyRent' as const,
          unitPrefix: '$',
          unitSuffix: '/mo',
          barLabel: 'Sample Avg. Monthly Rent',
        }
      : portal === 'sale'
        ? {
            title: 'Sample Asking Price by Canadian City',
            subtitle: 'Illustrative average asking price ($ CAD thousands) from the sample residential listings.',
            dataKey: 'avgSalePriceK' as const,
            unitPrefix: '$',
            unitSuffix: 'K',
            barLabel: 'Sample Avg. Price ($K)',
          }
        : {
            title: 'Sample Commercial Lease Rates by City',
            subtitle: 'Illustrative annual net rate ($/sq ft/yr CAD) across sample commercial assets.',
            dataKey: 'avgCommercialPsf' as const,
            unitPrefix: '$',
            unitSuffix: '/sq ft',
            barLabel: 'Sample Avg. Rate',
          };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-xl font-bold text-[#0F1F38]">{chartConfig.title}</h2>
          <p className="mt-1 text-sm text-slate-600">{chartConfig.subtitle}</p>
        </div>
        <span className="text-xs font-medium text-slate-500">Sample Prototype Data</span>
      </div>

      <div className="mt-6 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis
              dataKey="city"
              tick={{ fill: '#475569', fontSize: 12 }}
              axisLine={{ stroke: '#E2E8F0' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748B', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${chartConfig.unitPrefix}${v}`}
            />
            <Tooltip
              cursor={{ fill: '#F1F5F9' }}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #E2E8F0',
                fontSize: '12px',
                color: '#0F1F38',
              }}
              formatter={(value) => [
                `${chartConfig.unitPrefix}${Number(value).toLocaleString('en-CA')}${chartConfig.unitSuffix}`,
                chartConfig.barLabel,
              ]}
            />
            <Bar
              dataKey={chartConfig.dataKey}
              fill="#2B5B84"
              radius={[6, 6, 0, 0]}
              maxBarSize={52}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
