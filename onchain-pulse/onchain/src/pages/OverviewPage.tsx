import {
  ArrowRight,
  BarChart2,
  ChevronDown,
  ChevronUp,
  Coins,
  Globe,
  TrendingUp,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { MarketCapTrendChart } from '@/components/charts/MarketCapTrendChart';
import { SentimentGauge } from '@/components/charts/SentimentGauge';
import { SparklineChart } from '@/components/charts/SparklineChart';
import { TradingVolumeChart } from '@/components/charts/TradingVolumeChart';
import { PriceChange } from '@/components/common/PriceChange';
import { SectionHeaderWithTabs } from '@/components/common/SectionTabs';
import { DemoDataNotice } from '@/components/common/StateViews';
import { NetworkGlyph, NetworkLabel, TokenIcon } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import { marketService } from '@/services/marketService';
import { tokenService } from '@/services/tokenService';
import type { NetworkId } from '@/types/market';
import { formatCompactNumber, formatCompactUsd, formatPrice } from '@/utils/formatters';

type MoversTab = 'trending' | 'gainers' | 'losers' | 'recent';

const OVERVIEW_TABS = [
  { label: 'Summary', to: '/', end: true },
  { label: 'Deep Analytics', to: '/analytics' },
];

export function OverviewPage() {
  const { network, setNetwork, timeRange, settings, theme } = useMarket();
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const [moversTab, setMoversTab] = useState<MoversTab>('trending');
  const [breakdownOpen, setBreakdownOpen] = useState(false);

  const overview = useMemo(() => marketService.getOverviewMetrics(network).data, [network]);
  const trendSeries = useMemo(
    () => marketService.getMarketTrendSeries(timeRange, network).data,
    [timeRange, network],
  );

  const trending = useMemo(
    () => tokenService.getTrendingTokens('volume', network).data.slice(0, 6),
    [network],
  );
  const gainers = useMemo(() => tokenService.getTopGainers(network, 6).data, [network]);
  const losers = useMemo(() => tokenService.getTopLosers(network, 6).data, [network]);
  const recentlyAdded = useMemo(
    () => tokenService.getRecentlyAddedTokens(network, 6).data,
    [network],
  );
  const categories = useMemo(
    () => marketService.getCategoryPerformance(network).data.slice(0, 5),
    [network],
  );
  const networkStats = useMemo(() => marketService.getNetworkStats().data, []);

  const activeRows =
    moversTab === 'trending'
      ? trending
      : moversTab === 'gainers'
        ? gainers
        : moversTab === 'losers'
          ? losers
          : recentlyAdded;

  return (
    <div className="space-y-6">
      {/* Section Header + Horizontal Tabs */}
      <SectionHeaderWithTabs
        title="Market Overview"
        subtitle={`Multi-chain liquidity and valuation · ${network === 'all' ? 'All Networks' : network.toUpperCase()} · ${timeRange}`}
        tabs={OVERVIEW_TABS}
        rightSlot={<DemoDataNotice compact />}
      />

      {/* 4 Primary KPI Cards */}
      <section aria-label="Primary market metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Total Market Cap */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Globe className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <span>Total Market Cap</span>
            </div>
            <div className="flex items-baseline gap-2.5 mt-2">
              <span className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                {formatCompactUsd(overview.totalMarketCap, settings.currency)}
              </span>
              <PriceChange value={overview.marketCapChange24h} className="text-xs" />
            </div>
          </div>
          <SparklineChart
            id="mcap"
            data={overview.marketCapSparkline}
            color={isDark ? '#38BDF8' : '#0284C7'}
          />
        </div>

        {/* 24h Trading Volume */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <BarChart2 className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
              <span>24h Volume</span>
            </div>
            <div className="flex items-baseline gap-2.5 mt-2">
              <span className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                {formatCompactUsd(overview.volume24h, settings.currency)}
              </span>
              <PriceChange value={overview.volumeChange24h} className="text-xs" />
            </div>
          </div>
          <SparklineChart
            id="vol"
            data={overview.volumeSparkline}
            color={isDark ? '#A78BFA' : '#7C3AED'}
          />
        </div>

        {/* BTC Dominance */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Coins className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>BTC Dominance</span>
            </div>
            <div className="flex items-baseline gap-2.5 mt-2">
              <span className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                {overview.btcDominance.toFixed(1)}%
              </span>
              <PriceChange value={overview.btcDominanceChange} className="text-xs" />
            </div>
          </div>
          <SparklineChart
            id="btcdom"
            data={overview.btcDomSparkline}
            color={isDark ? '#F59E0B' : '#D97706'}
          />
        </div>

        {/* Market Sentiment */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Market Sentiment</span>
            <span className="font-mono text-[11px] text-slate-500">
              {overview.gainersCount.toLocaleString('en-US')} up / {overview.losersCount.toLocaleString('en-US')} down
            </span>
          </div>
          <SentimentGauge score={overview.sentimentScore} label={overview.sentimentLabel} />
        </div>
      </section>

      {/* 2 Clean Charts (Controlled by Global Top Bar Time Range) */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Total Market Cap Trend
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300">
              <span>{formatCompactUsd(overview.totalMarketCap, settings.currency)}</span>
              <PriceChange value={overview.marketCapChange24h} className="text-[11px]" />
            </div>
          </div>
          <MarketCapTrendChart data={trendSeries} />
        </div>

        <div className="xl:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Trading Volume
              </h2>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300">
              {formatCompactUsd(overview.volume24h, settings.currency)} ({timeRange})
            </span>
          </div>
          <TradingVolumeChart data={trendSeries} />
        </div>
      </section>

      {/* Tabbed Secondary Movers Table */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'trending', label: 'Trending' },
                { id: 'gainers', label: 'Top Gainers' },
                { id: 'losers', label: 'Top Losers' },
                { id: 'recent', label: 'Recently Added' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMoversTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  moversTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-[var(--bg-hover)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            to={moversTab === 'trending' ? '/trending' : '/screener'}
            className="inline-flex items-center gap-1 text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:text-cyan-800 dark:hover:text-cyan-300 whitespace-nowrap"
          >
            <span>Open Full Markets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] text-slate-500 dark:text-slate-400">
                <th className="py-2.5 px-5 font-medium">Token</th>
                <th className="py-2.5 px-4 font-medium">Network</th>
                <th className="py-2.5 px-4 font-medium text-right">Price</th>
                <th className="py-2.5 px-4 font-medium text-right">24h Change</th>
                <th className="py-2.5 px-4 font-medium text-right">24h Volume</th>
                <th className="py-2.5 px-5 font-medium text-right">Market Cap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {activeRows.map((token) => (
                <tr
                  key={token.id}
                  onClick={() => navigate(`/token/${token.id}`)}
                  className="hover:bg-[var(--bg-hover)] cursor-pointer transition-colors"
                >
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-2.5">
                      <TokenIcon symbol={token.symbol} accentColor={token.accentColor} size="sm" />
                      <div>
                        <span className="font-medium text-slate-900 dark:text-white">{token.name}</span>
                        <span className="ml-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {token.symbol}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <NetworkLabel network={token.network} />
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatPrice(token.price, settings.currency)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <PriceChange value={token.change24h} />
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    {formatCompactUsd(token.volume24h, settings.currency)}
                  </td>
                  <td className="py-3 px-5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                    {formatCompactUsd(token.marketCap, settings.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Collapsible Network & Category Breakdown */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none overflow-hidden">
        <button
          type="button"
          onClick={() => setBreakdownOpen((v) => !v)}
          className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-[var(--bg-hover)] transition-colors"
        >
          <div>
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Network & Category Breakdown
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Chain transaction throughput and 24h sector returns
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-cyan-700 dark:text-cyan-400 font-medium">
            <span>{breakdownOpen ? 'Hide' : 'Show'}</span>
            {breakdownOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        {breakdownOpen && (
          <div className="p-5 pt-4 border-t border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {networkStats.map((net) => {
                const active = network === net.id;
                return (
                  <button
                    key={net.id}
                    type="button"
                    onClick={() => setNetwork(active ? 'all' : (net.id as NetworkId))}
                    className={`rounded-lg border p-3.5 text-center transition-colors ${
                      active
                        ? 'border-blue-500 bg-[var(--bg-active-nav)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex justify-center mb-1.5">
                      <NetworkGlyph network={net.id} className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300">{net.name}</div>
                    <div className="font-mono tabular-nums text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {formatCompactNumber(net.txns24h)}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Txns <PriceChange value={net.txnsDeltaPct} className="text-[10px]" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 h-[145px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categories} margin={{ top: 10, right: 8, left: 8, bottom: 0 }}>
                  <XAxis
                    dataKey="category"
                    tick={{ fill: isDark ? '#94A3B8' : '#475569', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: isDark ? 'rgba(59,130,246,0.08)' : 'rgba(37,99,235,0.06)' }}
                    contentStyle={
                      isDark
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
                          }
                    }
                    formatter={(v: unknown) => [`+${Number(v).toFixed(1)}%`, '24h Return']}
                  />
                  <Bar dataKey="change24h" radius={[6, 6, 0, 0]} maxBarSize={36}>
                    {categories.map((cat) => (
                      <Cell key={cat.category} fill={cat.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
