import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';
import { formatCurrencyExact, formatDateLong, getRemainingStock } from '@/utils/format';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const {
    cart,
    cartEventId,
    cartSubtotal,
    events,
    products,
    settings,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useBakery();

  if (!open) return null;

  const activeEvent = events.find((e) => e.id === cartEventId) ?? null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="fixed inset-0 bg-[#2A1E17]/40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full sm:max-w-md bg-[#FAF7F2] h-[100dvh] flex flex-col border-l border-[#2A1E17]/10 shadow-2xl">
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 border-b border-[#2A1E17]/10">
          <div className="min-w-0 pr-2">
            <h2 className="font-serif text-xl text-[#2A1E17]">Your Preorder Bag</h2>
            {activeEvent && (
              <p className="text-xs text-[#7C685A] mt-0.5 truncate">
                {activeEvent.title} · Pickup {formatDateLong(activeEvent.pickupDate)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#5C473B] hover:text-[#2A1E17] hover:bg-[#2A1E17]/5 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-[#EFE7DA] flex items-center justify-center mb-4">
                <ShoppingBag className="w-5 h-5 text-[#7C685A]" strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-lg text-[#2A1E17]">Your bag is empty</h3>
              <p className="text-sm text-[#5C473B] mt-2 max-w-xs leading-relaxed">
                Explore our open Bread Drops to reserve stone-milled sourdough loaves, rosemary focaccia, and morning rolls.
              </p>
              <Link
                to="/order"
                onClick={onClose}
                className="mt-6 inline-flex items-center gap-2 px-5 min-h-[44px] rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap"
              >
                Shop Open Bread Drops
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#2A1E17]/10">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                const remaining = activeEvent ? getRemainingStock(activeEvent, product.id) : 0;
                const maxAllowed = Math.min(remaining, settings.maxQuantityPerProduct);

                return (
                  <div key={item.productId} className="py-4 first:pt-0 flex gap-3.5 sm:gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-18 h-18 sm:w-20 sm:h-20 rounded-lg object-cover bg-[#EFE7DA] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-base text-[#2A1E17] leading-snug">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          aria-label={`Remove ${product.name}`}
                          className="p-2 -mr-1.5 -mt-1 text-[#7C685A] hover:text-[#B91C1C] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#7C685A] mt-0.5 tabular-nums">
                        {formatCurrencyExact(product.price)} each · {remaining} available
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#2A1E17]/15 rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center text-[#2A1E17] hover:bg-[#F3ECE1] rounded-l-lg transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-medium text-[#2A1E17] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={item.quantity >= maxAllowed}
                            onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center text-[#2A1E17] hover:bg-[#F3ECE1] rounded-r-lg transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-3.5 h-3.5" />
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
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#2A1E17]/10 px-5 sm:px-6 py-4 sm:py-5 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-white space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5C473B]">Estimated Total</span>
              <span className="font-serif text-xl text-[#2A1E17] tabular-nums">
                {formatCurrencyExact(cartSubtotal)}
              </span>
            </div>
            <p className="text-xs text-[#7C685A] leading-relaxed">
              Pay via Zelle, Venmo, or Cash at pickup. Inventory is locked once you submit checkout.
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/checkout"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-lg bg-[#B45B3E] text-[#FAF7F2] text-sm font-medium hover:bg-[#94442B] transition-colors whitespace-nowrap"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="flex items-center justify-between pt-1">
                <Link
                  to={activeEvent ? `/order?drop=${activeEvent.id}` : '/order'}
                  onClick={onClose}
                  className="min-h-[36px] inline-flex items-center text-xs font-medium text-[#5C473B] hover:text-[#2A1E17] underline underline-offset-4"
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="min-h-[36px] inline-flex items-center text-xs text-[#7C685A] hover:text-[#B91C1C] transition-colors"
                >
                  Clear bag
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
