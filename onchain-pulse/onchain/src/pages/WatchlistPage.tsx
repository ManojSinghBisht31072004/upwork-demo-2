import { Plus, RotateCcw, Search, Star, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PriceChange } from '@/components/common/PriceChange';
import { DemoDataNotice, EmptyState } from '@/components/common/StateViews';
import { NetworkLabel, TokenIcon } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import { tokenService } from '@/services/tokenService';
import { watchlistService } from '@/services/watchlistService';
import type { TimeRange } from '@/types/market';
import { formatCompactUsd, formatPrice } from '@/utils/formatters';

const COMPARE_COLORS = ['#38BDF8', '#10B981', '#F59E0B', '#A855F7', '#F43F5E'];
const COMPARE_RANGES: TimeRange[] = ['24H', '7D', '30D', '90D'];

type SortField = 'marketCap' | 'price' | 'change24h' | 'volume24h' | 'name';

export function WatchlistPage() {
  const {
    watchlistIds,
    toggleWatchlist,
    removeFromWatchlist,
    resetWatchlist,
    settings,
    theme,
  } = useMarket();
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortField>('marketCap');
  const [sortDesc, setSortDesc] = useState(true);
  const [compareRange, setCompareRange] = useState<TimeRange>('7D');
  const [compareIds, setCompareIds] = useState<string[]>(() => watchlistIds.slice(0, 3));
  const [addTokenId, setAddTokenId] = useState('');

  const allTokens = useMemo(() => tokenService.getAllTokens('all').data, []);
  const savedTokens = useMemo(
    () => watchlistService.getWatchlistTokens(watchlistIds).data,
    [watchlistIds],
  );

  const availableToAdd = useMemo(
    () => allTokens.filter((t) => !watchlistIds.includes(t.id)),
    [allTokens, watchlistIds],
  );

  const visibleTokens = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = savedTokens.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.symbol.toLowerCase().includes(q),
    );
    list.sort((a, b) => {
      if (sortBy === 'name') {
        return sortDesc ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name);
      }
      const diff = a[sortBy] - b[sortBy];
      return sortDesc ? -diff : diff;
    });
    return list;
  }, [savedTokens, search, sortBy, sortDesc]);

  const compareTokens = useMemo(() => {
    const valid = savedTokens.filter((t) => compareIds.includes(t.id));
    return valid.length > 0 ? valid.slice(0, 5) : savedTokens.slice(0, 3);
  }, [savedTokens, compareIds]);

  const comparisonData = useMemo(
    () => watchlistService.getComparisonSeries(compareTokens, compareRange),
    [compareTokens, compareRange],
  );

  const toggleCompareToken = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 5) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const combinedMcap = savedTokens.reduce((acc, t) => acc + t.marketCap, 0);
  const avg24h =
    savedTokens.length > 0
      ? savedTokens.reduce((acc, t) => acc + t.change24h, 0) / savedTokens.length
      : 0;
  const bestToken = [...savedTokens].sort((a, b) => b.change24h - a.change24h)[0];

  const handleQuickAdd = () => {
    if (!addTokenId) return;
    toggleWatchlist(addTokenId);
    setAddTokenId('');
  };

  const chartColors = isDark
    ? COMPARE_COLORS
    : ['#2563EB', '#059669', '#D97706', '#7C3AED', '#E11D48'];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Watchlist & Token Comparison
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Saved tokens persisted locally in browser storage with normalized multi-asset performance comparison
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <DemoDataNotice compact />
          <button
            type="button"
            onClick={resetWatchlist}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-blue-500 text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Saved Tokens</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {savedTokens.length}
          </div>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Combined Market Cap</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {formatCompactUsd(combinedMcap, settings.currency)}
          </div>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Watchlist Avg 24h</div>
          <div className="text-2xl font-bold mt-1">
            <PriceChange value={avg24h} />
          </div>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Top 24h Performer</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {bestToken ? bestToken.symbol : '—'}
            </span>
            {bestToken && <PriceChange value={bestToken.change24h} className="text-sm" />}
          </div>
        </div>
      </div>

      {/* Controls: Add Token, Search, Sort */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search watchlist..."
              className="h-9 pl-8 pr-3 w-48 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            aria-label="Sort watchlist"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortField)}
            className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="marketCap">Sort: Market Cap</option>
            <option value="change24h">Sort: 24h Change</option>
            <option value="volume24h">Sort: 24h Volume</option>
            <option value="price">Sort: Price</option>
            <option value="name">Sort: Name</option>
          </select>

          <button
            type="button"
            onClick={() => setSortDesc((v) => !v)}
            className="h-9 px-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
          >
            {sortDesc ? 'Descending' : 'Ascending'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Add token to watchlist"
            value={addTokenId}
            onChange={(e) => setAddTokenId(e.target.value)}
            className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="">Select token to add...</option>
            {availableToAdd.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.symbol})
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!addTokenId}
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-xs font-semibold text-white whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {savedTokens.length === 0 ? (
        <EmptyState
          title="Your watchlist is empty"
          description="Add tokens from the selector above or star assets inside the Token Screener to track and compare them here."
          actionLabel="Explore Token Screener"
          onAction={() => navigate('/screener')}
          icon={<Star className="w-5 h-5" />}
        />
      ) : (
        <>
          {/* Watchlist Table */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-3 font-medium">Compare</th>
                    <th className="py-3 px-3 font-medium">Token</th>
                    <th className="py-3 px-3 font-medium">Network</th>
                    <th className="py-3 px-3 font-medium text-right">Price</th>
                    <th className="py-3 px-3 font-medium text-right">24h Change</th>
                    <th className="py-3 px-3 font-medium text-right">7d Change</th>
                    <th className="py-3 px-3 font-medium text-right">Market Cap</th>
                    <th className="py-3 px-3 font-medium text-right">24h Volume</th>
                    <th className="py-3 px-3 font-medium text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {visibleTokens.map((t) => {
                    const checked = compareTokens.some((c) => c.id === t.id);
                    return (
                      <tr
                        key={t.id}
                        onClick={() => navigate(`/token/${t.id}`)}
                        className="hover:bg-[var(--bg-hover)] cursor-pointer transition-colors"
                      >
                        <td
                          className="py-3 px-3"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <input
                            type="checkbox"
                            aria-label={`Compare ${t.name}`}
                            checked={checked}
                            onChange={() => toggleCompareToken(t.id)}
                            className="accent-blue-600 dark:accent-cyan-400 w-3.5 h-3.5 cursor-pointer"
                          />
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2.5">
                            <TokenIcon symbol={t.symbol} accentColor={t.accentColor} size="sm" />
                            <div>
                              <div className="font-semibold text-slate-900 dark:text-white">
                                {t.name}
                              </div>
                              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                {t.symbol}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <NetworkLabel network={t.network} />
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                          {formatPrice(t.price, settings.currency)}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <PriceChange value={t.change24h} />
                        </td>
                        <td className="py-3 px-3 text-right">
                          <PriceChange value={t.change7d} />
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                          {formatCompactUsd(t.marketCap, settings.currency)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                          {formatCompactUsd(t.volume24h, settings.currency)}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFromWatchlist(t.id);
                            }}
                            aria-label={`Remove ${t.name} from watchlist`}
                            className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-[var(--bg-hover)]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Performance Comparison Chart */}
          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4 lg:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Normalized Performance Comparison (% Return)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Comparing {compareTokens.map((t) => t.symbol).join(' · ')} (toggle checkboxes above, max 5)
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                {COMPARE_RANGES.map((tr) => (
                  <button
                    key={tr}
                    type="button"
                    onClick={() => setCompareRange(tr)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                      compareRange === tr
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tr}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={comparisonData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid
                    stroke={isDark ? '#162442' : '#E2E8F0'}
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: isDark ? '#6D82A6' : '#64748B', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    minTickGap={24}
                  />
                  <YAxis
                    tickFormatter={(v: number) => `${v > 0 ? '+' : ''}${v}%`}
                    tick={{ fill: isDark ? '#6D82A6' : '#64748B', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={52}
                  />
                  <Tooltip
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
                    formatter={(val: unknown, name: unknown) => [
                      `${Number(val) > 0 ? '+' : ''}${Number(val).toFixed(2)}%`,
                      String(name),
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  {compareTokens.map((token, idx) => (
                    <Line
                      key={token.id}
                      type="monotone"
                      dataKey={token.symbol}
                      stroke={chartColors[idx % chartColors.length]}
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 4 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
