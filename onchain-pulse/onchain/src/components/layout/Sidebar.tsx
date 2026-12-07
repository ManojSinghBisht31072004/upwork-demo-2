import {
  CandlestickChart,
  Database,
  LayoutGrid,
  Settings,
  Star,
  X,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useMarket } from '@/context/MarketContext';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const { watchlistIds } = useMarket();
  const location = useLocation();

  const isOverviewActive = location.pathname === '/' || location.pathname === '/analytics';
  const isMarketsActive =
    location.pathname.startsWith('/markets') ||
    location.pathname.startsWith('/screener') ||
    location.pathname.startsWith('/trending') ||
    location.pathname.startsWith('/new-pairs') ||
    location.pathname.startsWith('/token');

  const navItems = [
    {
      label: 'Overview',
      to: '/',
      icon: LayoutGrid,
      activeOverride: isOverviewActive,
    },
    {
      label: 'Markets',
      to: '/screener',
      icon: CandlestickChart,
      activeOverride: isMarketsActive,
    },
    {
      label: 'Watchlist',
      to: '/watchlist',
      icon: Star,
      count: watchlistIds.length,
    },
    {
      label: 'Settings',
      to: '/settings',
      icon: Settings,
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[var(--bg-sidebar)] border-r border-[var(--border-hairline)] w-[232px] select-none">
      {/* Brand Lockup */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--border-hairline)] shrink-0">
        <NavLink
          to="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <img
            src="/images/logo-mark.svg"
            alt="ONCHAIN PULSE"
            className="w-8 h-8 rounded-lg shrink-0"
          />
          <div className="leading-tight">
            <div className="font-display font-extrabold text-[15px] tracking-tight text-slate-900 dark:text-white">
              ONCHAIN
            </div>
            <div className="font-display font-bold text-[13px] tracking-wider text-blue-600 dark:text-cyan-400 -mt-0.5">
              PULSE
            </div>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-[var(--bg-hover)]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Primary Navigation (4 streamlined sections) */}
      <nav aria-label="Primary" className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) => {
                const active = item.activeOverride ?? isActive;
                return `flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap border ${
                  active
                    ? 'bg-blue-50 dark:bg-[#102042] text-blue-700 dark:text-white border-blue-200 dark:border-[#24478F]/70'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#0D162B] border-transparent'
                }`;
              }}
            >
              {({ isActive }) => {
                const active = item.activeOverride ?? isActive;
                return (
                  <>
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active
                            ? 'text-blue-600 dark:text-cyan-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.count === 'number' && (
                      <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                        {item.count}
                      </span>
                    )}
                  </>
                );
              }}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Demo Data Indicator */}
      <div className="p-3.5 shrink-0 border-t border-[var(--border-hairline)]">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Database className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
            <span>Demo Data</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
            Simulated market dataset for demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0 z-30">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 dark:bg-black/70 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
