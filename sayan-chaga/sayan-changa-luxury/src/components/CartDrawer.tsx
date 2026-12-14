import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ProductVesselVisual } from './ProductVesselVisual';

export const CartDrawer: React.FC = () => {
  const {
    items,
    subtotal,
    freeShippingThreshold,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#101B17] text-[#F3EFE5] border-l border-[#A58B5E]/25 flex flex-col h-full shadow-2xl">
        <div className="px-6 py-5 border-b border-[#A58B5E]/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#A58B5E]" />
            <h2 className="font-serif text-2xl tracking-wide">Your Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="p-2 text-[#D8CBB6] hover:text-[#F3EFE5] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shipping threshold */}
        <div className="px-6 py-3.5 bg-[#172820] border-b border-[#A58B5E]/15">
          <p className="text-xs text-[#D8CBB6] mb-2">
            {remainingForFreeShipping === 0
              ? 'Your bag qualifies for complimentary domestic shipping.'
              : `Add $${remainingForFreeShipping.toFixed(2)} more for complimentary domestic shipping.`}
          </p>
          <div className="w-full h-1 bg-[#101B17] overflow-hidden">
            <div
              className="h-full bg-[#A58B5E] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 text-[#A58B5E]/60 mb-4" />
              <p className="font-serif text-2xl text-[#F3EFE5] mb-2">Your bag is empty</p>
              <p className="text-sm text-[#D8CBB6]/75 max-w-xs mb-6">
                Explore wild-harvested Siberian chaga extracts, loose birch tea, and raw chunks.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="px-6 py-3 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#D8CBB6] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#F3EFE5]/10">
              {items.map((item) => (
                <div key={item.key} className="py-4 flex gap-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeDrawer}
                    className="w-20 h-24 shrink-0 border border-[#A58B5E]/20 overflow-hidden"
                  >
                    <ProductVesselVisual
                      vesselStyle={item.vesselStyle}
                      productName={item.name}
                      className="w-full h-full !p-2"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="font-serif text-lg leading-snug text-[#F3EFE5] hover:text-[#A58B5E] transition-colors"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#D8CBB6]/60 hover:text-[#F3EFE5] p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#D8CBB6]/70 mt-0.5">
                      {item.variantLabel}
                      {item.purchaseMode === 'subscription-preview'
                        ? ' · Replenishment Preview'
                        : ''}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#A58B5E]/30">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#D8CBB6] hover:text-[#F3EFE5]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#D8CBB6] hover:text-[#F3EFE5]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm tabular-nums text-[#F3EFE5]">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#A58B5E]/20 bg-[#172820] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#D8CBB6]">Estimated Subtotal (Prototype)</span>
              <span className="font-serif text-xl tabular-nums text-[#F3EFE5]">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-[11px] text-[#D8CBB6]/65 leading-relaxed">
              Prototype cart state. Live payment, shipping rates, and inventory connect via WooCommerce at deployment.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="py-3 text-center border border-[#A58B5E]/50 text-[#F3EFE5] text-xs tracking-[0.14em] uppercase hover:border-[#A58B5E] transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/cart?checkout=preview"
                onClick={closeDrawer}
                className="py-3 text-center bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#D8CBB6] transition-colors"
              >
                Checkout Preview
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
