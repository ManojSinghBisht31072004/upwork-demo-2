import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';
import type { OrderStatus } from '@/types/bakery';
import {
  formatCurrencyExact,
  formatDateTime,
  getEventStatus,
  getRemainingStock,
} from '@/utils/format';

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Ready for Pickup',
  'Completed',
  'Cancelled',
];

export function AdminOverviewPage() {
  const { orders, products, events, settings } = useBakery();

  const nonCancelledOrders = orders.filter((o) => o.status !== 'Cancelled');
  const totalRevenue = nonCancelledOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const openEvents = events.filter((e) => getEventStatus(e) === 'Open');
  const activeProducts = products.filter((p) => p.isActive);

  // Compute low-stock & sold-out alerts across Open Bread Drops
  const inventoryAlerts: Array<{
    eventId: string;
    eventTitle: string;
    productId: string;
    productName: string;
    remaining: number;
    limit: number;
  }> = [];

  for (const evt of openEvents) {
    for (const pid of evt.productIds) {
      const product = products.find((p) => p.id === pid);
      if (!product) continue;
      const remaining = getRemainingStock(evt, pid);
      const limit = evt.inventoryByProduct[pid]?.limit ?? 0;
      if (remaining <= settings.lowStockThreshold) {
        inventoryAlerts.push({
          eventId: evt.id,
          eventTitle: evt.title,
          productId: pid,
          productName: product.name,
          remaining,
          limit,
        });
      }
    }
  }

  const soldOutCount = inventoryAlerts.filter((a) => a.remaining === 0).length;
  const recentOrders = orders.slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#2A1E17]">Bakery Overview</h1>
          <p className="text-sm text-[#5C473B] mt-1">
            Live snapshot of active Staten Island Bread Drops, orders, and oven inventory.
          </p>
        </div>
        <Link
          to="/admin/drops"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          Manage Bread Drops
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Primary KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-5">
          <p className="text-xs text-[#7C685A]">Active Orders</p>
          <p className="font-serif text-2xl sm:text-3xl text-[#2A1E17] mt-2 tabular-nums">
            {nonCancelledOrders.length}
          </p>
          <p className="text-[11px] text-[#7C685A] mt-1 tabular-nums">
            {orders.length} total recorded
          </p>
        </div>

        <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-5">
          <p className="text-xs text-[#7C685A]">Confirmed Revenue</p>
          <p className="font-serif text-2xl sm:text-3xl text-[#2A1E17] mt-2 tabular-nums">
            {formatCurrencyExact(totalRevenue)}
          </p>
          <p className="text-[11px] text-[#7C685A] mt-1">Excludes cancelled orders</p>
        </div>

        <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-5">
          <p className="text-xs text-[#7C685A]">Open Bread Drops</p>
          <p className="font-serif text-2xl sm:text-3xl text-[#3D6B52] mt-2 tabular-nums">
            {openEvents.length}
          </p>
          <p className="text-[11px] text-[#7C685A] mt-1 tabular-nums">
            {events.length} total scheduled
          </p>
        </div>

        <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-5">
          <p className="text-xs text-[#7C685A]">Products Available</p>
          <p className="font-serif text-2xl sm:text-3xl text-[#2A1E17] mt-2 tabular-nums">
            {activeProducts.length}
          </p>
          <p className="text-[11px] text-[#7C685A] mt-1 tabular-nums">
            {products.length} in catalog
          </p>
        </div>

        <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:col-span-2 md:col-span-1">
          <p className="text-xs text-[#7C685A]">Sold-Out Items</p>
          <p
            className={`font-serif text-2xl sm:text-3xl mt-2 tabular-nums ${
              soldOutCount > 0 ? 'text-[#B45B3E]' : 'text-[#2A1E17]'
            }`}
          >
            {soldOutCount}
          </p>
          <p className="text-[11px] text-[#7C685A] mt-1 tabular-nums">
            {inventoryAlerts.length} low-stock alerts
          </p>
        </div>
      </div>

      {/* Middle Row: Order Status Summary + Inventory Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#2A1E17]">Order Status Summary</h2>
            <Link
              to="/admin/orders"
              className="text-xs font-medium text-[#B45B3E] hover:text-[#94442B]"
            >
              View all
            </Link>
          </div>
          <div className="space-y-3.5">
            {ORDER_STATUSES.map((status) => {
              const count = orders.filter((o) => o.status === status).length;
              const pct = orders.length > 0 ? Math.round((count / orders.length) * 100) : 0;
              const barColor =
                status === 'Completed' || status === 'Confirmed'
                  ? 'bg-[#3D6B52]'
                  : status === 'Ready for Pickup'
                    ? 'bg-[#2A1E17]'
                    : status === 'Pending'
                      ? 'bg-[#B45B3E]'
                      : 'bg-[#7C685A]/45';
              return (
                <div key={status} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#2A1E17]">{status}</span>
                    <span className="text-[#5C473B] tabular-nums">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F3ECE1] overflow-hidden">
                    <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-7 bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl text-[#2A1E17]">Inventory Alerts</h2>
              <p className="text-xs text-[#7C685A] mt-0.5">
                Items in open Bread Drops at or below {settings.lowStockThreshold} remaining.
              </p>
            </div>
            <Link
              to="/admin/catalog?tab=inventory"
              className="text-xs font-medium text-[#B45B3E] hover:text-[#94442B] whitespace-nowrap"
            >
              Manage inventory
            </Link>
          </div>

          {inventoryAlerts.length === 0 ? (
            <p className="py-8 text-sm text-[#5C473B] text-center">
              All items in open Bread Drops have comfortable stock remaining.
            </p>
          ) : (
            <div className="divide-y divide-[#2A1E17]/8">
              {inventoryAlerts.map((alert) => (
                <div
                  key={`${alert.eventId}-${alert.productId}`}
                  className="py-3 first:pt-0 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#2A1E17] truncate">
                      {alert.productName}
                    </p>
                    <p className="text-xs text-[#7C685A] truncate">{alert.eventTitle}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className={`text-xs font-semibold tabular-nums ${
                        alert.remaining === 0 ? 'text-[#B91C1C]' : 'text-[#B45B3E]'
                      }`}
                    >
                      {alert.remaining === 0 ? 'Sold Out' : `${alert.remaining} left`}
                    </p>
                    <p className="text-[11px] text-[#7C685A] tabular-nums">
                      Limit: {alert.limit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recent Orders (Mobile Cards + Tablet/Desktop Table) */}
      <section className="bg-white border border-[#2A1E17]/10 rounded-xl overflow-hidden">
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[#2A1E17]/8 flex items-center justify-between gap-3">
          <h2 className="font-serif text-xl text-[#2A1E17]">Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="text-xs font-medium text-[#B45B3E] hover:text-[#94442B] whitespace-nowrap"
          >
            Manage all orders
          </Link>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-[#2A1E17]/8">
          {recentOrders.map((order) => (
            <div key={order.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#2A1E17]">
                  {order.orderNumber}
                </span>
                <span className="text-sm font-semibold text-[#2A1E17] tabular-nums">
                  {formatCurrencyExact(order.totalAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#2A1E17] truncate">{order.customerName}</span>
                <span
                  className={`font-medium shrink-0 ${
                    order.status === 'Cancelled'
                      ? 'text-[#B91C1C]'
                      : order.status === 'Pending'
                        ? 'text-[#B45B3E]'
                        : 'text-[#3D6B52]'
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <p className="text-xs text-[#7C685A] truncate">
                {order.eventTitle} · {order.pickupSlotLabel}
              </p>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#2A1E17]/8 text-xs text-[#7C685A]">
                <th className="py-3 px-6 font-medium">Order</th>
                <th className="py-3 px-4 font-medium">Customer</th>
                <th className="py-3 px-4 font-medium">Bread Drop</th>
                <th className="py-3 px-4 font-medium">Items</th>
                <th className="py-3 px-4 font-medium">Pickup</th>
                <th className="py-3 px-4 font-medium text-right">Total</th>
                <th className="py-3 px-6 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A1E17]/8">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#FAF7F2]/70 transition-colors">
                  <td className="py-3.5 px-6 font-mono text-xs font-medium text-[#2A1E17] whitespace-nowrap">
                    {order.orderNumber}
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-[#2A1E17] whitespace-nowrap">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-[#7C685A] tabular-nums">
                      {formatDateTime(order.createdAt)}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5C473B]">{order.eventTitle}</td>
                  <td className="py-3.5 px-4 text-xs text-[#5C473B] tabular-nums">
                    {order.items.reduce((s, i) => s + i.quantity, 0)} items
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5C473B] whitespace-nowrap tabular-nums">
                    {order.pickupSlotLabel}
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold text-[#2A1E17] tabular-nums whitespace-nowrap">
                    {formatCurrencyExact(order.totalAmount)}
                  </td>
                  <td className="py-3.5 px-6 text-xs font-medium whitespace-nowrap">
                    <span
                      className={
                        order.status === 'Cancelled'
                          ? 'text-[#B91C1C]'
                          : order.status === 'Pending'
                            ? 'text-[#B45B3E]'
                            : 'text-[#3D6B52]'
                      }
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
