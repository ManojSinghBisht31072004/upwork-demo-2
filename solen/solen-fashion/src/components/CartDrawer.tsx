import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [demoOrderPlaced, setDemoOrderPlaced] = useState<{
    orderNumber: string;
    total: number;
  } | null>(null);

  if (!isOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    BRAND_CONFIG.freeShippingThreshold - subtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / BRAND_CONFIG.freeShippingThreshold) * 100)
  );
  const shippingFee =
    items.length === 0 || remainingForFreeShipping === 0 ? 0 : 12;
  const orderTotal = subtotal + shippingFee;

  const handleDemoCheckout = () => {
    const orderNumber = `SOL-${Math.floor(1000 + Math.random() * 9000)}`;
    setDemoOrderPlaced({ orderNumber, total: orderTotal });
    clearCart();
  };

  const handleClose = () => {
    setDemoOrderPlaced(null);
    closeCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={handleClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#F7F5F0] text-[#1C1B19] h-full flex flex-col shadow-2xl border-l border-[#1C1B19]/10"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#1C1B19]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#1C1B19]" />
            <h2 className="font-editorial text-xl text-[#1C1B19]">
              Your Bag ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="p-2 text-[#8C8275] hover:text-[#1C1B19] transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Complimentary Shipping Progress */}
        {!demoOrderPlaced && items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#EDE8DF] border-b border-[#1C1B19]/10">
            <p className="text-xs text-[#2B2B2B] mb-2">
              {remainingForFreeShipping === 0 ? (
                <span>
                  You unlocked <strong>complimentary US shipping</strong>.
                </span>
              ) : (
                <span>
                  Add <strong className="tabular-nums">${remainingForFreeShipping}</strong> more for
                  complimentary US shipping.
                </span>
              )}
            </p>
            <div className="w-full h-1 bg-[#DDD5C7] overflow-hidden">
              <div
                className="h-full bg-[#1C1B19] transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {demoOrderPlaced ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#4F5E4E] mx-auto" />
              <div className="space-y-1">
                <p className="text-xs tracking-[0.16em] uppercase text-[#8C8275]">
                  Prototype Order Confirmed
                </p>
                <h3 className="font-editorial text-2xl text-[#1C1B19]">
                  Order #{demoOrderPlaced.orderNumber}
                </h3>
              </div>
              <p className="text-sm text-[#575148] leading-relaxed">
                Total simulated: <strong className="tabular-nums">${demoOrderPlaced.total}</strong>.
                No real payment was processed. In production, this step routes directly
                to Shopify Checkout via the Storefront API.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 inline-flex items-center justify-center px-6 py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#2B2B2B] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 bg-[#EDE8DF] flex items-center justify-center text-[#8C8275]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-editorial text-2xl text-[#1C1B19]">
                  Your bag is currently empty.
                </h3>
                <p className="text-sm text-[#6B645B] max-w-xs">
                  Explore heavyweight organic cotton tees, French terry hoodies, and
                  daily grounding essentials.
                </p>
              </div>
              <Link
                to="/shop"
                onClick={handleClose}
                className="mt-2 inline-flex items-center justify-center px-6 py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#2B2B2B] transition-colors"
              >
                Shop the Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#1C1B19]/10">
              {items.map((item) => (
                <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={handleClose}
                    className="w-20 h-24 bg-[#EDE8DF] shrink-0 overflow-hidden"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={handleClose}
                          className="text-sm font-semibold text-[#1C1B19] hover:text-[#A8844C] transition-colors block truncate"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#6B645B] mt-0.5">
                          {item.colorName} · Size {item.size}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-[#1C1B19] tabular-nums shrink-0">
                        ${item.price * item.quantity}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <div className="inline-flex items-center border border-[#1C1B19]/15 bg-white/60">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#1C1B19] hover:bg-[#EDE8DF] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#1C1B19] hover:bg-[#EDE8DF] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex items-center gap-1 text-xs text-[#8C8275] hover:text-[#1C1B19] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {!demoOrderPlaced && items.length > 0 && (
          <div className="p-6 border-t border-[#1C1B19]/10 bg-[#EDE8DF]/70 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#575148]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#1C1B19]">
                  ${subtotal}
                </span>
              </div>
              <div className="flex justify-between text-[#575148]">
                <span>Estimated Shipping</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#1C1B19]/10 font-semibold text-[#1C1B19]">
                <span>Estimated Total</span>
                <span className="tabular-nums">${orderTotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDemoCheckout}
              className="w-full py-3.5 px-6 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#2B2B2B] transition-colors cursor-pointer min-h-[44px]"
            >
              Simulate Checkout (Demo)
            </button>
            <p className="text-[11px] text-center text-[#6B645B]">
              Demo prototype cart persisted locally · Ready for Shopify Checkout API
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
