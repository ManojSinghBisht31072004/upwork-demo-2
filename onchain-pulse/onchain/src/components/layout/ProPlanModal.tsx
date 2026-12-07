import { Check, Layers, ShieldCheck, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMarket } from '@/context/MarketContext';

export function ProPlanModal() {
  const { proModalOpen, setProModalOpen } = useMarket();
  const navigate = useNavigate();

  if (!proModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pro-modal-title"
        className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <h2 id="pro-modal-title" className="font-display text-base font-bold text-slate-900 dark:text-white">
              ONCHAIN PULSE Pro & API Integration Roadmap
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setProModalOpen(false)}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-[var(--bg-hover)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            This interactive prototype runs on a deterministic local dataset. In Phase 2 production deployment, upgrading unlocks live multi-chain telemetry:
          </p>

          <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
            {[
              'Real-time WebSocket orderflow & DEX pool swaps across Ethereum, Solana, Base, and BNB Chain',
              'CoinGecko Pro & DEX Screener REST adapter synchronization',
              'Supabase PostgreSQL persistence for watchlists, custom alerts, and saved screener presets',
              'Multi-wallet holder clustering and whale net-flow alerts',
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
            <span>
              All API credentials are configured via <code className="font-mono text-slate-900 dark:text-slate-200">VITE_*</code> environment variables or server proxies—never hardcoded in frontend bundles.
            </span>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => setProModalOpen(false)}
            className="px-4 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-[var(--bg-hover)]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              setProModalOpen(false);
              navigate('/settings');
            }}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
          >
            Inspect API Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
