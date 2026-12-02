import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  Briefcase,
  CheckSquare,
  ClipboardCheck,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  User as UserIcon,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { APP_CONFIG } from '../config';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { formatCurrency, formatDateTime } from '../utils/format';

interface NavItem {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
  badgeCount?: number;
}

interface PortalLayoutProps {
  role: UserRole;
  pageTitle: string;
  children: React.ReactNode;
}

export function PortalLayout({ role, pageTitle, children }: PortalLayoutProps) {
  const {
    currentUser,
    currentWorker,
    submissions,
    withdrawals,
    notifications,
    switchRole,
    logout,
    resetDemoData,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const pendingReviewsCount = submissions.filter(
    (s) => s.status === 'pending_review'
  ).length;
  const pendingPayoutsCount = withdrawals.filter(
    (w) => w.status === 'pending'
  ).length;
  const activeWorkerTasksCount = useApp().assignments.filter(
    (a) =>
      a.workerId === currentWorker.id &&
      (a.status === 'in_progress' || a.status === 'changes_requested')
  ).length;

  const roleNotifications = notifications.filter((n) => n.roleTarget === role);
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const workerNav: NavItem[] = [
    { label: 'Dashboard', to: '/worker/dashboard', icon: LayoutDashboard },
    { label: 'Browse Tasks', to: '/worker/browse', icon: Briefcase },
    {
      label: 'My Tasks',
      to: '/worker/my-tasks',
      icon: CheckSquare,
      badgeCount: activeWorkerTasksCount || undefined,
    },
    { label: 'Earnings & Wallet', to: '/worker/wallet', icon: Wallet },
    { label: 'Profile', to: '/worker/profile', icon: UserIcon },
  ];

  const adminNav: NavItem[] = [
    { label: 'Overview', to: '/admin/overview', icon: LayoutDashboard },
    { label: 'Task Management', to: '/admin/tasks', icon: Briefcase },
    {
      label: 'Submission Review',
      to: '/admin/reviews',
      icon: ClipboardCheck,
      badgeCount: pendingReviewsCount || undefined,
    },
    { label: 'Workers', to: '/admin/workers', icon: Users },
    {
      label: 'Payments',
      to: '/admin/payments',
      icon: CreditCard,
      badgeCount: pendingPayoutsCount || undefined,
    },
    { label: 'Analytics & Architecture', to: '/admin/analytics', icon: BarChart3 },
  ];

  const navItems = role === 'worker' ? workerNav : adminNav;

  const handleRoleToggle = () => {
    const targetRole: UserRole = role === 'worker' ? 'admin' : 'worker';
    switchRole(targetRole);
    navigate(targetRole === 'worker' ? '/worker/dashboard' : '/admin/overview');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = globalSearch.trim();
    if (!query) return;
    if (role === 'admin') {
      navigate(`/admin/tasks?q=${encodeURIComponent(query)}`);
    } else {
      navigate(`/worker/browse?q=${encodeURIComponent(query)}`);
    }
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <button
            type="button"
            onClick={() =>
              navigate(role === 'worker' ? '/worker/dashboard' : '/admin/overview')
            }
            className="flex items-center gap-2.5 text-left"
          >
            <img
              src="/images/taskflow-logo.svg"
              alt="TaskFlow"
              className="h-8 w-8 shrink-0 rounded-lg"
            />
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              {APP_CONFIG.name}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 pt-4 pb-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <p className="text-[11px] font-semibold tracking-wider text-slate-500">
              {APP_CONFIG.demoLabel}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-800">
              {role === 'worker' ? 'Worker Portal' : 'Admin Operations Console'}
            </p>
          </div>
        </div>

        <nav className="space-y-1 px-3 py-2" aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.to ||
              (item.to === '/worker/my-tasks' &&
                location.pathname.startsWith('/worker/submit'));

            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badgeCount !== undefined && item.badgeCount > 0 && (
                  <span
                    className={`ml-2 rounded-md px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums ${
                      isActive
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {item.badgeCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={handleRoleToggle}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
        >
          <ArrowLeftRight className="h-3.5 w-3.5 text-blue-600 shrink-0" />
          <span>Switch to {role === 'worker' ? 'Admin Demo' : 'Worker Demo'}</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={resetDemoData}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            <span>Reset Data</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-200">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div className="fixed inset-0 bg-slate-900/40" />
          <aside
            className="relative z-10 w-64 border-r border-slate-200 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>{role === 'worker' ? 'Worker Portal' : 'Admin Console'}</span>
                <span aria-hidden="true">/</span>
                <span className="truncate font-medium text-slate-700">{pageTitle}</span>
              </div>
              <h1 className="truncate text-base font-semibold text-slate-900 sm:text-lg">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <form
              onSubmit={handleGlobalSearchSubmit}
              className="hidden md:flex items-center relative"
            >
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={
                  role === 'admin' ? 'Search tasks...' : 'Find tasks...'
                }
                className="w-48 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none lg:w-60"
              />
            </form>

            {role === 'worker' && (
              <button
                type="button"
                onClick={() => navigate('/worker/wallet')}
                className="hidden sm:flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <span className="text-slate-500">Balance</span>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  {formatCurrency(currentWorker.availableBalance)}
                </span>
              </button>
            )}

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
                className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 font-mono text-[10px] font-semibold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setNotifOpen(false)}
                  />
                  <div className="absolute right-0 z-50 mt-2 w-80 rounded-xl border border-slate-200 bg-white shadow-xl sm:w-96">
                    <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                      <span className="text-sm font-semibold text-slate-900">
                        Notifications
                      </span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="text-xs font-medium text-blue-600 hover:text-blue-700"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                      {roleNotifications.length === 0 ? (
                        <p className="p-4 text-center text-xs text-slate-500">
                          No notifications yet.
                        </p>
                      ) : (
                        roleNotifications.slice(0, 8).map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              markNotificationRead(n.id);
                              setNotifOpen(false);
                              navigate(n.linkTo);
                            }}
                            className={`block w-full px-4 py-3 text-left transition-colors hover:bg-slate-50 ${
                              n.read ? 'bg-white' : 'bg-blue-50/40'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs font-semibold text-slate-900">
                                {n.title}
                              </p>
                              {!n.read && (
                                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600">{n.message}</p>
                            <p className="mt-1 font-mono text-[11px] text-slate-400">
                              {formatDateTime(n.timestamp)}
                            </p>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* User Profile Link */}
            <button
              type="button"
              onClick={() =>
                navigate(role === 'worker' ? '/worker/profile' : '/admin/overview')
              }
              className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white py-1 pl-1.5 pr-3 transition-colors hover:bg-slate-50 shrink-0"
            >
              <img
                src={currentUser?.avatarUrl || '/images/avatar-worker.svg'}
                alt={currentUser?.name || 'User'}
                className="h-7 w-7 rounded-full"
              />
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-tight text-slate-900 whitespace-nowrap">
                  {currentUser?.name}
                </p>
                <p className="text-[11px] leading-tight text-slate-500 whitespace-nowrap">
                  {currentUser?.title}
                </p>
              </div>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
