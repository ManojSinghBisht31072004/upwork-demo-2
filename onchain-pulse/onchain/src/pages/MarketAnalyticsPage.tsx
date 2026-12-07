import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PriceChange } from '@/components/common/PriceChange';
import { SectionHeaderWithTabs } from '@/components/common/SectionTabs';
import { DemoDataNotice } from '@/components/common/StateViews';
import { NetworkGlyph } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import { marketService } from '@/services/marketService';
import { formatCompactNumber, formatCompactUsd } from '@/utils/formatters';

const OVERVIEW_TABS = [
  { label: 'Summary', to: '/', end: true },
  { label: 'Deep Analytics', to: '/analytics' },
];

export function MarketAnalyticsPage() {
  const { network, setNetwork, timeRange, settings, theme } = useMarket();
  const isDark = theme === 'dark';

  const gridColor = isDark ? '#162442' : '#E2E8F0';
  const tickColor = isDark ? '#6D82A6' : '#64748B';
  const categoryTickColor = isDark ? '#CBD5E1' : '#334155';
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

  const trendSeries = useMemo(
    () => marketService.getMarketTrendSeries(timeRange, network).data,
    [timeRange, network],
  );
  const categories = useMemo(
    () => marketService.getCategoryPerformance(network).data,
    [network],
  );
  const networkStats = useMemo(() => marketService.getNetworkStats().data, []);

  return (
    <div className="space-y-6">
      <SectionHeaderWithTabs
        title="Market Overview"
        subtitle={`Deep capitalization structure, breadth, and chain comparison · ${network === 'all' ? 'All Networks' : network.toUpperCase()} · ${timeRange}`}
        tabs={OVERVIEW_TABS}
        rightSlot={<DemoDataNotice compact />}
      />

      {/* Row 1: Market Cap Breakdown & Volume / DEX Share */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5">
          <div className="mb-4">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Market Capitalization Trends (Total vs. Altcoins)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Capitalization trajectory in USD trillions ({timeRange})
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendSeries} margin={{ top: 10, right: 12, left: -6, bottom: 0 }}>
                <defs>
                  <linearGradient id="anTotalCap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={isDark ? 0.38 : 0.24} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="anAltCap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0891B2" stopOpacity={isDark ? 0.32 : 0.2} />
                    <stop offset="100%" stopColor="#0891B2" stopOpacity={0} />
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
                  tickFormatter={(v: number) => (v < 1 ? `$${Math.round(v * 1000)}B` : `$${v.toFixed(2)}T`)}
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={60}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v: unknown, name: unknown) => [
                    `$${Number(v).toFixed(2)}T`,
                    name === 'marketCap' ? 'Total Market Cap' : 'Altcoin Market Cap',
                  ]}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="marketCap"
                  name="Total Market Cap"
                  stroke="#2563EB"
                  strokeWidth={2}
                  fill="url(#anTotalCap)"
                />
                <Area
                  type="monotone"
                  dataKey="altcoinMarketCap"
                  name="Altcoin Market Cap"
                  stroke={isDark ? '#22D3EE' : '#0891B2'}
                  strokeWidth={2}
                  fill="url(#anAltCap)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5">
          <div className="mb-4">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Trading Volume & DEX Share %
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Daily turnover ($B) versus decentralized exchange share ({timeRange})
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={trendSeries} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={22}
                />
                <YAxis
                  yAxisId="left"
                  tickFormatter={(v: number) => `$${v.toFixed(0)}B`}
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={52}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 35]}
                  tickFormatter={(v: number) => `${v}%`}
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={42}
                />
                <Tooltip
                  cursor={{ fill: isDark ? 'rgba(59,130,246,0.08)' : 'rgba(37,99,235,0.06)' }}
                  contentStyle={tooltipStyle}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar
                  yAxisId="left"
                  dataKey="volume"
                  name="Volume ($B)"
                  fill="#6366F1"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={16}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="dexSharePct"
                  name="DEX Share (%)"
                  stroke={isDark ? '#22D3EE' : '#0891B2'}
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Row 2: Breadth & Sector Performance */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5">
          <div className="mb-4">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Market Breadth: Gainers vs. Losers
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Advancing versus declining assets across tracked markets
            </p>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendSeries} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
                <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={22}
                />
                <YAxis
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={50}
                />
                <Tooltip
                  cursor={{ fill: isDark ? 'rgba(59,130,246,0.08)' : 'rgba(37,99,235,0.06)' }}
                  contentStyle={tooltipStyle}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="gainers" name="Gainers" fill={isDark ? '#10B981' : '#059669'} radius={[3, 3, 0, 0]} maxBarSize={14} />
                <Bar dataKey="losers" name="Losers" fill={isDark ? '#EF4444' : '#DC2626'} radius={[3, 3, 0, 0]} maxBarSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5">
          <div className="mb-4">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Sector Performance (24h %)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Relative return across major crypto verticals
            </p>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categories}
                layout="vertical"
                margin={{ top: 6, right: 20, left: 20, bottom: 0 }}
              >
                <CartesianGrid stroke={gridColor} strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  tickFormatter={(v: number) => `+${v}%`}
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  tick={{ fill: categoryTickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={90}
                />
                <Tooltip
                  cursor={{ fill: isDark ? 'rgba(59,130,246,0.08)' : 'rgba(37,99,235,0.06)' }}
                  contentStyle={tooltipStyle}
                  formatter={(v: unknown) => [`+${Number(v).toFixed(1)}%`, '24h Return']}
                />
                <Bar dataKey="change24h" radius={[0, 6, 6, 0]} maxBarSize={20}>
                  {categories.map((cat) => (
                    <Cell key={cat.category} fill={cat.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Row 3: Cross-Chain Network Comparison */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none overflow-hidden">
        <div className="px-5 py-4 border-b border-[var(--border-hairline)]">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            Network Comparison
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Click a chain row to filter global dashboard telemetry
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5 font-medium">Network</th>
                <th className="py-3 px-4 font-medium text-right">TVL</th>
                <th className="py-3 px-4 font-medium text-right">24h Volume</th>
                <th className="py-3 px-4 font-medium text-right">24h Transactions</th>
                <th className="py-3 px-4 font-medium text-right">Txn Growth</th>
                <th className="py-3 px-5 font-medium text-right">Active Addresses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {networkStats.map((net) => (
                <tr
                  key={net.id}
                  onClick={() => setNetwork(net.id)}
                  className="hover:bg-[var(--bg-hover)] cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2.5">
                      <NetworkGlyph network={net.id} className="w-4 h-4" />
                      <span className="font-semibold text-slate-900 dark:text-white">{net.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatCompactUsd(net.tvl, settings.currency)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                    {formatCompactUsd(net.volume24h, settings.currency)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                    {formatCompactNumber(net.txns24h)}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <PriceChange value={net.txnsDeltaPct} />
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    {formatCompactNumber(net.activeAddresses)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
