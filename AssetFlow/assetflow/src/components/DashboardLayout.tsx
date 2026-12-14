import React, { useState } from 'react';
import {
  Bell,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  FolderKanban,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { APP_CONFIG } from '../config';
import { useAppState } from '../context/AppStateContext';
import { getTodayDisplayDate } from '../utils/formatters';
import { BrandLogo } from './BrandLogo';
import { ImageWithFallback } from './ImageWithFallback';

interface DashboardLayoutProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  tabs?: Array<{ label: string; to: string; active?: boolean }>;
  children: React.ReactNode;
}

export function DashboardLayout({
  title,
  subtitle,
  actions,
  tabs,
  children,
}: DashboardLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, automationHistory, resetDemoData } = useAppState();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);

  const navItems = [
    { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, exact: true },
    {
      label: 'Applications',
      to: '/dashboard/applications',
      icon: FolderKanban,
      matchPrefix: '/dashboard/applications',
    },
    {
      label: 'Verification & Matching',
      to: '/dashboard/documents',
      icon: FileCheck2,
      matchPrefixes: ['/dashboard/documents', '/dashboard/lenders'],
    },
    {
      label: 'Automation History',
      to: '/dashboard/automation',
      icon: History,
      matchPrefix: '/dashboard/automation',
    },
    {
      label: 'Settings',
      to: '/dashboard/settings',
      icon: Settings,
      matchPrefix: '/dashboard/settings',
    },
  ];

  const isNavItemActive = (item: (typeof navItems)[number]) => {
    if (item.exact) return location.pathname === item.to;
    if (item.matchPrefixes) {
      return item.matchPrefixes.some((prefix) => location.pathname.startsWith(prefix));
    }
    if (item.matchPrefix) {
      return location.pathname.startsWith(item.matchPrefix);
    }
    return location.pathname === item.to;
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.pathname.startsWith('/dashboard/applications')) {
      navigate('/dashboard/applications');
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B1E3D] text-white">
      <div className="flex h-16 items-center justify-between px-5 border-b border-white/10">
        <Link to="/" onClick={() => setSidebarOpen(false)}>
          <BrandLogo variant="dark" size="sm" />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Dashboard navigation">
        {navItems.map((item) => {
          const active = isNavItemActive(item);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#1D63ED] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/8 hover:text-white'
              }`}
            >
              <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-3">
        <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Copilot Prototype</span>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-300 leading-relaxed">
            Simulated demonstration workspace. Not connected to live Microsoft 365
            or lender APIs.
          </p>
        </div>

        <Link
          to="/"
          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/8 hover:text-white transition-colors"
        >
          <span>Public Marketing Site</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 border-r border-slate-200">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[80vw] h-full">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-14 sm:h-16 border-b border-slate-200 bg-white px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 max-w-md">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              className="lg:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="h-5 w-5" />
            </button>

            <form onSubmit={handleSearchSubmit} className="relative flex-1 min-w-0">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ID, business, or asset..."
                aria-label="Search applications"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D63ED] focus:bg-white focus:outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
            <span className="hidden md:inline-block text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
              {getTodayDisplayDate()}
            </span>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#1D63ED]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-lg z-40">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-[#0B1E3D]">
                      Recent Demo Alerts
                    </span>
                    <button
                      type="button"
                      onClick={() => setUnreadCount(0)}
                      className="text-[11px] font-semibold text-[#1D63ED] hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="mt-2 space-y-2 max-h-64 overflow-y-auto">
                    {automationHistory.slice(0, 4).map((item) => (
                      <Link
                        key={item.id}
                        to={`/dashboard/applications/${item.applicationId}`}
                        onClick={() => setNotifOpen(false)}
                        className="block rounded-lg p-2 hover:bg-slate-50 transition-colors"
                      >
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {item.summary}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                          {item.applicationId} · {item.timestamp}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 hover:bg-slate-100 transition-colors"
              >
                <ImageWithFallback
                  src={APP_CONFIG.demoUser.avatar}
                  alt={APP_CONFIG.demoUser.name}
                  className="h-8 w-8 rounded-full object-cover border border-slate-200"
                />
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-slate-900 leading-tight">
                    {APP_CONFIG.demoUser.name}
                  </p>
                  <p className="text-[11px] text-slate-500 leading-tight">
                    {APP_CONFIG.demoUser.role}
                  </p>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg z-40">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-semibold text-slate-900">
                      {APP_CONFIG.demoUser.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {APP_CONFIG.demoUser.email}
                    </p>
                  </div>
                  <Link
                    to="/dashboard/settings"
                    onClick={() => setProfileOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>Workspace Settings</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      resetDemoData();
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 text-left"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Demo Data</span>
                  </button>
                  <Link
                    to="/"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Exit to Public Site</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Title & Horizontal Sub-Navigation Tabs */}
        <div className="border-b border-slate-200 bg-white px-4 sm:px-6 pt-5 pb-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1E3D]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-0.5 text-xs sm:text-sm text-slate-500">{subtitle}</p>
              )}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
          </div>

          {tabs && tabs.length > 0 && (
            <div className="flex items-center gap-6 overflow-x-auto" role="tablist">
              {tabs.map((tab) => {
                const active =
                  tab.active !== undefined ? tab.active : location.pathname === tab.to;
                return (
                  <Link
                    key={tab.to}
                    to={tab.to}
                    role="tab"
                    aria-selected={active}
                    className={`border-b-2 pb-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'border-[#1D63ED] text-[#1D63ED]'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Viewport Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
