import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Search } from 'lucide-react';
import { useBakery } from '@/context/BakeryContext';
import type { OrderStatus } from '@/types/bakery';
import { formatCurrencyExact, formatDateLong, formatDateTime } from '@/utils/format';

const STATUS_OPTIONS: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Ready for Pickup',
  'Completed',
  'Cancelled',
];

export function AdminOrdersPage() {
  const { orders, events, updateOrderStatus } = useBakery();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [eventFilter, setEventFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      if (statusFilter !== 'All' && order.status !== statusFilter) return false;
      if (eventFilter !== 'All' && order.eventId !== eventFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          order.orderNumber.toLowerCase().includes(q) ||
          order.customerName.toLowerCase().includes(q) ||
          order.customerEmail.toLowerCase().includes(q) ||
          order.customerPhone.toLowerCase().includes(q) ||
          order.items.some((i) => i.productName.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [orders, statusFilter, eventFilter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#2A1E17]">Order Management</h1>
          <p className="text-sm text-[#5C473B] mt-1">
            Update fulfillment statuses, inspect pickup notes, or cancel orders to automatically
            restore Bread Drop inventory.
          </p>
        </div>
        <p className="text-xs text-[#7C685A] tabular-nums">
          Showing {filteredOrders.length} of {orders.length} orders
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7C685A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order #, customer, email, phone, or bake..."
              aria-label="Search orders"
              className="w-full pl-10 pr-4 min-h-[44px] sm:min-h-[40px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17]"
            />
          </div>
          <select
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            aria-label="Filter orders by Bread Drop"
            className="px-3.5 min-h-[44px] sm:min-h-[40px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17] md:w-64"
          >
            <option value="All">All Bread Drops</option>
            {events.map((evt) => (
              <option key={evt.id} value={evt.id}>
                {evt.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {(['All', ...STATUS_OPTIONS] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 min-h-[38px] sm:min-h-[34px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === st
                  ? 'bg-[#2A1E17] text-[#FAF7F2]'
                  : 'bg-[#F3ECE1] text-[#5C473B] hover:bg-[#E8DEC9]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List (Clean Cards on Mobile/Tablet + Aligned Table Grid on Desktop) */}
      <div className="bg-white border border-[#2A1E17]/10 rounded-xl overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="py-16 text-center px-6">
            <p className="font-serif text-xl text-[#2A1E17]">No orders match your filters</p>
            <p className="text-sm text-[#5C473B] mt-1">
              Clear your search query or select All statuses to view all orders.
            </p>
          </div>
        ) : (
          <div>
            {/* Desktop Column Header */}
            <div className="hidden lg:grid lg:grid-cols-[140px_1.2fr_1.4fr_1.1fr_80px_90px_180px] border-b border-[#2A1E17]/10 text-xs text-[#7C685A] font-medium">
              <div className="py-3.5 px-5">Order #</div>
              <div className="py-3.5 px-4">Customer</div>
              <div className="py-3.5 px-4">Products</div>
              <div className="py-3.5 px-4">Pickup</div>
              <div className="py-3.5 px-4">Payment</div>
              <div className="py-3.5 px-4 text-right">Total</div>
              <div className="py-3.5 px-5">Status</div>
            </div>

            <div className="divide-y divide-[#2A1E17]/10">
              {filteredOrders.map((order) => {
                const isExpanded = expandedId === order.id;
                const totalQty = order.items.reduce((s, i) => s + i.quantity, 0);

                return (
                  <div key={order.id}>
                    {/* Mobile & Tablet Card Row */}
                    <div className="lg:hidden p-4 sm:p-5 space-y-3 hover:bg-[#FAF7F2]/60 transition-colors">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : order.id)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2A1E17] min-h-[32px]"
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-[#B45B3E]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#7C685A]" />
                          )}
                          <span>{order.orderNumber}</span>
                        </button>
                        <div className="text-right">
                          <p className="text-base font-semibold text-[#2A1E17] tabular-nums">
                            {formatCurrencyExact(order.totalAmount)}
                          </p>
                          <p className="text-[11px] text-[#7C685A]">{order.paymentMethod}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="font-medium text-[#2A1E17]">{order.customerName}</p>
                          <p className="text-[#7C685A] truncate">{order.customerEmail}</p>
                        </div>
                        <div className="sm:text-right">
                          <p className="text-[#2A1E17]">{formatDateLong(order.pickupDate)}</p>
                          <p className="text-[#7C685A] tabular-nums">{order.pickupSlotLabel}</p>
                        </div>
                      </div>

                      <p className="text-xs text-[#5C473B]">
                        <span className="font-medium text-[#2A1E17]">{order.eventTitle}:</span>{' '}
                        {order.items.map((i) => `${i.quantity}× ${i.productName}`).join(', ')}
                      </p>

                      <div className="pt-1 flex items-center gap-3">
                        <select
                          value={order.status}
                          aria-label={`Status for order ${order.orderNumber}`}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className={`flex-1 px-3 min-h-[42px] rounded-lg border text-sm sm:text-xs font-medium bg-[#FAF7F2] ${
                            order.status === 'Cancelled'
                              ? 'border-[#DC2626]/30 text-[#B91C1C]'
                              : order.status === 'Pending'
                                ? 'border-[#B45B3E]/40 text-[#B45B3E]'
                                : 'border-[#2A1E17]/15 text-[#2A1E17]'
                          }`}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : order.id)}
                          className="px-3.5 min-h-[42px] rounded-lg border border-[#2A1E17]/15 text-xs font-medium text-[#2A1E17] hover:bg-[#F3ECE1] whitespace-nowrap"
                        >
                          {isExpanded ? 'Hide' : 'Details'}
                        </button>
                      </div>
                    </div>

                    {/* Desktop Grid Row */}
                    <div className="hidden lg:grid lg:grid-cols-[140px_1.2fr_1.4fr_1.1fr_80px_90px_180px] items-center hover:bg-[#FAF7F2]/60 transition-colors text-sm">
                      <div className="py-3.5 px-5">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : order.id)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2A1E17] hover:text-[#B45B3E]"
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                          <span>{order.orderNumber}</span>
                        </button>
                        <p className="text-[11px] text-[#7C685A] mt-0.5 tabular-nums">
                          {formatDateTime(order.createdAt)}
                        </p>
                      </div>

                      <div className="py-3.5 px-4 min-w-0">
                        <p className="font-medium text-[#2A1E17] truncate">{order.customerName}</p>
                        <p className="text-xs text-[#7C685A] truncate">{order.customerEmail}</p>
                      </div>

                      <div className="py-3.5 px-4 text-xs text-[#5C473B] min-w-0">
                        <p className="font-medium text-[#2A1E17] tabular-nums truncate">
                          {totalQty} {totalQty === 1 ? 'item' : 'items'} · {order.eventTitle}
                        </p>
                        <p className="truncate text-[#7C685A] mt-0.5">
                          {order.items.map((i) => `${i.quantity}× ${i.productName}`).join(', ')}
                        </p>
                      </div>

                      <div className="py-3.5 px-4 text-xs text-[#5C473B]">
                        <p className="text-[#2A1E17]">{formatDateLong(order.pickupDate)}</p>
                        <p className="text-[#7C685A] tabular-nums">{order.pickupSlotLabel}</p>
                      </div>

                      <div className="py-3.5 px-4 text-xs font-medium text-[#2A1E17]">
                        {order.paymentMethod}
                      </div>

                      <div className="py-3.5 px-4 text-right font-semibold text-[#2A1E17] tabular-nums">
                        {formatCurrencyExact(order.totalAmount)}
                      </div>

                      <div className="py-3.5 px-5">
                        <select
                          value={order.status}
                          aria-label={`Status for order ${order.orderNumber}`}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-medium bg-[#FAF7F2] ${
                            order.status === 'Cancelled'
                              ? 'border-[#DC2626]/30 text-[#B91C1C]'
                              : order.status === 'Pending'
                                ? 'border-[#B45B3E]/40 text-[#B45B3E]'
                                : 'border-[#2A1E17]/15 text-[#2A1E17]'
                          }`}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Shared Expanded Receipt & Actions Panel */}
                    {isExpanded && (
                      <div className="bg-[#FAF7F2] border-t border-[#2A1E17]/8 px-5 sm:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 text-xs">
                        <div className="space-y-1.5">
                          <p className="font-semibold text-[#2A1E17]">Customer Contact</p>
                          <p className="text-[#5C473B]">{order.customerName}</p>
                          <p className="text-[#5C473B] break-all">{order.customerEmail}</p>
                          <p className="text-[#5C473B] tabular-nums">{order.customerPhone}</p>
                          {order.notes && (
                            <p className="pt-2 text-[#2A1E17]">
                              <span className="font-semibold">Note: </span>
                              {order.notes}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <p className="font-semibold text-[#2A1E17]">Line Items</p>
                          {order.items.map((item) => (
                            <div
                              key={item.productId}
                              className="flex items-center justify-between text-[#5C473B] tabular-nums"
                            >
                              <span>
                                {item.quantity} × {item.productName}
                              </span>
                              <span className="font-medium text-[#2A1E17]">
                                {formatCurrencyExact(item.lineTotal)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-col justify-between items-start md:items-end gap-3">
                          <div className="md:text-right text-[#7C685A]">
                            <p>Idempotency key: {order.idempotencyKey.slice(0, 14)}</p>
                            <p className="mt-0.5 tabular-nums">
                              Updated: {formatDateTime(order.updatedAt)}
                            </p>
                          </div>
                          {order.status !== 'Cancelled' ? (
                            <button
                              type="button"
                              onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                              className="inline-flex items-center justify-center gap-1.5 w-full md:w-auto px-3.5 min-h-[42px] sm:min-h-[36px] rounded-lg border border-[#DC2626]/30 text-[#B91C1C] hover:bg-[#FEF2F2] text-xs font-medium transition-colors"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              Cancel & Restore Inventory
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => updateOrderStatus(order.id, 'Confirmed')}
                              className="inline-flex items-center justify-center gap-1.5 w-full md:w-auto px-3.5 min-h-[42px] sm:min-h-[36px] rounded-lg border border-[#2A1E17]/20 text-[#2A1E17] hover:bg-white text-xs font-medium transition-colors"
                            >
                              Re-confirm Order
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
