import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Lock,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';
import type { PaymentMethod } from '@/types/bakery';
import {
  formatCurrencyExact,
  formatDateLong,
  generateId,
  getEventStatus,
  getRemainingStock,
  getSlotRemaining,
} from '@/utils/format';

export function CheckoutPage() {
  const {
    cart,
    cartEventId,
    cartSubtotal,
    events,
    products,
    settings,
    updateCartQuantity,
    removeFromCart,
    submitOrder,
  } = useBakery();

  const navigate = useNavigate();
  const activeEvent = events.find((e) => e.id === cartEventId) ?? null;

  const availableSlots = useMemo(
    () => (activeEvent ? activeEvent.pickupSlots : []),
    [activeEvent]
  );

  const firstOpenSlotId = useMemo(() => {
    return availableSlots.find((s) => s.bookedOrders < s.maxOrders)?.id ?? '';
  }, [availableSlots]);

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupSlotId, setPickupSlotId] = useState<string>(firstOpenSlotId);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    settings.acceptedPayments[0] ?? 'Zelle'
  );
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Stable idempotency key per cart fingerprint to prevent duplicate submissions
  const cartSignature = useMemo(
    () =>
      JSON.stringify(
        cart.map((c) => `${c.eventId}:${c.productId}:${c.quantity}`).sort()
      ),
    [cart]
  );
  const idempotencyKeyRef = useRef<string>(generateId('idem'));

  useEffect(() => {
    idempotencyKeyRef.current = generateId('idem');
  }, [cartSignature]);

  useEffect(() => {
    if (!pickupSlotId && firstOpenSlotId) {
      setPickupSlotId(firstOpenSlotId);
    }
  }, [pickupSlotId, firstOpenSlotId]);

  if (cart.length === 0 || !activeEvent) {
    return (
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-20 text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-[#EFE7DA] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-6 h-6 text-[#7C685A]" strokeWidth={1.6} />
        </div>
        <h1 className="font-serif text-3xl text-[#2A1E17]">Your preorder bag is empty</h1>
        <p className="text-sm text-[#5C473B] max-w-md mx-auto leading-relaxed">
          Select loaves or morning bakes from an open Bread Drop before heading to checkout.
        </p>
        <Link
          to="/order"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24] transition-colors"
        >
          Browse Open Bread Drops
        </Link>
      </div>
    );
  }

  const eventIsOpen = getEventStatus(activeEvent) === 'Open';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMessage(null);

    if (!pickupSlotId) {
      setErrorMessage('Please select an available pickup time slot.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitOrder({
        idempotencyKey: idempotencyKeyRef.current,
        eventId: activeEvent.id,
        customerName,
        customerEmail,
        customerPhone,
        pickupDate: activeEvent.pickupDate,
        pickupSlotId,
        paymentMethod,
        notes,
        items: cart.map((c) => ({ productId: c.productId, quantity: c.quantity })),
      });
      navigate(`/order-confirmation/${response.order.orderNumber}`, {
        state: { order: response.order },
        replace: true,
      });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to complete your order. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
      <Link
        to={`/order?drop=${activeEvent.id}`}
        className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-[#5C473B] hover:text-[#2A1E17] mb-5"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to {activeEvent.title}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Order Summary shows FIRST on mobile/tablet via flex order, sticky right rail on desktop */}
        <aside className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#2A1E17]/10 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="pb-4 border-b border-[#2A1E17]/10 flex items-baseline justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-serif text-xl text-[#2A1E17]">Order Summary</h2>
              <p className="text-xs text-[#7C685A] mt-0.5 truncate">
                {activeEvent.title} · {formatDateLong(activeEvent.pickupDate)}
              </p>
            </div>
            <span className="font-serif text-xl text-[#2A1E17] tabular-nums lg:hidden shrink-0">
              {formatCurrencyExact(cartSubtotal)}
            </span>
          </div>

          <div className="divide-y divide-[#2A1E17]/8">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              const remaining = getRemainingStock(activeEvent, product.id);
              const maxAllowed = Math.min(remaining, settings.maxQuantityPerProduct);

              return (
                <div key={item.productId} className="py-3.5 first:pt-0 flex items-center gap-3.5">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-lg object-cover bg-[#EFE7DA] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-[#2A1E17] truncate">{product.name}</p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1.5 -mr-1 text-[#7C685A] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#2A1E17]/15 rounded-md bg-[#FAF7F2]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                          aria-label={`Decrease ${product.name}`}
                          className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center hover:bg-[#EFE7DA]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={item.quantity >= maxAllowed}
                          onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                          aria-label={`Increase ${product.name}`}
                          className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center hover:bg-[#EFE7DA] disabled:opacity-35"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#2A1E17] tabular-nums">
                        {formatCurrencyExact(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#2A1E17]/10 space-y-2 text-sm">
            <div className="flex items-center justify-between text-[#5C473B]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatCurrencyExact(cartSubtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-[#5C473B]">
              <span>West Brighton Porch Pickup</span>
              <span>Free</span>
            </div>
            <div className="pt-3 mt-2 border-t border-[#2A1E17]/10 flex items-center justify-between">
              <span className="font-semibold text-[#2A1E17]">Grand Total</span>
              <span className="font-serif text-2xl text-[#2A1E17] tabular-nums">
                {formatCurrencyExact(cartSubtotal)}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-[#7C685A] leading-relaxed">
            Totals and stock levels are revalidated server-side upon submission to protect limited
            small-batch oven inventory.
          </p>
        </aside>

        {/* Checkout Form */}
        <form onSubmit={handleSubmit} className="order-2 lg:order-1 lg:col-span-7 space-y-6 sm:space-y-8">
          <div>
            <p className="text-xs text-[#7C685A]">Preorder Checkout</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#2A1E17] mt-1">
              Complete Your Reservation
            </h1>
          </div>

          {!eventIsOpen && (
            <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-xs text-[#991B1B] flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>
                Ordering for {activeEvent.title} has closed. New orders cannot be submitted for
                closed Bread Drops.
              </p>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-sm text-[#991B1B] flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{errorMessage}</p>
            </div>
          )}

          {/* Section 1: Customer Information */}
          <section className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl text-[#2A1E17]">1. Contact Details</h2>
            <div>
              <label htmlFor="checkout-name" className="block text-xs font-medium text-[#2A1E17] mb-1.5">
                Full Name *
              </label>
              <input
                id="checkout-name"
                type="text"
                required
                autoComplete="name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Jordan Rivera"
                className="w-full px-3.5 min-h-[44px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-email" className="block text-xs font-medium text-[#2A1E17] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="jordan@example.com"
                  className="w-full px-3.5 min-h-[44px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17]"
                />
              </div>
              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#2A1E17] mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="(718) 555-0142"
                  className="w-full px-3.5 min-h-[44px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17]"
                />
              </div>
            </div>
          </section>

          {/* Section 2: Pickup Date & Time Slot */}
          <section className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl text-[#2A1E17]">2. Pickup Window</h2>
              <span className="text-xs text-[#5C473B] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#B45B3E]" />
                {formatDateLong(activeEvent.pickupDate)}
              </span>
            </div>

            <p className="text-xs text-[#7C685A] flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#B45B3E] mt-0.5 shrink-0" />
              <span>{activeEvent.pickupLocation}</span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {availableSlots.map((slot) => {
                const spotsLeft = getSlotRemaining(slot.maxOrders, slot.bookedOrders);
                const isFull = spotsLeft === 0;
                const selected = pickupSlotId === slot.id;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={isFull}
                    onClick={() => setPickupSlotId(slot.id)}
                    className={`text-left p-4 min-h-[68px] rounded-xl border transition-colors ${
                      isFull
                        ? 'bg-[#FAF7F2] border-[#2A1E17]/10 opacity-55 cursor-not-allowed'
                        : selected
                          ? 'bg-[#2A1E17] text-[#FAF7F2] border-[#2A1E17]'
                          : 'bg-[#FAF7F2] text-[#2A1E17] border-[#2A1E17]/15 hover:border-[#2A1E17]/40'
                    }`}
                  >
                    <p className="text-sm font-semibold tabular-nums">{slot.label}</p>
                    <p
                      className={`text-xs mt-1 tabular-nums ${
                        isFull
                          ? 'text-[#7C685A]'
                          : selected
                            ? 'text-[#E8DEC9]'
                            : spotsLeft <= 2
                              ? 'text-[#B45B3E]'
                              : 'text-[#3D6B52]'
                      }`}
                    >
                      {isFull ? 'Slot Full' : `${spotsLeft} of ${slot.maxOrders} spots available`}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section 3: Payment Method & Notes */}
          <section className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-5">
            <h2 className="font-serif text-xl text-[#2A1E17]">3. Payment Method</h2>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {settings.acceptedPayments.map((method) => {
                const selected = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`min-h-[46px] px-2 sm:px-4 rounded-xl border text-sm font-medium transition-colors ${
                      selected
                        ? 'bg-[#2A1E17] text-[#FAF7F2] border-[#2A1E17]'
                        : 'bg-[#FAF7F2] text-[#2A1E17] border-[#2A1E17]/15 hover:border-[#2A1E17]/40'
                    }`}
                  >
                    {method}
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-[#F3ECE1] text-xs text-[#5C473B] leading-relaxed">
              {paymentMethod === 'Zelle' && (
                <p>
                  Send your total via Zelle to{' '}
                  <strong className="text-[#2A1E17] break-all">{settings.zelleHandle}</strong> and
                  include your order number in the memo once confirmed.
                </p>
              )}
              {paymentMethod === 'Venmo' && (
                <p>
                  Send your total via Venmo to{' '}
                  <strong className="text-[#2A1E17]">{settings.venmoHandle}</strong> with your
                  order number in the note.
                </p>
              )}
              {paymentMethod === 'Cash' && (
                <p>
                  Please bring exact cash at your scheduled pickup window in West Brighton. Your
                  loaves will be held under your full name.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="checkout-notes" className="block text-xs font-medium text-[#2A1E17] mb-1.5">
                Optional Order Notes
              </label>
              <textarea
                id="checkout-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Slicing preference, allergy notes, or pickup timing notes..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17]"
              />
            </div>
          </section>

          <button
            type="submit"
            disabled={submitting || !eventIsOpen || !pickupSlotId}
            className="w-full inline-flex items-center justify-center gap-2 px-6 min-h-[50px] rounded-xl bg-[#B45B3E] text-[#FAF7F2] text-sm font-semibold hover:bg-[#94442B] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Lock className="w-4 h-4" />
            {submitting
              ? 'Verifying stock & placing order...'
              : `Place Preorder · ${formatCurrencyExact(cartSubtotal)}`}
          </button>
        </form>
      </div>
    </div>
  );
}
