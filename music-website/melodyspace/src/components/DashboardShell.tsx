import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { APP_CONFIG } from '@/src/config';
import { useApp } from '@/src/context/AppContext';
import type { UserRole } from '@/src/types';
import { SafeImage } from '@/src/components/SafeImage';

export interface SidebarSectionItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface DashboardShellProps {
  roleLabel: string;
  sections: SidebarSectionItem[];
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
  pageTitle: string;
  pageSubtitle?: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function DashboardShell({
  roleLabel,
  sections,
  activeSection,
  onSelectSection,
  pageTitle,
  pageSubtitle,
  headerAction,
  children,
}: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const {
    currentUser,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    switchDemoRole,
  } = useApp();
  const navigate = useNavigate();

  const roleNotifications = notifications.filter(
    (n) => n.role === 'all' || n.role === currentUser.role
  );
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const handleRoleChange = (nextRole: UserRole) => {
    switchDemoRole(nextRole);
    navigate(`/dashboard/${nextRole}`);
  };

  return (
    <div className="flex min-h-screen bg-[#F8F5EF] text-[#202722]">
      {/* Desktop Collapsible Sidebar (4–5 streamlined parent sections) */}
      <aside
        className={`hidden lg:flex flex-col border-r border-[#1A4238] bg-[#102D26] text-[#F8F5EF] transition-all duration-200 shrink-0 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#1A4238] px-4">
          <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
            <img
              src={APP_CONFIG.images.logo}
              alt="MelodySpace"
              className="h-8 w-8 rounded-lg border border-[#F8F5EF]/20 shrink-0"
              referrerPolicy="no-referrer"
            />
            {!collapsed && (
              <span className="font-serif text-lg font-semibold tracking-tight text-[#F8F5EF] whitespace-nowrap">
                {APP_CONFIG.name}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#DCE7DD]/75 hover:bg-[#1A4238] hover:text-[#F8F5EF]"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav aria-label="Workspace navigation" className="flex-1 space-y-1 p-3">
          {!collapsed && (
            <p className="px-3 pb-2 pt-1 text-xs font-medium text-[#DCE7DD]/60">
              {roleLabel}
            </p>
          )}
          {sections.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                title={collapsed ? item.label : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#C47B50] text-[#F8F5EF]'
                    : 'text-[#DCE7DD]/85 hover:bg-[#1A4238] hover:text-[#F8F5EF]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#1A4238] p-3 space-y-3">
          {!collapsed && (
            <div className="rounded-lg bg-[#0A1E19] p-3">
              <p className="text-xs text-[#DCE7DD]/65 mb-2">Demo Workspace</p>
              <div className="grid grid-cols-3 gap-1">
                {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleRoleChange(r)}
                    className={`rounded-md py-1.5 text-xs font-medium capitalize transition-colors ${
                      currentUser.role === r
                        ? 'bg-[#DCE7DD] text-[#102D26]'
                        : 'text-[#DCE7DD]/75 hover:bg-[#1A4238]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#DCE7DD]/80 hover:bg-[#1A4238] hover:text-[#F8F5EF]"
          >
            <ExternalLink className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Public Website</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0A1E19]/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex w-72 flex-col bg-[#102D26] text-[#F8F5EF]">
            <div className="flex h-16 items-center justify-between border-b border-[#1A4238] px-4">
              <span className="font-serif text-lg font-semibold">{APP_CONFIG.name}</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#1A4238]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-3">
              {sections.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${
                      active
                        ? 'bg-[#C47B50] text-[#F8F5EF]'
                        : 'text-[#DCE7DD]/85 hover:bg-[#1A4238]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="border-t border-[#1A4238] p-4 space-y-3">
              <p className="text-xs text-[#DCE7DD]/70">Switch Demo Role</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      handleRoleChange(r);
                      setMobileMenuOpen(false);
                    }}
                    className={`rounded-md py-2 text-xs font-medium capitalize ${
                      currentUser.role === r
                        ? 'bg-[#DCE7DD] text-[#102D26]'
                        : 'bg-[#0A1E19] text-[#DCE7DD]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <Link
                to="/"
                className="block text-center rounded-lg border border-[#DCE7DD]/25 py-2 text-xs font-medium text-[#F8F5EF]"
              >
                Return to Public Site
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Minimal Dashboard Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E5E0D6] bg-[#F8F5EF]/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8D1C5] text-[#102D26] lg:hidden shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="text-xs text-[#555E58] truncate">
                {roleLabel} / <span className="text-[#202722] font-medium">{pageTitle}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {headerAction}

            {/* Notifications popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label="Notifications"
                className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E0D6] bg-white text-[#202722] hover:bg-[#EFEAE0]"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C47B50] px-1 font-mono text-[10px] font-semibold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-[#E5E0D6] bg-white p-4 shadow-lg z-50">
                  <div className="flex items-center justify-between pb-3 border-b border-[#EFEAE0]">
                    <span className="text-sm font-semibold text-[#202722]">Notifications</span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs font-medium text-[#C47B50] hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="mt-2 max-h-72 space-y-2 overflow-y-auto">
                    {roleNotifications.length === 0 ? (
                      <p className="py-4 text-center text-xs text-[#555E58]">All caught up.</p>
                    ) : (
                      roleNotifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => markNotificationRead(n.id)}
                          className={`block w-full rounded-lg p-2.5 text-left transition-colors ${
                            n.read ? 'bg-white hover:bg-[#F8F5EF]' : 'bg-[#F8F5EF] hover:bg-[#EFEAE0]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#202722]">{n.title}</span>
                            <span className="text-[11px] text-[#555E58] shrink-0">{n.time}</span>
                          </div>
                          <p className="mt-1 text-xs text-[#555E58] leading-relaxed">{n.body}</p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/auth"
              className="flex items-center gap-2.5 rounded-lg border border-[#E5E0D6] bg-white py-1.5 pl-1.5 pr-3 hover:bg-[#EFEAE0]"
              title="Switch account or sign in"
            >
              <SafeImage
                src={currentUser.avatar}
                alt={currentUser.name}
                className="h-7 w-7 rounded-full object-cover"
              />
              <span className="hidden sm:inline text-xs font-medium text-[#202722] whitespace-nowrap">
                {currentUser.name}
              </span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h1 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#102D26]">
              {pageTitle}
            </h1>
            {pageSubtitle && (
              <p className="mt-1.5 text-sm text-[#555E58]">{pageSubtitle}</p>
            )}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
