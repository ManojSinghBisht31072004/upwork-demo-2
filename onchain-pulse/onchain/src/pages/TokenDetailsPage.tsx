import {
  ArrowLeft,
  CandlestickChart as CandleIcon,
  Check,
  Copy,
  ExternalLink,
  Globe,
  LineChart as LineIcon,
  Lock,
  Share2,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CandlestickChart } from '@/components/charts/CandlestickChart';
import { TokenAreaVolumeChart } from '@/components/charts/TokenAreaVolumeChart';
import { PriceChange } from '@/components/common/PriceChange';
import { DemoDataNotice, EmptyState } from '@/components/common/StateViews';
import { NetworkLabel, TokenIcon } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import { NETWORK_INFO } from '@/data/mockMarketData';
import { chartService } from '@/services/chartService';
import { tokenService } from '@/services/tokenService';
import type { TimeRange } from '@/types/market';
import {
  formatCompactNumber,
  formatCompactUsd,
  formatPrice,
  formatSupply,
  truncateAddress,
} from '@/utils/formatters';

const TIME_RANGES: TimeRange[] = ['1H', '24H', '7D', '30D', '90D', '1Y'];

export function TokenDetailsPage() {
  const { id = 'eth' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isWatchlisted, toggleWatchlist, settings, setLastViewedTokenId } = useMarket();

  const [chartType, setChartType] = useState<'candle' | 'area'>('candle');
  const [range, setRange] = useState<TimeRange>('24H');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activityTab, setActivityTab] = useState<'txns' | 'holders'>('txns');

  const token = useMemo(() => tokenService.getTokenById(id).data, [id]);

  useEffect(() => {
    if (token) {
      setLastViewedTokenId(token.id);
    }
  }, [token, setLastViewedTokenId]);

  const candles = useMemo(
    () => (token ? chartService.getTokenCandles(token, range).data : []),
    [token, range],
  );
  const priceSeries = useMemo(
    () => (token ? chartService.getTokenPriceSeries(token, range).data : []),
    [token, range],
  );
  const transactions = useMemo(
    () => (token ? tokenService.getTokenTransactions(token).data : []),
    [token],
  );
  const holders = useMemo(
    () => (token ? tokenService.getTopHolders(token).data : []),
    [token],
  );
  const relatedTokens = useMemo(
    () => (token ? tokenService.getRelatedTokens(token, 4).data : []),
    [token],
  );

  if (!token) {
    return (
      <EmptyState
        title="Token not found in demo dataset"
        description={`No token matched identifier "${id}". Return to the Token Screener to browse all tracked assets.`}
        actionLabel="Open Token Screener"
        onAction={() => navigate('/screener')}
      />
    );
  }

  const netInfo = NETWORK_INFO[token.network];
  const saved = isWatchlisted(token.id);
  const buyPct = Math.round((token.buys24h / Math.max(1, token.txns24h)) * 100);
  const sellPct = 100 - buyPct;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(token.contractAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 1800);
    } catch {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 1800);
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    }
  };

  return (
    <div className="space-y-5">
      {/* Breadcrumb & Demo Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Link
            to="/screener"
            className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Token Screener</span>
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-medium">{token.name}</span>
        </div>
        <DemoDataNotice compact />
      </div>

      {/* Token Header Card */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <TokenIcon symbol={token.symbol} accentColor={token.accentColor} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {token.name}
                </h1>
                <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
                  {token.symbol}
                </span>
                <span className="text-slate-400 dark:text-slate-600">·</span>
                <NetworkLabel network={token.network} />
                <span className="text-slate-400 dark:text-slate-600">·</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{token.category}</span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl leading-relaxed">
                {token.description}
              </p>

              {/* Contract & Demo Links */}
              <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)] hover:border-blue-500 font-mono text-slate-700 dark:text-slate-300 transition-colors"
                >
                  <span>{truncateAddress(token.contractAddress, 8, 6)}</span>
                  {copiedAddress ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>

                <a
                  href={token.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Website (Demo)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={`${netInfo.explorerBaseUrl}${token.contractAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
                >
                  <span>{netInfo.explorerName}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <span className="text-slate-500 dark:text-slate-400 font-mono">
                  {token.twitterHandle}
                </span>
              </div>
            </div>
          </div>

          {/* Price + Watchlist CTA */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 shrink-0">
            <div className="lg:text-right">
              <div className="font-mono tabular-nums text-3xl font-bold text-slate-900 dark:text-white">
                {formatPrice(token.price, settings.currency)}
              </div>
              <div className="flex items-center lg:justify-end gap-2 mt-1 text-xs">
                <PriceChange value={token.change24h} />
                <span className="text-slate-500">24h</span>
                <span className="text-slate-400 dark:text-slate-600">·</span>
                <PriceChange value={token.change7d} />
                <span className="text-slate-500">7d</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWatchlist(token.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  saved
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20'
                    : 'bg-blue-600 hover:bg-blue-500 border-blue-500 text-white'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${saved ? 'fill-amber-400' : ''}`} />
                <span>{saved ? 'In Watchlist' : 'Add to Watchlist'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Key Valuation & Onchain Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mt-5 pt-4 border-t border-[var(--border-hairline)]">
          {[
            { label: 'Market Cap', value: formatCompactUsd(token.marketCap, settings.currency) },
            { label: 'FDV', value: formatCompactUsd(token.fdv, settings.currency) },
            { label: '24h Volume', value: formatCompactUsd(token.volume24h, settings.currency) },
            { label: 'Liquidity', value: formatCompactUsd(token.liquidity, settings.currency) },
            { label: 'Holders', value: formatCompactNumber(token.holders) },
            { label: '24h Txns', value: formatCompactNumber(token.txns24h) },
            { label: 'Token Age', value: token.ageLabel },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{stat.label}</div>
              <div className="font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Chart + Buy/Sell & Liquidity Sidebar */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Price & Candlestick Chart */}
        <div className="xl:col-span-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4 lg:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => setChartType('candle')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    chartType === 'candle'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <CandleIcon className="w-3.5 h-3.5" />
                  <span>Candlestick</span>
                </button>
                <button
                  type="button"
                  onClick={() => setChartType('area')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    chartType === 'area'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <LineIcon className="w-3.5 h-3.5" />
                  <span>Price & Volume</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              {TIME_RANGES.map((tr) => (
                <button
                  key={tr}
                  type="button"
                  onClick={() => setRange(tr)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                    range === tr
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tr}
                </button>
              ))}
            </div>
          </div>

          {chartType === 'candle' ? (
            <CandlestickChart candles={candles} height={360} />
          ) : (
            <TokenAreaVolumeChart
              points={priceSeries}
              positive={token.change24h >= 0}
              currency={settings.currency}
              height={360}
            />
          )}
        </div>

        {/* Right Panel: Buy/Sell Flow, Liquidity Info, Token Statistics */}
        <div className="xl:col-span-4 space-y-4">
          {/* Buy / Sell Transaction Activity */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3">
              24h Buy / Sell Activity
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs mb-3">
              <div>
                <div className="text-slate-500 dark:text-slate-400">Buys</div>
                <div className="font-mono tabular-nums text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {formatCompactNumber(token.buys24h)} ({buyPct}%)
                </div>
              </div>
              <div className="text-right">
                <div className="text-slate-500 dark:text-slate-400">Sells</div>
                <div className="font-mono tabular-nums text-sm font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                  {formatCompactNumber(token.sells24h)} ({sellPct}%)
                </div>
              </div>
            </div>
            <div className="h-2.5 w-full rounded-full bg-rose-500/70 overflow-hidden flex">
              <div
                className="h-full bg-emerald-500 dark:bg-emerald-400"
                style={{ width: `${buyPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mt-3">
              <span>Holder Growth (24h)</span>
              <PriceChange value={token.holderGrowth24h} />
            </div>
          </div>

          {/* Liquidity Information & Token Statistics */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Liquidity & Token Statistics
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                <Lock className="w-3 h-3" />
                <span>{token.lpLockedPct}% LP Locked</span>
              </span>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] text-xs">
              {[
                { label: 'Primary Pool', value: token.dexName },
                {
                  label: 'Pool Liquidity',
                  value: formatCompactUsd(token.liquidity, settings.currency),
                },
                { label: 'Circulating Supply', value: formatSupply(token.circulatingSupply) },
                { label: 'Total Supply', value: formatSupply(token.totalSupply) },
                { label: 'All-Time High (Demo)', value: formatPrice(token.ath, settings.currency) },
                { label: 'All-Time Low (Demo)', value: formatPrice(token.atl, settings.currency) },
              ].map((item) => (
                <div key={item.label} className="py-2 flex items-center justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
                  <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-1 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <span>Simulated contract verification & liquidity telemetry</span>
            </div>
          </div>
        </div>
      </section>

      {/* Transactions & Top Holders + Related Tokens */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--border-hairline)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => setActivityTab('txns')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activityTab === 'txns'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Recent Transactions
              </button>
              <button
                type="button"
                onClick={() => setActivityTab('holders')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activityTab === 'holders'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Top Holders
              </button>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Simulated on-chain feed
            </span>
          </div>

          {activityTab === 'txns' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 px-3 font-medium">Type</th>
                    <th className="py-2.5 px-3 font-medium text-right">Amount USD</th>
                    <th className="py-2.5 px-3 font-medium text-right">Token Qty</th>
                    <th className="py-2.5 px-3 font-medium text-right">Exec Price</th>
                    <th className="py-2.5 px-3 font-medium">Maker</th>
                    <th className="py-2.5 px-3 font-medium text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-[var(--bg-hover)]">
                      <td className="py-2.5 px-3 font-mono font-semibold">
                        <span
                          className={
                            tx.type === 'buy'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }
                        >
                          {tx.type === 'buy' ? 'BUY' : 'SELL'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                        {formatCompactUsd(tx.amountUsd, settings.currency)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {formatCompactNumber(Math.round(tx.tokenAmount))} {token.symbol}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {formatPrice(tx.priceUsd, settings.currency)}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-500 dark:text-slate-400">
                        {truncateAddress(tx.wallet, 6, 4)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-slate-500 dark:text-slate-400">
                        {tx.timeAgo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 px-3 font-medium">#</th>
                    <th className="py-2.5 px-3 font-medium">Address</th>
                    <th className="py-2.5 px-3 font-medium">Entity</th>
                    <th className="py-2.5 px-3 font-medium text-right">Balance</th>
                    <th className="py-2.5 px-3 font-medium text-right">Value</th>
                    <th className="py-2.5 px-3 font-medium text-right">% Supply</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {holders.map((h) => (
                    <tr key={h.address} className="hover:bg-[var(--bg-hover)]">
                      <td className="py-2.5 px-3 font-mono text-slate-500">{h.rank}</td>
                      <td className="py-2.5 px-3 font-mono text-slate-700 dark:text-slate-200">
                        {truncateAddress(h.address, 8, 6)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">
                        {h.label ?? 'Wallet'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {formatSupply(h.balance)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                        {formatCompactUsd(h.valueUsd, settings.currency)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-cyan-700 dark:text-cyan-400">
                        {h.sharePct.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Related Tokens */}
        <div className="xl:col-span-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-4">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3">
            Related Tokens
          </h2>
          <div className="space-y-2.5">
            {relatedTokens.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => navigate(`/token/${rel.id}`)}
                className="w-full p-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-blue-500/60 hover:bg-[var(--bg-hover)] flex items-center justify-between gap-3 text-left transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <TokenIcon symbol={rel.symbol} accentColor={rel.accentColor} size="sm" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {rel.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {rel.symbol} · {rel.category}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatPrice(rel.price, settings.currency)}
                  </div>
                  <PriceChange value={rel.change24h} className="text-[11px]" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
