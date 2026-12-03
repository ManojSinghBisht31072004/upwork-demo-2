import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { useBakery } from '@/context/BakeryContext';
import {
  formatCurrencyExact,
  formatDateLong,
  formatDateTime,
  getEventStatus,
  getRemainingStock,
} from '@/utils/format';

export function OrderPage() {
  const {
    events,
    products,
    settings,
    cart,
    cartEventId,
    cartCount,
    cartSubtotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    isLoading,
  } = useBakery();

  const [searchParams, setSearchParams] = useSearchParams();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Default to URL ?drop=, or cart's active drop, or first Open drop
  const defaultEventId = useMemo(() => {
    const fromUrl = searchParams.get('drop');
    if (fromUrl && events.some((e) => e.id === fromUrl)) return fromUrl;
    if (cartEventId && events.some((e) => e.id === cartEventId)) return cartEventId;
    const firstOpen = events.find((e) => getEventStatus(e) === 'Open');
    return firstOpen?.id ?? events[0]?.id ?? '';
  }, [searchParams, events, cartEventId]);

  const [selectedEventId, setSelectedEventId] = useState<string>(defaultEventId);

  useEffect(() => {
    const fromUrl = searchParams.get('drop');
    if (fromUrl && events.some((e) => e.id === fromUrl)) {
      setSelectedEventId(fromUrl);
    } else if (!selectedEventId && defaultEventId) {
      setSelectedEventId(defaultEventId);
    }
  }, [searchParams, events, selectedEventId, defaultEventId]);

  const selectedEvent = events.find((e) => e.id === selectedEventId) ?? events[0] ?? null;
  const eventStatus = selectedEvent ? getEventStatus(selectedEvent) : 'Closed';
  const isEventOpen = eventStatus === 'Open';

  const eventProducts = useMemo(() => {
    if (!selectedEvent) return [];
    return selectedEvent.productIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p && p.isActive));
  }, [selectedEvent, products]);

  const handleSelectEvent = (id: string) => {
    setSelectedEventId(id);
    setSearchParams({ drop: id }, { replace: true });
    setQuantities({});
  };

  const getSelectedQty = (productId: string) => quantities[productId] ?? 1;

  const setSelectedQty = (productId: string, next: number) => {
    setQuantities((prev) => ({ ...prev, [productId]: Math.max(1, next) }));
  };

  const cartForDifferentEvent =
    cart.length > 0 && selectedEvent && cartEventId !== selectedEvent.id;

  const cartEventTitle =
    events.find((e) => e.id === cartEventId)?.title ?? 'another Bread Drop';

  if (isLoading && events.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="animate-pulse space-y-6">
          <div className="h-10 w-72 bg-[#E8DEC9] rounded-lg" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-[#EFE7DA] rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-14 pb-28 lg:pb-16">
      {/* Header & Drop Switcher */}
      <div className="space-y-6 pb-8 border-b border-[#2A1E17]/10">
        <div className="max-w-2xl">
          <p className="text-xs text-[#7C685A]">Online Preorder</p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#2A1E17] mt-1">
            Order From Our Bread Drops
          </h1>
          <p className="text-sm sm:text-base text-[#5C473B] mt-2.5 leading-relaxed">
            Select an active Bread Drop below to see real-time remaining oven stock and reserve your
            loaves for West Brighton pickup.
          </p>
        </div>

        {/* Multi-Event Selector Tabs (horizontal scroll on mobile, wrapped row on tablet/desktop) */}
        <div
          className="flex sm:flex-wrap gap-2.5 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-1 snap-x"
          role="tablist"
          aria-label="Select Bread Drop"
        >
          {events.map((evt) => {
            const st = getEventStatus(evt);
            const active = evt.id === selectedEvent?.id;
            return (
              <button
                key={evt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectEvent(evt.id)}
                className={`text-left px-4 py-3 rounded-xl border transition-colors shrink-0 snap-start min-w-[230px] sm:min-w-0 ${
                  active
                    ? 'bg-[#2A1E17] text-[#FAF7F2] border-[#2A1E17]'
                    : 'bg-white text-[#2A1E17] border-[#2A1E17]/12 hover:bg-[#F3ECE1]'
                }`}
              >
                <div className="flex items-center gap-2 text-[11px]">
                  <span
                    className={`font-semibold ${
                      active
                        ? 'text-[#E8DEC9]'
                        : st === 'Open'
                          ? 'text-[#3D6B52]'
                          : st === 'Upcoming'
                            ? 'text-[#B45B3E]'
                            : 'text-[#7C685A]'
                    }`}
                  >
                    {st}
                  </span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span className={active ? 'text-[#FAF7F2]/75' : 'text-[#7C685A]'}>
                    {evt.type}
                  </span>
                </div>
                <p className="font-serif text-base mt-0.5 whitespace-nowrap">{evt.title}</p>
              </button>
            );
          })}
        </div>
      </div>

      {selectedEvent && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left / Main Menu Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Selected Event Banner Info */}
            <div className="bg-[#F3ECE1] border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#5C473B]">
                    <span
                      className={
                        isEventOpen
                          ? 'text-[#3D6B52] font-semibold'
                          : eventStatus === 'Upcoming'
                            ? 'text-[#B45B3E] font-semibold'
                            : 'text-[#7C685A] font-semibold'
                      }
                    >
                      {isEventOpen ? 'Open for Preorder' : eventStatus}
                    </span>{' '}
                    · {selectedEvent.type}
                  </p>
                  <h2 className="font-serif text-2xl text-[#2A1E17] mt-0.5">
                    {selectedEvent.title}
                  </h2>
                </div>
                <div className="text-xs text-[#5C473B] space-y-1 tabular-nums">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#B45B3E] shrink-0" />
                    <span>Pickup: {formatDateLong(selectedEvent.pickupDate)}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#B45B3E] shrink-0" />
                    <span>
                      {isEventOpen
                        ? `Closes ${formatDateTime(selectedEvent.closesAt)}`
                        : eventStatus === 'Upcoming'
                          ? `Opens ${formatDateTime(selectedEvent.opensAt)}`
                          : `Closed ${formatDateTime(selectedEvent.closesAt)}`}
                    </span>
                  </p>
                </div>
              </div>

              {!isEventOpen && (
                <div className="pt-3 border-t border-[#2A1E17]/10 flex items-start gap-2.5 text-xs text-[#2A1E17]">
                  <AlertCircle className="w-4 h-4 text-[#B45B3E] shrink-0 mt-0.5" />
                  <p>
                    {eventStatus === 'Upcoming'
                      ? `Ordering opens ${formatDateTime(selectedEvent.opensAt)}. You can preview the menu now and switch to an Open drop above to place an order today.`
                      : 'This Bread Drop is closed and no longer accepting orders. Select an Open drop above to reserve loaves.'}
                  </p>
                </div>
              )}

              {cartForDifferentEvent && isEventOpen && (
                <div className="pt-3 border-t border-[#2A1E17]/10 flex items-start gap-2.5 text-xs text-[#5C473B]">
                  <AlertCircle className="w-4 h-4 text-[#B45B3E] shrink-0 mt-0.5" />
                  <p>
                    Your bag currently holds items from <strong className="text-[#2A1E17]">{cartEventTitle}</strong>.
                    Adding an item here will start a fresh bag for {selectedEvent.title}.
                  </p>
                </div>
              )}
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {eventProducts.map((product) => {
                const remaining = getRemainingStock(selectedEvent, product.id);
                const inCartItem =
                  cartEventId === selectedEvent.id
                    ? cart.find((c) => c.productId === product.id)
                    : undefined;
                const inCartQty = inCartItem?.quantity ?? 0;
                const maxPerOrder = Math.min(remaining, settings.maxQuantityPerProduct);
                const canAddMore = Math.max(0, maxPerOrder - inCartQty);
                const isSoldOut = remaining === 0;
                const isLowStock = remaining > 0 && remaining <= settings.lowStockThreshold;
                const selectedQty = Math.min(getSelectedQty(product.id), Math.max(1, canAddMore));

                return (
                  <article
                    key={product.id}
                    className={`bg-white border border-[#2A1E17]/10 rounded-xl overflow-hidden flex flex-col justify-between ${
                      isSoldOut ? 'opacity-80' : ''
                    }`}
                  >
                    <div>
                      <div className="relative">
                        <SafeImage
                          src={product.image}
                          alt={product.name}
                          aspectClass="aspect-[4/3]"
                          className={isSoldOut ? 'grayscale-[35%]' : ''}
                        />
                        {isSoldOut && (
                          <div className="absolute inset-0 bg-[#2A1E17]/35 flex items-center justify-center">
                            <span className="px-4 py-1.5 rounded-md bg-[#FAF7F2] text-[#2A1E17] text-xs font-semibold tracking-wide">
                              Sold Out
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#7C685A]">{product.weight}</span>
                          <span
                            className={`font-medium tabular-nums ${
                              isSoldOut
                                ? 'text-[#7C685A]'
                                : isLowStock
                                  ? 'text-[#B45B3E]'
                                  : 'text-[#3D6B52]'
                            }`}
                          >
                            {isSoldOut
                              ? 'Sold Out'
                              : isLowStock
                                ? `Low Stock · Only ${remaining} left`
                                : `${remaining} available`}
                          </span>
                        </div>

                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-serif text-xl text-[#2A1E17]">{product.name}</h3>
                          <span className="text-base font-semibold text-[#2A1E17] tabular-nums shrink-0">
                            {formatCurrencyExact(product.price)}
                          </span>
                        </div>

                        <p className="text-xs text-[#5C473B] leading-relaxed">
                          {product.shortDescription}
                        </p>

                        {inCartQty > 0 && (
                          <p className="text-xs font-medium text-[#3D6B52] tabular-nums">
                            {inCartQty} currently in your bag
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-[#2A1E17]/8 flex items-center gap-3">
                      <div className="inline-flex items-center border border-[#2A1E17]/15 rounded-lg bg-[#FAF7F2]">
                        <button
                          type="button"
                          disabled={!isEventOpen || isSoldOut || selectedQty <= 1}
                          onClick={() => setSelectedQty(product.id, selectedQty - 1)}
                          aria-label={`Decrease quantity for ${product.name}`}
                          className="w-10 h-11 sm:w-9 sm:h-10 flex items-center justify-center text-[#2A1E17] hover:bg-[#EFE7DA] rounded-l-lg disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-[#2A1E17] tabular-nums">
                          {isSoldOut ? 0 : selectedQty}
                        </span>
                        <button
                          type="button"
                          disabled={!isEventOpen || isSoldOut || selectedQty >= canAddMore}
                          onClick={() => setSelectedQty(product.id, selectedQty + 1)}
                          aria-label={`Increase quantity for ${product.name}`}
                          className="w-10 h-11 sm:w-9 sm:h-10 flex items-center justify-center text-[#2A1E17] hover:bg-[#EFE7DA] rounded-r-lg disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={!isEventOpen || isSoldOut || canAddMore === 0}
                        onClick={() => {
                          addToCart(selectedEvent.id, product.id, selectedQty);
                          setSelectedQty(product.id, 1);
                        }}
                        className="flex-1 min-h-[44px] sm:min-h-[40px] px-4 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24] transition-colors disabled:bg-[#E8DEC9] disabled:text-[#7C685A] disabled:cursor-not-allowed whitespace-nowrap"
                      >
                        {!isEventOpen
                          ? eventStatus === 'Upcoming'
                            ? 'Opens Soon'
                            : 'Drop Closed'
                          : isSoldOut
                            ? 'Sold Out'
                            : canAddMore === 0
                              ? 'Max in Bag'
                              : 'Add to Bag'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Rail: Persistent Cart Summary (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 bg-white border border-[#2A1E17]/10 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#2A1E17]/10">
              <div>
                <h2 className="font-serif text-xl text-[#2A1E17]">Order Summary</h2>
                {cartEventId && (
                  <p className="text-xs text-[#7C685A] mt-0.5">{cartEventTitle}</p>
                )}
              </div>
              <span className="text-xs font-medium text-[#5C473B] tabular-nums">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <ShoppingBag className="w-6 h-6 text-[#7C685A] mx-auto" strokeWidth={1.5} />
                <p className="text-sm font-medium text-[#2A1E17]">Your bag is empty</p>
                <p className="text-xs text-[#7C685A] leading-relaxed">
                  Add loaves or bakes from an open Bread Drop to reserve your pickup slot.
                </p>
              </div>
            ) : (
              <>
                <div className="divide-y divide-[#2A1E17]/8">
                  {cart.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    const cartEvt = events.find((e) => e.id === item.eventId);
                    if (!product || !cartEvt) return null;
                    const rem = getRemainingStock(cartEvt, product.id);
                    const maxAllowed = Math.min(rem, settings.maxQuantityPerProduct);

                    return (
                      <div key={item.productId} className="py-3 first:pt-0 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium text-[#2A1E17] leading-snug">
                            {product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId)}
                            aria-label={`Remove ${product.name}`}
                            className="p-0.5 text-[#7C685A] hover:text-[#B91C1C]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#2A1E17]/15 rounded-md bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                              aria-label={`Decrease ${product.name}`}
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#EFE7DA]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={item.quantity >= maxAllowed}
                              onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                              aria-label={`Increase ${product.name}`}
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#EFE7DA] disabled:opacity-35"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#2A1E17] tabular-nums">
                            {formatCurrencyExact(product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-[#2A1E17]/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#5C473B]">Total</span>
                    <span className="font-serif text-2xl text-[#2A1E17] tabular-nums">
                      {formatCurrencyExact(cartSubtotal)}
                    </span>
                  </div>
                  <Link
                    to="/checkout"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#B45B3E] text-[#FAF7F2] text-sm font-medium hover:bg-[#94442B] transition-colors whitespace-nowrap"
                  >
                    Continue to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <p className="text-[11px] text-[#7C685A] leading-relaxed">
                    Accepted payments: {settings.acceptedPayments.join(', ')}. Final inventory is
                    revalidated on submission.
                  </p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* Compact Mobile & Tablet Sticky Checkout Bar (under 15% viewport height) */}
      {cartCount > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF7F2]/98 backdrop-blur-sm border-t border-[#2A1E17]/12 px-4 sm:px-6 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-lg">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-[#7C685A] tabular-nums truncate">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} · {cartEventTitle}
              </p>
              <p className="font-serif text-lg text-[#2A1E17] tabular-nums leading-tight">
                {formatCurrencyExact(cartSubtotal)}
              </p>
            </div>
            <Link
              to="/checkout"
              className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-lg bg-[#B45B3E] text-[#FAF7F2] text-sm font-medium hover:bg-[#94442B] transition-colors whitespace-nowrap shrink-0"
            >
              Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
