import { ArrowDownUp, Flame, Search, Star, TrendingUp, Users, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PriceChange } from '@/components/common/PriceChange';
import { SectionHeaderWithTabs } from '@/components/common/SectionTabs';
import { DemoDataNotice, EmptyState } from '@/components/common/StateViews';
import { NetworkLabel, TokenIcon } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import { tokenService, type TrendingTab } from '@/services/tokenService';
import type { NetworkFilter } from '@/types/market';
import { formatCompactNumber, formatCompactUsd, formatPrice } from '@/utils/formatters';

const MARKETS_TABS = [
  { label: 'All Tokens', to: '/screener' },
  { label: 'Trending', to: '/trending' },
  { label: 'New Pairs', to: '/new-pairs' },
];

const TABS: Array<{ id: TrendingTab; label: string; icon: typeof Flame }> = [
  { id: 'volume', label: 'Volume', icon: Flame },
  { id: 'price', label: 'Price Change', icon: TrendingUp },
  { id: 'txns', label: 'Transactions', icon: Zap },
  { id: 'holders', label: 'Holder Growth', icon: Users },
];

export function TrendingTokensPage() {
  const { network, isWatchlisted, toggleWatchlist, settings } = useMarket();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<TrendingTab>('volume');
  const [localNetwork, setLocalNetwork] = useState<NetworkFilter>(network);
  const [query, setQuery] = useState('');
  const [ascending, setAscending] = useState(false);

  const tokens = useMemo(() => {
    const base = tokenService.getTrendingTokens(activeTab, localNetwork).data;
    const filtered = query.trim()
      ? base.filter(
          (t) =>
            t.name.toLowerCase().includes(query.toLowerCase()) ||
            t.symbol.toLowerCase().includes(query.toLowerCase()),
        )
      : base;
    return ascending ? [...filtered].reverse() : filtered;
  }, [activeTab, localNetwork, query, ascending]);

  return (
    <div className="space-y-6">
      <SectionHeaderWithTabs
        title="Markets"
        subtitle="Momentum discovery ranked by volume, price acceleration, transaction activity, and holder growth"
        tabs={MARKETS_TABS}
        rightSlot={<DemoDataNotice compact />}
      />

      {/* Mode Tabs + Filters */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter symbol..."
              className="h-9 pl-8 pr-3 w-44 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            aria-label="Filter trending tokens by network"
            value={localNetwork}
            onChange={(e) => setLocalNetwork(e.target.value as NetworkFilter)}
            className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Networks</option>
            <option value="ethereum">Ethereum</option>
            <option value="solana">Solana</option>
            <option value="base">Base</option>
            <option value="bsc">BNB Chain</option>
          </select>

          <button
            type="button"
            onClick={() => setAscending((v) => !v)}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] hover:border-blue-500 text-xs text-slate-700 dark:text-slate-200 whitespace-nowrap"
          >
            <ArrowDownUp className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>{ascending ? 'Lowest First' : 'Highest First'}</span>
          </button>
        </div>
      </div>

      {tokens.length === 0 ? (
        <EmptyState
          title="No trending tokens match this filter"
          description="Clear your symbol search or switch back to All Networks."
          actionLabel="Reset Filters"
          onAction={() => {
            setQuery('');
            setLocalNetwork('all');
          }}
        />
      ) : (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 font-medium w-8"></th>
                  <th className="py-3 px-4 font-medium">Token</th>
                  <th className="py-3 px-4 font-medium text-right">Price</th>
                  <th className="py-3 px-4 font-medium text-right">24h Change</th>
                  <th className="py-3 px-4 font-medium text-right">24h Volume</th>
                  <th className="py-3 px-4 font-medium text-right">
                    {activeTab === 'holders' ? 'Holder Growth' : '24h Txns'}
                  </th>
                  <th className="py-3 px-4 font-medium">Network</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {tokens.map((t, idx) => {
                  const saved = isWatchlisted(t.id);
                  return (
                    <tr
                      key={t.id}
                      onClick={() => navigate(`/token/${t.id}`)}
                      className="hover:bg-[var(--bg-hover)] cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWatchlist(t.id);
                          }}
                          aria-label={`Toggle watchlist for ${t.name}`}
                          className={
                            saved
                              ? 'text-amber-500 dark:text-amber-400'
                              : 'text-slate-400 dark:text-slate-500 hover:text-slate-800 dark:hover:text-white'
                          }
                        >
                          <Star className={`w-4 h-4 ${saved ? 'fill-amber-400' : ''}`} />
                        </button>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] text-slate-500 w-5">
                            {idx + 1}
                          </span>
                          <TokenIcon symbol={t.symbol} accentColor={t.accentColor} size="sm" />
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">{t.name}</div>
                            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                              {t.symbol}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                        {formatPrice(t.price, settings.currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <PriceChange value={t.change24h} />
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                        {formatCompactUsd(t.volume24h, settings.currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {activeTab === 'holders' ? (
                          <PriceChange value={t.holderGrowth24h} />
                        ) : (
                          formatCompactNumber(t.txns24h)
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <NetworkLabel network={t.network} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
