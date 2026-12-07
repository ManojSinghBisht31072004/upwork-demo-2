import { Check, Database, Moon, RotateCcw, Server, ShieldCheck, Sun, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { APP_CONFIG } from '@/config/theme';
import { useMarket } from '@/context/MarketContext';
import { getProviderEndpoints } from '@/services/apiClient';
import type { NetworkFilter, TimeRange } from '@/types/market';

export function SettingsPage() {
  const { settings, updateSettings, resetWatchlist, setNetwork, setTimeRange, theme, setTheme } =
    useMarket();
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const endpoints = getProviderEndpoints();

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2200);
  };

  const handleClearPresets = () => {
    localStorage.removeItem(APP_CONFIG.storageKeys.filterPresets);
    flashNotice('Custom screener filter presets cleared.');
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <div>
        <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight">
          Terminal Settings & Data Architecture
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Configure appearance, local prototype preferences, storage state, and inspect Phase 2 API integration endpoints
        </p>
      </div>

      {savedNotice && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
          <Check className="w-4 h-4 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Display & Terminal Preferences */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5 space-y-4">
        <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
          Display & Default Terminal Preferences
        </h2>

        {/* Theme Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <div className="text-xs font-medium text-slate-900 dark:text-white">Interface Theme</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Switch between light and dark terminal palettes across charts, tables, and navigation
            </div>
          </div>
          <div className="inline-flex items-center p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => {
                setTheme('light');
                flashNotice('Switched to Light Mode.');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                theme === 'light'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTheme('dark');
                flashNotice('Switched to Dark Mode.');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                theme === 'dark'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-slate-500 dark:text-slate-400 mb-1.5">Default Network</label>
            <select
              value={settings.defaultNetwork}
              onChange={(e) => {
                const val = e.target.value as NetworkFilter;
                updateSettings({ defaultNetwork: val });
                setNetwork(val);
                flashNotice('Default network preference saved.');
              }}
              className="w-full h-9 px-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Networks</option>
              <option value="ethereum">Ethereum</option>
              <option value="solana">Solana</option>
              <option value="base">Base</option>
              <option value="bsc">BNB Chain</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-500 dark:text-slate-400 mb-1.5">Default Time Range</label>
            <select
              value={settings.defaultTimeRange}
              onChange={(e) => {
                const val = e.target.value as TimeRange;
                updateSettings({ defaultTimeRange: val });
                setTimeRange(val);
                flashNotice('Default time range preference saved.');
              }}
              className="w-full h-9 px-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
            >
              {(['1H', '24H', '7D', '30D', '90D', '1Y'] as TimeRange[]).map((tr) => (
                <option key={tr} value={tr}>
                  {tr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 dark:text-slate-400 mb-1.5">Quote Currency</label>
            <select
              value={settings.currency}
              onChange={(e) => {
                updateSettings({ currency: e.target.value as 'USD' | 'EUR' | 'BTC' });
                flashNotice('Display currency updated.');
              }}
              className="w-full h-9 px-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="BTC">BTC (₿)</option>
            </select>
          </div>
        </div>

        <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-slate-900 dark:text-white">
              Compact Screener Table Rows
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Increases row density in data tables for high-resolution monitors
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              updateSettings({ compactRows: !settings.compactRows });
              flashNotice('Table density updated.');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              settings.compactRows
                ? 'bg-blue-600 text-white'
                : 'bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-slate-700 dark:text-slate-300'
            }`}
          >
            {settings.compactRows ? 'Compact: On' : 'Compact: Off'}
          </button>
        </div>
      </section>

      {/* Local Prototype Storage Controls */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5 space-y-3">
        <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
          Local Storage Management
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Watchlist items, custom screener presets, and preferences are persisted in browser localStorage during prototype evaluation.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              resetWatchlist();
              flashNotice('Watchlist restored to default curated tokens.');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-blue-500 text-xs text-slate-700 dark:text-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Reset Watchlist to Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleClearPresets}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:border-rose-500 text-xs text-slate-700 dark:text-slate-200"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
            <span>Clear Custom Screener Presets</span>
          </button>
        </div>
      </section>

      {/* Phase 2 API & Supabase Integration Readiness */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xs dark:shadow-none p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Phase 2 Production Integration Architecture
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-cyan-700 dark:text-cyan-400 font-medium">
            <Database className="w-3.5 h-3.5" />
            <span>Demo Mode Active</span>
          </span>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] text-xs">
          {[
            {
              provider: 'CoinGecko Market Data Adapter',
              envKey: 'VITE_COINGECKO_API_URL',
              value: endpoints.coingeckoUrl,
              status: 'Simulated Mock',
            },
            {
              provider: 'DEX Screener Pool Adapter',
              envKey: 'VITE_DEXSCREENER_API_URL',
              value: endpoints.dexScreenerUrl,
              status: 'Simulated Mock',
            },
            {
              provider: 'WebSocket Live Trade Stream',
              envKey: 'VITE_WS_FEED_URL',
              value: endpoints.wsFeedUrl || 'Not connected (Demo Mode)',
              status: 'Standby',
            },
            {
              provider: 'Supabase PostgreSQL Persistence',
              envKey: 'VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY',
              value: endpoints.supabaseConfigured ? 'Configured' : 'Using localStorage fallback',
              status: endpoints.supabaseConfigured ? 'Ready' : 'Local Fallback',
            },
          ].map((item) => (
            <div key={item.provider} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="font-medium text-slate-900 dark:text-white">{item.provider}</div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.envKey}
                </div>
              </div>
              <div className="sm:text-right">
                <div className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                  {item.value}
                </div>
                <div className="text-[11px] text-cyan-700 dark:text-cyan-400 mt-0.5">
                  {item.status}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 flex items-start gap-2.5 text-[11px] text-slate-600 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <span>
            No live API keys or private secrets are bundled in the frontend. Production deployment connects via <code className="font-mono text-slate-900 dark:text-slate-200">src/services/apiClient.ts</code> and server-side edge functions.
          </span>
        </div>
      </section>
    </div>
  );
}
