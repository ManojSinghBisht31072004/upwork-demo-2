import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  CreditCard,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { CurrencySelector } from '@/components/CurrencySelector';
import { SafeImage } from '@/components/SafeImage';
import { APP_CONFIG } from '@/config';
import { useStore } from '@/context/StoreContext';
import { SAMPLE_RATES_NOTICE } from '@/data/currencies';
import { UPCOMING_EVENTS } from '@/data/events';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';
import type { ConfirmedOrder, FulfillmentMethod, MenuCategory, OrderFormValues } from '@/types';
import { formatPrice } from '@/utils/currency';

const SERVICE_FEE_USD = 2.0;

export function OrderPage() {
  const {
    cart,
    currency,
    subtotalUsd,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [quickCategory, setQuickCategory] = useState<'All' | MenuCategory>('All');
  const [form, setForm] = useState<OrderFormValues>({
    fullName: '',
    email: '',
    phone: '',
    fulfillment: 'pickup',
    pickupEventOrAddress: UPCOMING_EVENTS[0].title,
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormValues, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const visibleMenu =
    quickCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === quickCategory);

  const totalUsd = cart.length > 0 ? subtotalUsd + SERVICE_FEE_USD : 0;

  const handleFulfillmentChange = (method: FulfillmentMethod) => {
    setForm((prev) => ({
      ...prev,
      fulfillment: method,
      pickupEventOrAddress:
        method === 'pickup' ? UPCOMING_EVENTS[0].title : '',
    }));
    setErrors((prev) => ({ ...prev, pickupEventOrAddress: undefined }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof OrderFormValues, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a contact phone number.';
    }
    if (!form.pickupEventOrAddress.trim()) {
      nextErrors.pickupEventOrAddress =
        form.fulfillment === 'pickup'
          ? 'Please choose a pop-up pickup location.'
          : 'Please enter a delivery street address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) return;

    const orderNum = `SS-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      currency,
      subtotalUsd,
      serviceFeeUsd: SERVICE_FEE_USD,
      totalUsd,
      items: [...cart],
      customer: { ...form },
    });
    clearCart();
  };

  if (confirmedOrder) {
    return (
      <section className="cream-linen-surface py-14 text-[#073B2A] sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#073B2A]/12 bg-[#FFFDF7] p-8 shadow-xl">
            <div className="flex items-center gap-3 text-[#073B2A]">
              <CheckCircle2 className="h-9 w-9 text-[#C85A32] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#A34321]">
                  DEMO ORDER CONFIRMATION
                </p>
                <h1 className="font-display text-3xl text-[#073B2A]">
                  Order #{confirmedOrder.orderNumber} Received
                </h1>
              </div>
            </div>

            <p className="mt-4 rounded-2xl bg-[#FFF2D8] px-4 py-3 text-xs leading-relaxed text-[#073B2A]/85">
              This is a demonstration order summary only. No real payment was charged and no
              kitchen ticket was dispatched.
            </p>

            <div className="mt-6 grid gap-3 border-y border-[#073B2A]/10 py-5 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#073B2A]/60">Customer</p>
                <p className="font-semibold text-[#073B2A]">
                  {confirmedOrder.customer.fullName}
                </p>
                <p className="text-xs text-[#073B2A]/75">{confirmedOrder.customer.email}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#073B2A]/60">
                  {confirmedOrder.customer.fulfillment === 'pickup'
                    ? 'Pop-Up Pickup'
                    : 'Local Delivery'}
                </p>
                <p className="font-semibold text-[#073B2A]">
                  {confirmedOrder.customer.pickupEventOrAddress}
                </p>
                <p className="text-xs text-[#073B2A]/75">
                  Placed at {confirmedOrder.createdAt}
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm">
              {confirmedOrder.items.map(({ item, quantity }) => (
                <li key={item.id} className="flex items-center justify-between">
                  <span>
                    <strong className="tabular-nums">{quantity}×</strong> {item.name}
                  </span>
                  <span className="font-semibold tabular-nums">
                    {formatPrice(item.priceUsd * quantity, confirmedOrder.currency)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-1.5 border-t border-[#073B2A]/10 pt-4 text-sm">
              <div className="flex justify-between text-[#073B2A]/75">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  {formatPrice(confirmedOrder.subtotalUsd, confirmedOrder.currency)}
                </span>
              </div>
              <div className="flex justify-between text-[#073B2A]/75">
                <span>Pop-Up Prep Fee (Demo)</span>
                <span className="tabular-nums">
                  {formatPrice(confirmedOrder.serviceFeeUsd, confirmedOrder.currency)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#073B2A] pt-1">
                <span>Total ({confirmedOrder.currency})</span>
                <span className="tabular-nums">
                  {formatPrice(confirmedOrder.totalUsd, confirmedOrder.currency)}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setConfirmedOrder(null)}
                className="rounded-full bg-[#FFC928] px-6 py-3 text-sm font-bold text-[#073B2A] hover:bg-[#FFB800]"
              >
                Start Another Demo Order
              </button>
              <Link
                to="/menu"
                className="rounded-full border border-[#073B2A]/20 px-6 py-3 text-sm font-semibold text-[#073B2A] hover:bg-[#073B2A]/5"
              >
                Back to Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="tropical-dark-surface border-b border-[#FFF2D8]/10 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#FFC928]">
                PRE-ORDER &amp; DEMO CHECKOUT
              </p>
              <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">
                Order Online
              </h1>
              <p className="mt-2.5 max-w-2xl text-base text-[#FFF2D8]/85">
                Build your plate, adjust quantities, switch currency, and test the demo
                pickup or delivery checkout flow.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <CurrencySelector />
              <p className="text-[11px] text-[#FFF2D8]/60 max-w-xs lg:text-right">
                {SAMPLE_RATES_NOTICE}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split: Quick Menu Picker (Left) + Cart & Checkout Form (Right) */}
      <section className="cream-linen-surface py-10 text-[#073B2A] sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left 7 Cols: Quick Add Menu */}
            <div className="lg:col-span-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-display text-3xl text-[#073B2A]">Add Dishes to Order</h2>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {(['All', ...MENU_CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setQuickCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      quickCategory === cat
                        ? 'bg-[#073B2A] text-[#FFC928]'
                        : 'bg-[#073B2A]/8 text-[#073B2A] hover:bg-[#073B2A]/15'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {visibleMenu.map((dish) => {
                  const qty = cart.find((c) => c.item.id === dish.id)?.quantity ?? 0;
                  return (
                    <article
                      key={dish.id}
                      className="flex gap-3.5 rounded-2xl border border-[#073B2A]/10 bg-[#FFFDF7] p-3.5 shadow-sm"
                    >
                      <SafeImage
                        src={dish.image}
                        alt={dish.imageAlt}
                        className="h-24 w-24 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <p className="text-[11px] font-semibold text-[#A34321]">
                            {dish.category}
                          </p>
                          <h3 className="text-sm font-bold text-[#073B2A] leading-snug line-clamp-2">
                            {dish.name}
                          </h3>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#073B2A] tabular-nums">
                            {formatPrice(dish.priceUsd, currency)}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart(dish)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-bold text-[#073B2A] hover:bg-[#FFB800] whitespace-nowrap"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                            <span>{qty > 0 ? `Add (${qty})` : 'Add'}</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Right 5 Cols: Cart + Checkout */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-[#073B2A]/12 bg-[#FFFDF7] p-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-[#073B2A]/10 pb-4">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5 text-[#C85A32]" aria-hidden="true" />
                    <h2 className="font-display text-2xl text-[#073B2A]">Your Plate</h2>
                  </div>
                  {cart.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs font-semibold text-[#A34321] hover:underline"
                    >
                      Clear Cart
                    </button>
                  )}
                </div>

                {cart.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm font-medium text-[#073B2A]/75">
                      No dishes selected yet. Tap <strong>Add</strong> on any menu item to begin
                      building your order.
                    </p>
                  </div>
                ) : (
                  <>
                    <ul className="divide-y divide-[#073B2A]/10 max-h-72 overflow-y-auto pr-1">
                      {cart.map(({ item, quantity }) => (
                        <li key={item.id} className="flex items-center justify-between gap-3 py-3.5">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-[#073B2A] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#073B2A]/65 tabular-nums">
                              {formatPrice(item.priceUsd, currency)} each
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#073B2A]/15 bg-[#FFF2D8]/50 px-2 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, quantity - 1)}
                                aria-label={`Decrease ${item.name}`}
                                className="p-1 text-[#073B2A] hover:text-[#C85A32]"
                              >
                                <Minus className="h-3 w-3" aria-hidden="true" />
                              </button>
                              <span className="min-w-[1.25rem] text-center text-xs font-bold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, quantity + 1)}
                                aria-label={`Increase ${item.name}`}
                                className="p-1 text-[#073B2A] hover:text-[#C85A32]"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>
                            <span className="w-16 text-right text-sm font-bold tabular-nums">
                              {formatPrice(item.priceUsd * quantity, currency)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1 text-[#073B2A]/45 hover:text-[#A34321]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Totals */}
                    <div className="mt-4 space-y-2 border-t border-[#073B2A]/12 pt-4 text-sm">
                      <div className="flex justify-between text-[#073B2A]/80">
                        <span>Subtotal</span>
                        <span className="font-semibold tabular-nums">
                          {formatPrice(subtotalUsd, currency)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#073B2A]/80">
                        <span>Pop-Up Prep Fee (Demo)</span>
                        <span className="font-semibold tabular-nums">
                          {formatPrice(SERVICE_FEE_USD, currency)}
                        </span>
                      </div>
                      <div className="flex justify-between text-lg font-bold text-[#073B2A] pt-1">
                        <span>Total ({currency})</span>
                        <span className="tabular-nums">{formatPrice(totalUsd, currency)}</span>
                      </div>
                    </div>

                    {/* Checkout Form */}
                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4 border-t border-[#073B2A]/12 pt-5">
                      <h3 className="text-sm font-bold tracking-wide text-[#073B2A]">
                        Pickup or Delivery Details
                      </h3>

                      {/* Pickup / Delivery Toggle */}
                      <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#073B2A]/8 p-1">
                        <button
                          type="button"
                          onClick={() => handleFulfillmentChange('pickup')}
                          className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                            form.fulfillment === 'pickup'
                              ? 'bg-[#073B2A] text-[#FFC928]'
                              : 'text-[#073B2A]'
                          }`}
                        >
                          Pop-Up Pickup
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFulfillmentChange('delivery')}
                          className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                            form.fulfillment === 'delivery'
                              ? 'bg-[#073B2A] text-[#FFC928]'
                              : 'text-[#073B2A]'
                          }`}
                        >
                          Local Delivery
                        </button>
                      </div>

                      <div>
                        <label htmlFor="order-name" className="block text-xs font-semibold text-[#073B2A]">
                          Full Name
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Jordan Ellis"
                          className="mt-1 w-full rounded-xl border border-[#073B2A]/20 bg-white px-3.5 py-2.5 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-[#A34321]">{errors.fullName}</p>
                        )}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="order-email" className="block text-xs font-semibold text-[#073B2A]">
                            Email
                          </label>
                          <input
                            id="order-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@example.com"
                            className="mt-1 w-full rounded-xl border border-[#073B2A]/20 bg-white px-3.5 py-2.5 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-[#A34321]">{errors.email}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="order-phone" className="block text-xs font-semibold text-[#073B2A]">
                            Phone
                          </label>
                          <input
                            id="order-phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+1 (555) 010-2030"
                            className="mt-1 w-full rounded-xl border border-[#073B2A]/20 bg-white px-3.5 py-2.5 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-[#A34321]">{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      {form.fulfillment === 'pickup' ? (
                        <div>
                          <label htmlFor="pickup-event" className="block text-xs font-semibold text-[#073B2A]">
                            Select Pop-Up Pickup Location
                          </label>
                          <div className="relative mt-1">
                            <MapPin
                              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C85A32]"
                              aria-hidden="true"
                            />
                            <select
                              id="pickup-event"
                              value={form.pickupEventOrAddress}
                              onChange={(e) =>
                                setForm({ ...form, pickupEventOrAddress: e.target.value })
                              }
                              className="w-full rounded-xl border border-[#073B2A]/20 bg-white py-2.5 pl-9 pr-3 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                            >
                              {UPCOMING_EVENTS.map((ev) => (
                                <option key={ev.id} value={ev.title}>
                                  {ev.title} ({ev.dateLabel})
                                </option>
                              ))}
                            </select>
                          </div>
                          {errors.pickupEventOrAddress && (
                            <p className="mt-1 text-xs text-[#A34321]">
                              {errors.pickupEventOrAddress}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div>
                          <label htmlFor="delivery-address" className="block text-xs font-semibold text-[#073B2A]">
                            Delivery Address
                          </label>
                          <input
                            id="delivery-address"
                            type="text"
                            value={form.pickupEventOrAddress}
                            onChange={(e) =>
                              setForm({ ...form, pickupEventOrAddress: e.target.value })
                            }
                            placeholder="120 Riverside Blvd, Apt 4B, New York"
                            className="mt-1 w-full rounded-xl border border-[#073B2A]/20 bg-white px-3.5 py-2.5 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                          />
                          {errors.pickupEventOrAddress && (
                            <p className="mt-1 text-xs text-[#A34321]">
                              {errors.pickupEventOrAddress}
                            </p>
                          )}
                        </div>
                      )}

                      <div>
                        <label htmlFor="order-notes" className="block text-xs font-semibold text-[#073B2A]">
                          Dietary or Spice Notes (Optional)
                        </label>
                        <textarea
                          id="order-notes"
                          rows={2}
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          placeholder="Extra jerk sauce on the side..."
                          className="mt-1 w-full rounded-xl border border-[#073B2A]/20 bg-white px-3.5 py-2 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                        />
                      </div>

                      {/* Payment Provider Readiness Notice */}
                      <div className="flex items-start gap-2.5 rounded-2xl border border-[#073B2A]/12 bg-[#FFF2D8]/70 p-3 text-xs text-[#073B2A]/85">
                        <CreditCard className="h-4 w-4 text-[#C85A32] shrink-0 mt-0.5" aria-hidden="true" />
                        <p>
                          <strong>Demo Checkout Only:</strong> Real card payments are not processed
                          in this prototype. Checkout state is structured for future Stripe{' '}
                          {APP_CONFIG.stripeReady ? '(key configured)' : '(VITE_STRIPE_PUBLIC_KEY ready)'}{' '}
                          integration.
                        </p>
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-full bg-[#FFC928] px-6 py-3.5 text-sm font-bold text-[#073B2A] shadow-md transition-colors hover:bg-[#FFB800]"
                      >
                        Place Demo Order · {formatPrice(totalUsd, currency)}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
