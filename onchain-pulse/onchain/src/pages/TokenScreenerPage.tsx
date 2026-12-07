import {
  columnVisibilityFeature,
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  rowPaginationFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
  type PaginationState,
  type SortingState,
} from '@tanstack/react-table';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BookmarkPlus,
  ChevronLeft,
  ChevronRight,
  Columns3,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PriceChange } from '@/components/common/PriceChange';
import { SectionHeaderWithTabs } from '@/components/common/SectionTabs';
import { DemoDataNotice, EmptyState } from '@/components/common/StateViews';
import { NetworkLabel, TokenIcon } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import {
  BUILT_IN_PRESETS,
  DEFAULT_SCREENER_FILTERS,
  screenerService,
} from '@/services/screenerService';
import { tokenService } from '@/services/tokenService';
import type {
  AgeFilter,
  ChangeFilter,
  FilterPreset,
  LiquidityFilter,
  MarketCapFilter,
  NetworkFilter,
  ScreenerFilters,
  Token,
  TokenCategory,
  VolumeFilter,
} from '@/types/market';
import { formatCompactNumber, formatCompactUsd, formatPrice } from '@/utils/formatters';

const MARKETS_TABS = [
  { label: 'All Tokens', to: '/screener' },
  { label: 'Trending', to: '/trending' },
  { label: 'New Pairs', to: '/new-pairs' },
];

const screenerFeatures = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  columnVisibilityFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns,
});

const columnHelper = createColumnHelper<typeof screenerFeatures, Token>();

const DEFAULT_VISIBLE_COLUMNS: Record<string, boolean> = {
  fdv: false,
  liquidity: false,
  txns24h: false,
  holders: false,
  age: false,
};

