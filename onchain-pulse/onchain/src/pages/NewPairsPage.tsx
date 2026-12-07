import { ArrowDown, ArrowUp, ArrowUpDown, ExternalLink, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PriceChange } from '@/components/common/PriceChange';
import { SectionHeaderWithTabs } from '@/components/common/SectionTabs';
import { DemoDataNotice, EmptyState } from '@/components/common/StateViews';
import { NetworkLabel, TokenIcon } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import { tokenService } from '@/services/tokenService';
import type { NetworkFilter, TokenPair } from '@/types/market';
import { formatCompactNumber, formatCompactUsd, formatPrice, truncateAddress } from '@/utils/formatters';

const MARKETS_TABS = [
  { label: 'All Tokens', to: '/screener' },
  { label: 'Trending', to: '/trending' },
  { label: 'New Pairs', to: '/new-pairs' },
];

type PairSortKey = 'ageMinutes' | 'currentLiquidity' | 'volume24h' | 'priceChange24h';

export function NewPairsPage() {
  const { network, settings } = useMarket();
  const navigate = useNavigate();

  const [localNetwork, setLocalNetwork] = useState<NetworkFilter>(network);
  const [search, setSearch] = useState('');
  const [ageWindow, setAgeWindow] = useState<'all' | '24h' | '7d'>('all');
  const [minLiq, setMinLiq] = useState<number>(0);
  const [sortKey, setSortKey] = useState<PairSortKey>('ageMinutes');
  const [sortDesc, setSortDesc] = useState(false);
  const [selectedPair, setSelectedPair] = useState<TokenPair | null>(null);

  const rawPairs = useMemo(() => tokenService.getNewPairs('all').data, []);

  const filteredPairs = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = rawPairs.filter((p) => {
      if (localNetwork !== 'all' && p.network !== localNetwork) return false;
      if (
        q &&
        !p.pairLabel.toLowerCase().includes(q) &&
        !p.baseName.toLowerCase().includes(q) &&
        !p.dex.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (ageWindow === '24h' && p.ageMinutes > 1440) return false;
      if (ageWindow === '7d' && p.ageMinutes > 10080) return false;
      if (minLiq > 0 && p.currentLiquidity < minLiq) return false;
      return true;
    });

    list.sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDesc ? -diff : diff;
    });

    return list;
  }, [rawPairs, localNetwork, search, ageWindow, minLiq, sortKey, sortDesc]);

  const handleSort = (key: PairSortKey) => {
    if (sortKey === key) {
      setSortDesc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortDesc(key !== 'ageMinutes');
    }
  };

  const renderSortIcon = (key: PairSortKey) => {
    if (sortKey !== key) return <ArrowUpDown className="w-3 h-3 opacity-40" />;
    return sortDesc ? (
      <ArrowDown className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
    ) : (
      <ArrowUp className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeaderWithTabs
        title="Markets"
        subtitle="Newly deployed DEX liquidity pairs tracking age, liquidity expansion, and 24h swap volume"
        tabs={MARKETS_TABS}
        rightSlot={<DemoDataNotice compact />}
      />

      {/* Filters */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pair or DEX..."
            className="w-full h-9 pl-8 pr-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          aria-label="Filter pairs by network"
          value={localNetwork}
          onChange={(e) => setLocalNetwork(e.target.value as NetworkFilter)}
          className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
        >
          <option value="all">Network: All</option>
          <option value="ethereum">Ethereum</option>
          <option value="solana">Solana</option>
          <option value="base">Base</option>
          <option value="bsc">BNB Chain</option>
        </select>

        <select
          aria-label="Filter pairs by age"
          value={ageWindow}
          onChange={(e) => setAgeWindow(e.target.value as 'all' | '24h' | '7d')}
          className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
        >
          <option value="all">Pair Age: All</option>
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
        </select>

        <select
          aria-label="Filter pairs by minimum liquidity"
          value={minLiq}
          onChange={(e) => setMinLiq(Number(e.target.value))}
          className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
        >
          <option value={0}>Liquidity: Any</option>
          <option value={500000}>&gt; $500K Liquidity</option>
          <option value={1000000}>&gt; $1M Liquidity</option>
          <option value={2000000}>&gt; $2M Liquidity</option>
        </select>
      </div>

      {filteredPairs.length === 0 ? (
        <EmptyState
          title="No new pairs match these filters"
          description="Widen your pair age or liquidity filter to view recently launched pools."
          actionLabel="Reset Pair Filters"
          onAction={() => {
            setSearch('');
            setLocalNetwork('all');
            setAgeWindow('all');
            setMinLiq(0);
          }}
        />
      ) : (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 font-medium">Pair / DEX</th>
                  <th className="py-3 px-4 font-medium text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('ageMinutes')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
                    >
                      <span>Age</span>
                      {renderSortIcon('ageMinutes')}
                    </button>
                  </th>
                  <th className="py-3 px-4 font-medium text-right">Price</th>
                  <th className="py-3 px-4 font-medium text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('priceChange24h')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
                    >
                      <span>24h %</span>
                      {renderSortIcon('priceChange24h')}
                    </button>
                  </th>
                  <th className="py-3 px-4 font-medium text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('currentLiquidity')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
                    >
                      <span>Liquidity</span>
                      {renderSortIcon('currentLiquidity')}
                    </button>
                  </th>
                  <th className="py-3 px-4 font-medium text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('volume24h')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
                    >
                      <span>24h Volume</span>
                      {renderSortIcon('volume24h')}
                    </button>
                  </th>
                  <th className="py-3 px-4 font-medium">Network</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {filteredPairs.map((pair) => {
                  const liqGrowth =
                    ((pair.currentLiquidity - pair.initialLiquidity) / pair.initialLiquidity) * 100;
                  return (
                    <tr
                      key={pair.id}
                      onClick={() => setSelectedPair(pair)}
                      className="hover:bg-[var(--bg-hover)] cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <TokenIcon symbol={pair.baseSymbol} size="sm" />
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {pair.pairLabel}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              {pair.baseName} · {pair.dex}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-cyan-700 dark:text-cyan-400">
                        {pair.ageLabel}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                        {formatPrice(pair.priceUsd, settings.currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <PriceChange value={pair.priceChange24h} />
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                        <span className="text-slate-900 dark:text-white">
                          {formatCompactUsd(pair.currentLiquidity, settings.currency)}
                        </span>
                        <span className="ml-1.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                          +{liqGrowth.toFixed(0)}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                        {formatCompactUsd(pair.volume24h, settings.currency)}
                      </td>
                      <td className="py-3.5 px-4">
                        <NetworkLabel network={pair.network} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pair Details Modal */}
      {selectedPair && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <TokenIcon symbol={selectedPair.baseSymbol} size="sm" />
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {selectedPair.pairLabel}
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {selectedPair.dex} · Age {selectedPair.ageLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPair(null)}
                aria-label="Close pair details"
                className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-[var(--bg-hover)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
                  <div className="text-slate-500 dark:text-slate-400">Initial Liquidity</div>
                  <div className="font-mono text-base font-bold text-slate-800 dark:text-slate-200 mt-1">
                    {formatCompactUsd(selectedPair.initialLiquidity, settings.currency)}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
                  <div className="text-slate-500 dark:text-slate-400">Current Liquidity</div>
                  <div className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                    {formatCompactUsd(selectedPair.currentLiquidity, settings.currency)}
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[var(--border-hairline)]">
                {[
                  { label: 'Network', value: selectedPair.network.toUpperCase() },
                  {
                    label: 'Spot Price',
                    value: formatPrice(selectedPair.priceUsd, settings.currency),
                  },
                  {
                    label: '24h Volume',
                    value: formatCompactUsd(selectedPair.volume24h, settings.currency),
                  },
                  {
                    label: 'Buys / Sells (24h)',
                    value: `${formatCompactNumber(selectedPair.buys24h)} / ${formatCompactNumber(selectedPair.sells24h)}`,
                  },
                  { label: 'Holders', value: formatCompactNumber(selectedPair.holders) },
                  {
                    label: 'Pool Address',
                    value: truncateAddress(selectedPair.pairAddress, 8, 6),
                  },
                  {
                    label: 'Token Address',
                    value: truncateAddress(selectedPair.tokenAddress, 8, 6),
                  },
                ].map((row) => (
                  <div key={row.label} className="py-2 flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">{row.label}</span>
                    <span className="font-mono text-slate-900 dark:text-slate-100">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedPair(null)}
                className="px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              >
                Close
              </button>
              {selectedPair.baseTokenId && (
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedPair.baseTokenId;
                    setSelectedPair(null);
                    navigate(`/token/${target}`);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
                >
                  <span>Open Token Research</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
