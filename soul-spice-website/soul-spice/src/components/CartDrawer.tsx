import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { SAMPLE_RATES_NOTICE } from '@/data/currencies';
import { formatPrice } from '@/utils/currency';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    currency,
    subtotalUsd,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate('/order');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Cart"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart drawer"
        onClick={closeCart}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#052E20] text-[#FFF2D8] shadow-2xl border-l border-[#FFF2D8]/15">
        <div className="flex items-center justify-between border-b border-[#FFF2D8]/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FFC928]" aria-hidden="true" />
            <h2 className="font-display text-2xl text-[#FFF2D8]">
              Your Order ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF2D8]/15 text-[#FFF2D8] hover:border-[#FFC928] hover:text-[#FFC928]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFC928]/10 text-[#FFC928]">
                <ShoppingBag className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-[#FFF2D8]">Your plate is empty</h3>
              <p className="mt-2 max-w-xs text-sm text-[#FFF2D8]/70">
                Explore our smoky jerk classics, crispy Southern comfort, and chilled tropical coolers.
              </p>
              <Link
                to="/menu"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-5 py-2.5 text-sm font-semibold text-[#073B2A] hover:bg-[#FFB800]"
              >
                <span>Browse Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="flex gap-3.5 rounded-2xl border border-[#FFF2D8]/10 bg-[#073B2A]/80 p-3.5"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[#FFF2D8] leading-snug">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#FFF2D8]/65 tabular-nums">
                          {formatPrice(item.priceUsd, currency)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from order`}
                        className="text-[#FFF2D8]/50 hover:text-[#FFC928] p-1"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#FFF2D8]/15 bg-[#042419] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#FFF2D8] hover:bg-[#FFF2D8]/10"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#FFF2D8] hover:bg-[#FFF2D8]/10"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#FFC928] tabular-nums">
                        {formatPrice(item.priceUsd * quantity, currency)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#FFF2D8]/10 bg-[#042419] px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-base">
              <span className="text-[#FFF2D8]/80">Subtotal ({currency})</span>
              <span className="text-xl font-bold text-[#FFC928] tabular-nums">
                {formatPrice(subtotalUsd, currency)}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#FFF2D8]/60">
              {SAMPLE_RATES_NOTICE}
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFC928] px-6 py-3.5 text-sm font-bold text-[#073B2A] shadow-lg transition-colors hover:bg-[#FFB800]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