export function TokenScreenerPage() {
  const { network, isWatchlisted, toggleWatchlist, settings } = useMarket();
  const navigate = useNavigate();

  const [filters, setFilters] = useState<ScreenerFilters>(() => ({
    ...DEFAULT_SCREENER_FILTERS,
    network,
  }));

  useEffect(() => {
    setFilters((prev) => ({ ...prev, network }));
  }, [network]);

  const [sorting, setSorting] = useState<SortingState>([{ id: 'marketCap', desc: true }]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>(
    DEFAULT_VISIBLE_COLUMNS,
  );
  const [columnsMenuOpen, setColumnsMenuOpen] = useState(false);
  const [moreFiltersOpen, setMoreFiltersOpen] = useState(false);

  const [customPresets, setCustomPresets] = useState<FilterPreset[]>(() =>
    screenerService.loadCustomPresets(),
  );
  const [savingPreset, setSavingPreset] = useState(false);
  const [presetName, setPresetName] = useState('');

  const allTokens = useMemo(() => tokenService.getAllTokens('all').data, []);
  const filteredTokens = useMemo(
    () => screenerService.filterTokens(allTokens, filters).data,
    [allTokens, filters],
  );

  useEffect(() => {
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, [filters]);

  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.display({
          id: 'watchlist',
          header: () => <span className="sr-only">Watchlist</span>,
          cell: ({ row }) => {
            const saved = isWatchlisted(row.original.id);
            return (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWatchlist(row.original.id);
                }}
                aria-label={
                  saved
                    ? `Remove ${row.original.name} from watchlist`
                    : `Add ${row.original.name} to watchlist`
                }
                className={`p-1 rounded-md transition-colors ${
                  saved
                    ? 'text-amber-500 dark:text-amber-400 hover:text-amber-600 dark:hover:text-amber-300'
                    : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                <Star className={`w-4 h-4 ${saved ? 'fill-amber-400' : ''}`} />
              </button>
            );
          },
          enableHiding: false,
        }),
        columnHelper.accessor('name', {
          id: 'token',
          header: 'Token',
          cell: ({ row }) => {
            const t = row.original;
            return (
              <div className="flex items-center gap-2.5 min-w-[160px]">
                <TokenIcon symbol={t.symbol} accentColor={t.accentColor} size="sm" />
                <div className="min-w-0">
                  <div className="font-medium text-slate-900 dark:text-white truncate">{t.name}</div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {t.symbol} · {t.category}
                  </div>
                </div>
              </div>
            );
          },
          enableHiding: false,
        }),
        columnHelper.accessor('price', {
          id: 'price',
          header: 'Price',
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums text-slate-900 dark:text-white">
              {formatPrice(getValue(), settings.currency)}
            </span>
          ),
        }),
        columnHelper.accessor('change24h', {
          id: 'change24h',
          header: '24h Change',
          cell: ({ getValue }) => <PriceChange value={getValue()} />,
        }),
        columnHelper.accessor('marketCap', {
          id: 'marketCap',
          header: 'Market Cap',
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
              {formatCompactUsd(getValue(), settings.currency)}
            </span>
          ),
        }),
        columnHelper.accessor('fdv', {
          id: 'fdv',
          header: 'FDV',
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {formatCompactUsd(getValue(), settings.currency)}
            </span>
          ),
        }),
        columnHelper.accessor('volume24h', {
          id: 'volume24h',
          header: 'Volume 24h',
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
              {formatCompactUsd(getValue(), settings.currency)}
            </span>
          ),
        }),
        columnHelper.accessor('liquidity', {
          id: 'liquidity',
          header: 'Liquidity',
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
              {formatCompactUsd(getValue(), settings.currency)}
            </span>
          ),
        }),
        columnHelper.accessor('txns24h', {
          id: 'txns24h',
          header: 'Transactions',
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {formatCompactNumber(getValue())}
            </span>
          ),
        }),
        columnHelper.accessor('holders', {
          id: 'holders',
          header: 'Holders',
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {formatCompactNumber(getValue())}
            </span>
          ),
        }),
        columnHelper.accessor('ageDays', {
          id: 'age',
          header: 'Age',
          cell: ({ row }) => (
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {row.original.ageLabel}
            </span>
          ),
        }),
        columnHelper.accessor('network', {
          id: 'network',
          header: 'Network',
          cell: ({ getValue }) => <NetworkLabel network={getValue()} />,
        }),
      ]),
    [isWatchlisted, toggleWatchlist, settings.currency],
  );

  const table = useTable<
    typeof screenerFeatures,
    Token,
    {
      sorting: SortingState;
      pagination: PaginationState;
      columnVisibility: Record<string, boolean>;
    }
  >(
    {
      features: screenerFeatures,
      columns,
      data: filteredTokens,
      state: {
        sorting,
        pagination,
        columnVisibility,
      },
      onSortingChange: setSorting,
      onPaginationChange: setPagination,
      onColumnVisibilityChange: setColumnVisibility,
    },
    (state) => ({
      sorting: state.sorting,
      pagination: state.pagination,
      columnVisibility: state.columnVisibility,
    }),
  );

  const allPresets = [...BUILT_IN_PRESETS, ...customPresets];

  const handleSavePreset = () => {
    if (!presetName.trim()) return;
    const updated = screenerService.saveCustomPreset(presetName, filters);
    setCustomPresets(updated);
    setPresetName('');
    setSavingPreset(false);
  };

  const resetAllFilters = () => {
    setFilters({ ...DEFAULT_SCREENER_FILTERS });
  };

  const activeAdvancedCount = [
    filters.marketCap !== 'all',
    filters.volume !== 'all',
    filters.liquidity !== 'all',
    filters.change24h !== 'all',
    filters.age !== 'all',
  ].filter(Boolean).length;

  const pageCount = Math.max(1, table.getPageCount());
  const currentPage = table.state.pagination.pageIndex + 1;

  return (
    <div className="space-y-6">
      <SectionHeaderWithTabs
        title="Markets"
        subtitle="Filter, sort, and compare tokens, trending momentum, and newly launched DEX pools"
        tabs={MARKETS_TABS}
        rightSlot={
          <div className="flex items-center gap-3">
            <DemoDataNotice compact />
            <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {filteredTokens.length} / {allTokens.length} tokens
            </span>
          </div>
        }
      />

      {/* Streamlined Filter Toolbar */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4 space-y-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
              placeholder="Search token name, symbol or address..."
              className="w-full h-9 pl-8 pr-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] focus:border-blue-500 focus:outline-none text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
          </div>

          {/* Network */}
          <select
            aria-label="Filter by network"
            value={filters.network}
            onChange={(e) => setFilters((f) => ({ ...f, network: e.target.value as NetworkFilter }))}
            className="h-9 px-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="all">Network: All</option>
            <option value="ethereum">Ethereum</option>
            <option value="solana">Solana</option>
            <option value="base">Base</option>
            <option value="bsc">BNB Chain</option>
          </select>

          {/* Category */}
          <select
            aria-label="Filter by category"
            value={filters.category}
            onChange={(e) =>
              setFilters((f) => ({ ...f, category: e.target.value as TokenCategory | 'all' }))
            }
            className="h-9 px-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="all">Category: All</option>
            <option value="Layer 1">Layer 1</option>
            <option value="DeFi">DeFi</option>
            <option value="Layer 2">Layer 2</option>
            <option value="Meme">Meme</option>
            <option value="AI & Compute">AI & Compute</option>
            <option value="Gaming">Gaming</option>
            <option value="Infra">Infra</option>
          </select>

          {/* More Filters Toggle */}
          <button
            type="button"
            onClick={() => setMoreFiltersOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-xs transition-colors whitespace-nowrap ${
              moreFiltersOpen || activeAdvancedCount > 0
                ? 'border-blue-500 bg-[var(--bg-active-nav)] text-blue-700 dark:text-white font-medium'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-slate-700 dark:text-slate-200 hover:border-[var(--border-strong)]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>
              Filters & Presets{activeAdvancedCount > 0 ? ` (${activeAdvancedCount})` : ''}
            </span>
          </button>

          {/* Column Visibility */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setColumnsMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] text-xs text-slate-700 dark:text-slate-200 whitespace-nowrap"
            >
              <Columns3 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Columns</span>
            </button>
            {columnsMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-48 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl p-2 z-40 space-y-1">
                {table
                  .getAllLeafColumns()
                  .filter((col) => col.getCanHide())
                  .map((col) => (
                    <label
                      key={col.id}
                      className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[var(--bg-hover)] text-xs text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={col.getIsVisible()}
                        onChange={col.getToggleVisibilityHandler()}
                        className="accent-blue-500"
                      />
                      <span>{String(col.columnDef.header)}</span>
                    </label>
                  ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Expandable Advanced Filters & Presets */}
        {moreFiltersOpen && (
          <div className="pt-3.5 border-t border-[var(--border-hairline)] space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              <select
                aria-label="Filter by market cap"
                value={filters.marketCap}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, marketCap: e.target.value as MarketCapFilter }))
                }
                className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="all">MCap: Any</option>
                <option value="micro">&lt; $100M</option>
                <option value="mid">$100M – $1B</option>
                <option value="large">$1B – $10B</option>
                <option value="mega">&gt; $10B</option>
              </select>

              <select
                aria-label="Filter by 24h volume"
                value={filters.volume}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, volume: e.target.value as VolumeFilter }))
                }
                className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="all">Volume: Any</option>
                <option value="1m">&gt; $1M</option>
                <option value="10m">&gt; $10M</option>
                <option value="100m">&gt; $100M</option>
                <option value="1b">&gt; $1B</option>
              </select>

              <select
                aria-label="Filter by liquidity"
                value={filters.liquidity}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, liquidity: e.target.value as LiquidityFilter }))
                }
                className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="all">Liquidity: Any</option>
                <option value="1m">&gt; $1M</option>
                <option value="10m">&gt; $10M</option>
                <option value="50m">&gt; $50M</option>
              </select>

              <select
                aria-label="Filter by 24h price change"
                value={filters.change24h}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, change24h: e.target.value as ChangeFilter }))
                }
                className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="all">24h %: Any</option>
                <option value="gainers">Gainers (&gt; 0%)</option>
                <option value="hot">Surge (&gt; +10%)</option>
                <option value="losers">Losers (&lt; 0%)</option>
                <option value="pullback">Pullback (&lt; -5%)</option>
              </select>

              <select
                aria-label="Filter by token age"
                value={filters.age}
                onChange={(e) => setFilters((f) => ({ ...f, age: e.target.value as AgeFilter }))}
                className="h-9 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="all">Age: Any</option>
                <option value="7d">&lt; 7 Days</option>
                <option value="30d">&lt; 30 Days</option>
                <option value="1y">&lt; 1 Year</option>
                <option value="mature">&gt; 1 Year</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">Presets:</span>
                {allPresets.map((preset) => (
                  <div key={preset.id} className="inline-flex items-center">
                    <button
                      type="button"
                      onClick={() => setFilters({ ...preset.filters })}
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] text-xs text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap"
                    >
                      {preset.name}
                    </button>
                    {!preset.isBuiltIn && (
                      <button
                        type="button"
                        aria-label={`Delete preset ${preset.name}`}
                        onClick={() =>
                          setCustomPresets(screenerService.deleteCustomPreset(preset.id))
                        }
                        className="ml-1 p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div>
                {savingPreset ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={presetName}
                      onChange={(e) => setPresetName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSavePreset();
                      }}
                      placeholder="Preset name..."
                      className="h-8 px-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={handleSavePreset}
                      className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-medium text-white"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setSavingPreset(false)}
                      className="h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSavingPreset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-xs font-medium text-cyan-700 dark:text-cyan-400 whitespace-nowrap"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" />
                    <span>Save Current Preset</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Screener Data Table */}
      {filteredTokens.length === 0 ? (
        <EmptyState
          title="No tokens match these screener filters"
          description="Relax one or more market cap, liquidity, age, or network thresholds to view matching tokens."
          actionLabel="Reset Screener Filters"
          onAction={resetAllFilters}
        />
      ) : (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr
                    key={headerGroup.id}
                    className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-medium text-slate-500 dark:text-slate-400"
                  >
                    {headerGroup.headers.map((header) => {
                      const canSort = header.column.getCanSort();
                      const sorted = header.column.getIsSorted();
                      const isNumeric = !['watchlist', 'token', 'network'].includes(header.column.id);
                      return (
                        <th
                          key={header.id}
                          className={`py-3 px-4 whitespace-nowrap ${
                            isNumeric ? 'text-right' : 'text-left'
                          }`}
                        >
                          {canSort ? (
                            <button
                              type="button"
                              onClick={header.column.getToggleSortingHandler()}
                              className={`inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors ${
                                sorted ? 'text-cyan-700 dark:text-cyan-400' : ''
                              }`}
                            >
                              <table.FlexRender header={header} />
                              {sorted === 'asc' ? (
                                <ArrowUp className="w-3 h-3" />
                              ) : sorted === 'desc' ? (
                                <ArrowDown className="w-3 h-3" />
                              ) : (
                                <ArrowUpDown className="w-3 h-3 opacity-40" />
                              )}
                            </button>
                          ) : (
                            <table.FlexRender header={header} />
                          )}
                        </th>
                      );
                    })}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)] text-xs">
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => navigate(`/token/${row.original.id}`)}
                    className="hover:bg-[var(--bg-hover)] cursor-pointer transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => {
                      const isNumeric = !['watchlist', 'token', 'network'].includes(cell.column.id);
                      return (
                        <td
                          key={cell.id}
                          className={`${settings.compactRows ? 'py-2' : 'py-3.5'} px-4 whitespace-nowrap ${
                            isNumeric ? 'text-right' : 'text-left'
                          }`}
                        >
                          <table.FlexRender cell={cell} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-4 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span>Rows per page:</span>
              <select
                aria-label="Rows per page"
                value={table.state.pagination.pageSize}
                onChange={(e) => table.setPageSize(Number(e.target.value))}
                className="h-7 px-2 rounded bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-slate-700 dark:text-slate-200 font-mono"
              >
                {[10, 20, 50].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono tabular-nums">
                Page {currentPage} of {pageCount}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={!table.getCanPreviousPage()}
                  onClick={() => table.previousPage()}
                  aria-label="Previous page"
                  className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-slate-700 dark:text-slate-200 hover:border-blue-500 disabled:opacity-40 disabled:pointer-events-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={!table.getCanNextPage()}
                  onClick={() => table.nextPage()}
                  aria-label="Next page"
                  className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-slate-700 dark:text-slate-200 hover:border-blue-500 disabled:opacity-40 disabled:pointer-events-none"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
