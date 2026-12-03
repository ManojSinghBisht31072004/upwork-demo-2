import { useState } from 'react';
import {
  CalendarRange,
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  Menu,
  Package,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Orders', to: '/admin/orders', icon: ClipboardList, end: false },
  { label: 'Catalog & Inventory', to: '/admin/catalog', icon: Package, end: false },
  { label: 'Drops & Pickup', to: '/admin/drops', icon: CalendarRange, end: false },
  { label: 'Site & Settings', to: '/admin/settings', icon: SlidersHorizontal, end: false },
];

export function AdminLayout() {
  const { orders } = useBakery();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const pendingCount = orders.filter((o) => o.status === 'Pending').length;

  const activeNav =
    ADMIN_NAV.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
    ) ?? ADMIN_NAV[0];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A1E17] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#2A1E17] text-[#FAF7F2] border-r border-[#2A1E17]/10">
        <div className="px-6 py-6 border-b border-[#FAF7F2]/10">
          <Link to="/admin" className="block">
            <span className="font-serif text-lg tracking-tight text-[#FAF7F2] block">
              The Modern Fermentalist
            </span>
            <span className="text-xs text-[#E8DEC9]/65 block mt-0.5">Baker Admin Portal</span>
          </Link>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 px-3 py-5 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#B45B3E] text-[#FAF7F2]'
                      : 'text-[#FAF7F2]/75 hover:bg-[#FAF7F2]/8 hover:text-[#FAF7F2]'
                  }`
                }
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.to === '/admin/orders' && pendingCount > 0 && (
                  <span className="text-xs font-mono tabular-nums text-[#FAF7F2]/85">
                    {pendingCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#FAF7F2]/10 space-y-3">
          <div className="px-2">
            <p className="text-xs font-medium text-[#FAF7F2]">Nora Castellano</p>
            <p className="text-[11px] text-[#E8DEC9]/60">Head Baker · Staten Island</p>
          </div>
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-[#FAF7F2]/20 text-xs font-medium text-[#FAF7F2] hover:bg-[#FAF7F2]/10 transition-colors whitespace-nowrap"
          >
            View Public Storefront
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2A1E17]/45"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[84vw] bg-[#2A1E17] text-[#FAF7F2] flex flex-col h-[100dvh] shadow-2xl">
            <div className="px-5 py-4 border-b border-[#FAF7F2]/10 flex items-center justify-between">
              <span className="font-serif text-base">Baker Admin</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="min-w-[44px] min-h-[44px] -mr-2 inline-flex items-center justify-center rounded-lg text-[#FAF7F2]/75 hover:text-[#FAF7F2] hover:bg-[#FAF7F2]/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between gap-3 px-3.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#B45B3E] text-[#FAF7F2]'
                          : 'text-[#FAF7F2]/75 hover:bg-[#FAF7F2]/10'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.to === '/admin/orders' && pendingCount > 0 && (
                      <span className="text-xs font-mono tabular-nums text-[#FAF7F2]/85">
                        {pendingCount}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
            <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#FAF7F2]/10">
              <Link
                to="/"
                onClick={() => setSidebarOpen(false)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-[#FAF7F2]/20 text-xs font-medium text-[#FAF7F2] hover:bg-[#FAF7F2]/10"
              >
                View Public Storefront
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#2A1E17]/10 px-4 sm:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden min-w-[44px] min-h-[44px] -ml-2 inline-flex items-center justify-center rounded-lg text-[#2A1E17] hover:bg-[#2A1E17]/5 shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#7C685A] truncate">
              <span className="hidden sm:inline">Admin</span>
              <span className="hidden sm:inline" aria-hidden="true">/</span>
              <span className="font-medium text-[#2A1E17] truncate">{activeNav.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/order"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 sm:px-3.5 py-2 rounded-lg border border-[#2A1E17]/15 bg-white text-xs font-medium text-[#2A1E17] hover:bg-[#F3ECE1] transition-colors whitespace-nowrap"
            >
              <span className="sm:hidden">Storefront</span>
              <span className="hidden sm:inline">Open Preorder Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
