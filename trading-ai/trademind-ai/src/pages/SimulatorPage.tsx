import {AlertTriangle, Play, Pause, RotateCcw, StepForward} from 'lucide-react';
import {useEffect, useState} from 'react';
import CandlestickChart from '@/components/CandlestickChart';
import {useAppState} from '@/context/AppContext';
import {formatCurrency, formatPercent, formatSignedCurrency} from '@/utils/formatters';

export default function SimulatorPage() {
  const {
    stocks,
    virtualCash,
    positions,
    transactions,
    executeSimulatedTrade,
    advanceMarketTick,
    resetSimulation,
  } = useAppState();

  const [selectedSymbol, setSelectedSymbol] = useState<string>(stocks[0]?.symbol || 'AAPL');
  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [sharesInput, setSharesInput] = useState<string>('10');
  const [feedback, setFeedback] = useState<{ok: boolean; message: string} | null>(null);
  const [activeTableTab, setActiveTableTab] = useState<'positions' | 'history'>(
    'positions'
  );
  const [autoTick, setAutoTick] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showVolume, setShowVolume] = useState(true);
  const [showEma, setShowEma] = useState(true);

  useEffect(() => {
    if (!autoTick) return;
    const timer = window.setInterval(() => {
      advanceMarketTick();
    }, 2400);
    return () => window.clearInterval(timer);
  }, [autoTick, advanceMarketTick]);

  const activeStock =
    stocks.find((s) => s.symbol === selectedSymbol) || stocks[0];
  const currentCandle = activeStock.candles[activeStock.candles.length - 1];
  const currentPrice = currentCandle ? currentCandle.close : activeStock.basePrice;

  const parsedShares = Number.parseInt(sharesInput, 10);
  const estimatedOrderTotal =
    Number.isFinite(parsedShares) && parsedShares > 0 ? parsedShares * currentPrice : 0;

  const currentPosition = positions.find((p) => p.symbol === activeStock.symbol);

  const positionsMarketValue = positions.reduce((acc, pos) => {
    const stock = stocks.find((s) => s.symbol === pos.symbol);
    const price = stock
      ? stock.candles[stock.candles.length - 1]?.close || stock.basePrice
      : pos.avgPrice;
    return acc + pos.shares * price;
  }, 0);

  const totalCostBasis = positions.reduce(
    (acc, pos) => acc + pos.shares * pos.avgPrice,
    0
  );
  const unrealizedPnl = positionsMarketValue - totalCostBasis;
  const totalEquity = virtualCash + positionsMarketValue;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const result = executeSimulatedTrade(activeStock.symbol, orderSide, parsedShares);
    setFeedback(result);
  };

  const handleSetMaxShares = () => {
    if (orderSide === 'BUY') {
      const maxBuy = Math.floor(virtualCash / currentPrice);
      setSharesInput(String(Math.max(1, maxBuy)));
    } else {
      setSharesInput(String(currentPosition?.shares || 0));
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#39F05A]">
            Simulated Paper Trading Sandbox
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Trading Simulator
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Practice order execution, position sizing, and candlestick reading using
            virtual funds and deterministic simulated market bars.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={advanceMarketTick}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0D1722] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#39F05A]/50 hover:text-[#39F05A] transition-colors"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span>Next Candle</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoTick(!autoTick)}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
              autoTick
                ? 'border-[#39F05A]/50 bg-[#39F05A]/15 text-[#39F05A]'
                : 'border-white/15 bg-[#0D1722] text-slate-200 hover:border-white/30'
            }`}
          >
            {autoTick ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{autoTick ? 'Pause Feed' : 'Auto Tick'}</span>
          </button>

          {confirmReset ? (
            <div className="flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs">
              <span className="text-amber-200">Reset to $100,000?</span>
              <button
                type="button"
                onClick={() => {
                  resetSimulation();
                  setConfirmReset(false);
                  setFeedback({
                    ok: true,
                    message: 'Simulation reset to $100,000.00 virtual cash.',
                  });
                }}
                className="font-semibold text-[#39F05A] hover:underline"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-slate-400 hover:text-white"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0D1722] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-rose-400/50 hover:text-rose-300 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Simulation</span>
            </button>
          )}
        </div>
      </div>

      {/* Simulated Data Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5 text-xs text-amber-100/90">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <span>
          <strong className="text-amber-300">Simulated Educational Data:</strong> All stock
          quotes, candlesticks, and paper order fills are simulated locally for learning. No
          real money or live brokerage orders are executed.
        </span>
      </div>

      {/* Portfolio KPI Row */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
          <div className="text-xs text-slate-400">Simulated Total Equity</div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
            {formatCurrency(totalEquity)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
          <div className="text-xs text-slate-400">Available Virtual Cash</div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-[#39F05A] tabular-nums">
            {formatCurrency(virtualCash)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
          <div className="text-xs text-slate-400">Open Positions Value</div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
            {formatCurrency(positionsMarketValue)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
          <div className="text-xs text-slate-400">Unrealized P&amp;L</div>
          <div
            className={`mt-1.5 font-mono text-2xl font-bold tabular-nums ${
              unrealizedPnl >= 0 ? 'text-[#39F05A]' : 'text-rose-400'
            }`}
          >
            {formatSignedCurrency(unrealizedPnl)}
          </div>
        </div>
      </div>

      {/* Main Chart + Order Ticket */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Ticker Selector & Candlestick Chart */}
        <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-[#0D1722] p-5 sm:p-6">
          {/* Ticker Selector Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex flex-wrap gap-1.5">
              {stocks.map((s) => {
                const isActive = s.symbol === activeStock.symbol;
                return (
                  <button
                    key={s.symbol}
                    type="button"
                    onClick={() => {
                      setSelectedSymbol(s.symbol);
                      setFeedback(null);
                    }}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#39F05A] text-[#041008]'
                        : 'border border-white/10 bg-[#070D14] text-slate-300 hover:text-white'
                    }`}
                  >
                    {s.symbol}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs">
              <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showEma}
                  onChange={(e) => setShowEma(e.target.checked)}
                  className="accent-[#16C8F5]"
                />
                <span>EMA (5)</span>
              </label>
              <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showVolume}
                  onChange={(e) => setShowVolume(e.target.checked)}
                  className="accent-[#39F05A]"
                />
                <span>Volume</span>
              </label>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                {activeStock.symbol} · {activeStock.name}
              </h2>
              <p className="text-xs text-slate-400">
                {activeStock.sector} · Sim Volume {activeStock.volumeLabel}
              </p>
            </div>
            <div className="text-right font-mono tabular-nums">
              <div className="text-2xl font-bold text-white">
                {formatCurrency(currentPrice)}
              </div>
              <div
                className={`text-xs font-semibold ${
                  activeStock.changePercent >= 0 ? 'text-[#39F05A]' : 'text-rose-400'
                }`}
              >
                {activeStock.changePercent >= 0 ? '▲' : '▼'}{' '}
                {formatPercent(activeStock.changePercent)}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <CandlestickChart
              candles={activeStock.candles}
              height={340}
              showVolume={showVolume}
              showEma={showEma}
            />
          </div>
        </div>

        {/* Right: Virtual Order Execution Panel */}
        <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#0D1722] p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Simulated Order Ticket
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Practice market execution with virtual equity.
            </p>

            {/* Buy / Sell Switch */}
            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-lg border border-white/10 bg-[#070D14] p-1">
              <button
                type="button"
                onClick={() => {
                  setOrderSide('BUY');
                  setFeedback(null);
                }}
                className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                  orderSide === 'BUY'
                    ? 'bg-[#39F05A] text-[#041008]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Buy (Long)
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderSide('SELL');
                  setFeedback(null);
                }}
                className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                  orderSide === 'SELL'
                    ? 'bg-rose-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Sell (Close)
              </button>
            </div>

            <form onSubmit={handlePlaceOrder} className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <label htmlFor="sim-shares">Share Quantity</label>
                  <button
                    type="button"
                    onClick={handleSetMaxShares}
                    className="text-[#16C8F5] hover:underline"
                  >
                    Use Max
                  </button>
                </div>
                <input
                  id="sim-shares"
                  type="number"
                  min={1}
                  step={1}
                  value={sharesInput}
                  onChange={(e) => setSharesInput(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 font-mono text-sm text-white focus:border-[#39F05A] focus:outline-none tabular-nums"
                />
              </div>

              <div className="space-y-2 rounded-xl border border-white/10 bg-[#070D14] p-4 text-xs font-mono tabular-nums">
                <div className="flex justify-between text-slate-400">
                  <span>Simulated Price</span>
                  <span className="text-slate-200">{formatCurrency(currentPrice)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Current Position</span>
                  <span className="text-slate-200">
                    {currentPosition?.shares || 0} shares
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2 font-semibold text-white">
                  <span>Estimated Total</span>
                  <span>{formatCurrency(estimatedOrderTotal)}</span>
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`rounded-lg border p-3 text-xs leading-relaxed ${
                    feedback.ok
                      ? 'border-[#39F05A]/40 bg-[#39F05A]/10 text-[#39F05A]'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <button
                type="submit"
                className={`w-full rounded-lg py-3 text-sm font-semibold transition-colors ${
                  orderSide === 'BUY'
                    ? 'bg-[#39F05A] text-[#041008] hover:bg-[#2CD84C]'
                    : 'bg-rose-500 text-white hover:bg-rose-400'
                }`}
              >
                {orderSide === 'BUY'
                  ? `Place Simulated Buy (${activeStock.symbol})`
                  : `Place Simulated Sell (${activeStock.symbol})`}
              </button>
            </form>
          </div>

          <p className="mt-5 text-[11px] leading-relaxed text-slate-500">
            Educational reminder: calculate your stop-loss distance before sizing shares
            to practice keeping risk under 1% of virtual equity.
          </p>
        </div>
      </div>

      {/* Positions & Transaction History Tabs */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D1722] p-5 sm:p-6">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <button
            type="button"
            onClick={() => setActiveTableTab('positions')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              activeTableTab === 'positions'
                ? 'bg-[#39F05A] text-[#041008]'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            Open Positions ({positions.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTableTab('history')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              activeTableTab === 'history'
                ? 'bg-[#39F05A] text-[#041008]'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            Transaction History ({transactions.length})
          </button>
        </div>

        {activeTableTab === 'positions' ? (
          positions.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
              No open simulated positions. Place a paper buy order above to practice
              tracking unrealized P&amp;L.
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-3 pr-4 font-medium">Ticker</th>
                    <th className="py-3 px-4 text-right font-medium">Shares</th>
                    <th className="py-3 px-4 text-right font-medium">Avg Entry</th>
                    <th className="py-3 px-4 text-right font-medium">Sim Price</th>
                    <th className="py-3 px-4 text-right font-medium">Market Value</th>
                    <th className="py-3 pl-4 text-right font-medium">Unrealized P&amp;L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                  {positions.map((pos) => {
                    const st = stocks.find((s) => s.symbol === pos.symbol);
                    const lastPx = st
                      ? st.candles[st.candles.length - 1]?.close || st.basePrice
                      : pos.avgPrice;
                    const value = pos.shares * lastPx;
                    const pnl = (lastPx - pos.avgPrice) * pos.shares;
                    const pnlPct = ((lastPx - pos.avgPrice) / pos.avgPrice) * 100;

                    return (
                      <tr key={pos.symbol} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 pr-4 font-semibold text-white">
                          {pos.symbol}
                        </td>
                        <td className="py-3.5 px-4 text-right text-slate-200">
                          {pos.shares}
                        </td>
                        <td className="py-3.5 px-4 text-right text-slate-300">
                          {formatCurrency(pos.avgPrice)}
                        </td>
                        <td className="py-3.5 px-4 text-right text-white">
                          {formatCurrency(lastPx)}
                        </td>
                        <td className="py-3.5 px-4 text-right text-white">
                          {formatCurrency(value)}
                        </td>
                        <td
                          className={`py-3.5 pl-4 text-right font-semibold ${
                            pnl >= 0 ? 'text-[#39F05A]' : 'text-rose-400'
                          }`}
                        >
                          {formatSignedCurrency(pnl)} ({formatPercent(pnlPct)})
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        ) : transactions.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-400">
            No simulated transactions logged yet.
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="py-3 pr-4 font-medium">Time</th>
                  <th className="py-3 px-4 font-medium">Action</th>
                  <th className="py-3 px-4 font-medium">Ticker</th>
                  <th className="py-3 px-4 text-right font-medium">Shares</th>
                  <th className="py-3 px-4 text-right font-medium">Fill Price</th>
                  <th className="py-3 pl-4 text-right font-medium">Total Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 pr-4 text-slate-400">{tx.timestamp}</td>
                    <td
                      className={`py-3.5 px-4 font-semibold ${
                        tx.side === 'BUY' ? 'text-[#39F05A]' : 'text-rose-400'
                      }`}
                    >
                      {tx.side}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-white">{tx.symbol}</td>
                    <td className="py-3.5 px-4 text-right text-slate-200">{tx.shares}</td>
                    <td className="py-3.5 px-4 text-right text-slate-300">
                      {formatCurrency(tx.price)}
                    </td>
                    <td className="py-3.5 pl-4 text-right text-white">
                      {formatCurrency(tx.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
