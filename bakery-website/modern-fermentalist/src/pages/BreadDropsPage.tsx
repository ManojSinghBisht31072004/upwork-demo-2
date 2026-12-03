import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';
import type { EventStatus } from '@/types/bakery';
import {
  formatCurrencyExact,
  formatDateLong,
  formatDateTime,
  getEventStatus,
  getRemainingStock,
} from '@/utils/format';

const STATUS_FILTERS: Array<'All' | EventStatus> = ['All', 'Open', 'Upcoming', 'Closed'];

export function BreadDropsPage() {
  const { events, products, settings } = useBakery();
  const [statusFilter, setStatusFilter] = useState<'All' | EventStatus>('All');

  const filteredEvents = useMemo(() => {
    return events
      .map((evt) => ({ evt, status: getEventStatus(evt) }))
      .filter(({ status }) => statusFilter === 'All' || status === statusFilter)
      .sort((a, b) => {
        const order: Record<EventStatus, number> = { Open: 0, Upcoming: 1, Closed: 2 };
        return order[a.status] - order[b.status];
      });
  }, [events, statusFilter]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <div className="pb-8 border-b border-[#2A1E17]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs text-[#7C685A]">Ordering Schedule</p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2A1E17] mt-1.5">
            Bread Drops & Preorder Menus
          </h1>
          <p className="text-sm sm:text-base text-[#5C473B] mt-3 leading-relaxed">
            Each Bread Drop operates on its own oven schedule, menu, and inventory cap. Multiple
            drops may run simultaneously for weekly loaves and seasonal menus.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap">
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStatusFilter(filter)}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === filter
                  ? 'bg-[#2A1E17] text-[#FAF7F2]'
                  : 'bg-[#F3ECE1] text-[#5C473B] hover:bg-[#E8DEC9] hover:text-[#2A1E17]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="mt-10 py-16 text-center bg-white border border-[#2A1E17]/10 rounded-xl px-5">
          <p className="font-serif text-xl text-[#2A1E17]">No Bread Drops in this view</p>
          <p className="text-sm text-[#5C473B] mt-2">
            Switch to All to see open, upcoming, and archived bakes.
          </p>
          <button
            type="button"
            onClick={() => setStatusFilter('All')}
            className="mt-5 min-h-[44px] px-4 py-2 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium"
          >
            Show all Bread Drops
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {filteredEvents.map(({ evt, status }) => {
            const eventProducts = evt.productIds
              .map((id) => products.find((p) => p.id === id))
              .filter((p): p is NonNullable<typeof p> => Boolean(p && p.isActive));

            const openSlots = evt.pickupSlots.filter((s) => s.bookedOrders < s.maxOrders).length;

            return (
              <article
                key={evt.id}
                className="bg-white border border-[#2A1E17]/10 rounded-2xl p-5 sm:p-8 space-y-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 lg:gap-6">
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          status === 'Open'
                            ? 'text-[#3D6B52]'
                            : status === 'Upcoming'
                              ? 'text-[#B45B3E]'
                              : 'text-[#7C685A]'
                        }`}
                      >
                        {status}
                      </span>
                      <span className="text-[#7C685A]" aria-hidden="true">·</span>
                      <span className="text-[#7C685A]">{evt.type}</span>
                      <span className="text-[#7C685A]" aria-hidden="true">·</span>
                      <span className="text-[#5C473B] tabular-nums">
                        {openSlots} of {evt.pickupSlots.length} pickup slots open
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl text-[#2A1E17]">{evt.title}</h2>
                    <p className="text-sm text-[#5C473B] leading-relaxed">{evt.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0 w-full sm:w-auto">
                    <Link
                      to={`/order?drop=${evt.id}`}
                      className={`w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                        status === 'Open'
                          ? 'bg-[#B45B3E] text-[#FAF7F2] hover:bg-[#94442B]'
                          : 'border border-[#2A1E17]/20 text-[#2A1E17] hover:bg-[#F3ECE1]'
                      }`}
                    >
                      {status === 'Open' ? 'View Menu & Order' : 'View Menu'}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Dates & Pickup Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#2A1E17]/8 text-xs text-[#5C473B]">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#B45B3E] shrink-0 mt-0.5" strokeWidth={1.6} />
                    <div>
                      <p className="font-semibold text-[#2A1E17]">Ordering Window</p>
                      <p className="mt-0.5 tabular-nums">
                        {formatDateTime(evt.opensAt)} – {formatDateTime(evt.closesAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#B45B3E] shrink-0 mt-0.5" strokeWidth={1.6} />
                    <div>
                      <p className="font-semibold text-[#2A1E17]">Pickup Date</p>
                      <p className="mt-0.5">{formatDateLong(evt.pickupDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#B45B3E] shrink-0 mt-0.5" strokeWidth={1.6} />
                    <div>
                      <p className="font-semibold text-[#2A1E17]">Pickup Location</p>
                      <p className="mt-0.5">{evt.pickupLocation}</p>
                    </div>
                  </div>
                </div>

                {/* Assigned Menu Preview */}
                <div>
                  <p className="text-xs font-medium text-[#7C685A] mb-3">
                    Menu for this drop ({eventProducts.length} items)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {eventProducts.map((product) => {
                      const remaining = getRemainingStock(evt, product.id);
                      const isLow = remaining > 0 && remaining <= settings.lowStockThreshold;
                      return (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF7F2] border border-[#2A1E17]/8"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 rounded-lg object-cover shrink-0 bg-[#EFE7DA]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-[#2A1E17] truncate">
                              {product.name}
                            </p>
                            <div className="flex items-center gap-2 text-xs mt-0.5 tabular-nums">
                              <span className="font-semibold text-[#2A1E17]">
                                {formatCurrencyExact(product.price)}
                              </span>
                              <span className="text-[#7C685A]" aria-hidden="true">·</span>
                              <span
                                className={
                                  status === 'Closed' || remaining === 0
                                    ? 'text-[#7C685A]'
                                    : isLow
                                      ? 'text-[#B45B3E] font-medium'
                                      : 'text-[#3D6B52]'
                                }
                              >
                                {status === 'Closed'
                                  ? 'Closed'
                                  : remaining === 0
                                    ? 'Sold Out'
                                    : isLow
                                      ? `Low stock (${remaining} left)`
                                      : `${remaining} left`}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
