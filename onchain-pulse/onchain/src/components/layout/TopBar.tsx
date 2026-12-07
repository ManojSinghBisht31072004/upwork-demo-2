import {
  Bell,
  CheckCheck,
  ChevronDown,
  Menu,
  Moon,
  Settings,
  Star,
  Sun,
  User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NetworkGlyph } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import type { NetworkFilter, NetworkId, TimeRange } from '@/types/market';
import { GlobalSearch } from './GlobalSearch';

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

const NETWORK_BUTTONS: Array<{ id: NetworkFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'ethereum', label: 'Ethereum' },
  { id: 'solana', label: 'Solana' },
  { id: 'base', label: 'Base' },
  { id: 'bsc', label: 'BNB Chain' },
];

const TIME_RANGES: TimeRange[] = ['1H', '24H', '7D', '30D', '90D', '1Y'];

export function TopBar({ onOpenMobileMenu }: TopBarProps) {
  const {
    theme,
    toggleTheme,
    network,
    setNetwork,
    timeRange,
    setTimeRange,
    notifications,
    unreadCount,
    markAllNotificationsRead,
    settings,
  } = useMarket();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <header className="sticky top-0 z-20 h-16 bg-[var(--bg-topbar)] backdrop-blur-md border-b border-[var(--border-hairline)] px-4 lg:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile menu trigger + Global Search */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shrink-0"
        >
          <Menu className="w-4 h-4" />
        </button>

        <GlobalSearch />
      </div>

      {/* Right: Network selector, Time range, Theme toggle, Notifications, Demo Profile */}
      <div className="flex items-center gap-2.5 shrink-0">
        {/* Network Selector Buttons (Desktop) */}
        <div
          role="group"
          aria-label="Blockchain network filter"
          className="hidden xl:flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
        >
          {NETWORK_BUTTONS.map((btn) => {
            const active = network === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setNetwork(btn.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-[#111D38]'
                }`}
              >
                {btn.id !== 'all' && (
                  <NetworkGlyph network={btn.id as NetworkId} className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Network Selector Compact Dropdown (Tablet / Mobile) */}
        <div className="xl:hidden">
          <select
            aria-label="Select blockchain network"
            value={network}
            onChange={(e) => setNetwork(e.target.value as NetworkFilter)}
            className="h-9 px-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500"
          >
            {NETWORK_BUTTONS.map((btn) => (
              <option key={btn.id} value={btn.id}>
                {btn.label}
              </option>
            ))}
          </select>
        </div>

        {/* Single Global Time Range Selector */}
        <div className="hidden sm:block">
          <select
            aria-label="Select global time range"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as TimeRange)}
            className="h-9 px-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500"
          >
            {TIME_RANGES.map((tr) => (
              <option key={tr} value={tr}>
                {tr}
              </option>
            ))}
          </select>
        </div>

        {/* Light / Dark Mode Switch */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-mono font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden z-50">
              <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)] flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-900 dark:text-white">
                  Market Alerts (Demo)
                </span>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-[11px] text-blue-600 dark:text-cyan-400 hover:underline"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>Mark read</span>
                </button>
              </div>
              <div className="divide-y divide-[var(--border-hairline)] max-h-72 overflow-y-auto">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setNotifOpen(false);
                      if (item.tokenId) navigate(`/token/${item.tokenId}`);
                    }}
                    className={`w-full px-3.5 py-2.5 text-left hover:bg-[var(--bg-hover)] transition-colors ${
                      item.read ? 'opacity-70' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold ${
                          item.severity === 'positive'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : item.severity === 'negative'
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-blue-600 dark:text-cyan-400'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 shrink-0">
                        {item.timeAgo}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                      {item.detail}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Demo Profile */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            aria-label="Demo user profile menu"
            className="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] transition-colors"
          >
            <img
              src="/images/avatar-demo.svg"
              alt="Demo Analyst"
              className="w-7 h-7 rounded-full shrink-0"
            />
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden z-50">
              <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)]">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                  <User className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                  <span>Alex Mercer (Demo)</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Research Terminal · {settings.currency}
                </p>
              </div>
              <div className="p-1.5 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/watchlist');
                  }}
                  className="w-full px-2.5 py-2 rounded-lg text-left text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-[var(--bg-hover)] flex items-center gap-2"
                >
                  <Star className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                  <span>Watchlist</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/settings');
                  }}
                  className="w-full px-2.5 py-2 rounded-lg text-left text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-[var(--bg-hover)] flex items-center gap-2"
                >
                  <Settings className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                  <span>Terminal Settings</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
