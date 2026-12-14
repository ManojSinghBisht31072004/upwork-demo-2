import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ProductVesselVisual } from '../components/ProductVesselVisual';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export const CartPage: React.FC = () => {
  const { items, subtotal, freeShippingThreshold, updateQuantity, removeItem, clearCart } =
    useCart();
  const [searchParams] = useSearchParams();
  const [checkoutOpen, setCheckoutOpen] = useState(searchParams.get('checkout') === 'preview');
  const [demoOrderPlaced, setDemoOrderPlaced] = useState(false);

  const remaining = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <main className="bg-[#101B17] text-[#F3EFE5] min-h-screen py-12 sm:py-16">
      <SeoHead
        title="Shopping Bag | Sayan Chaga"
        description="Review selected wild Siberian chaga formulations in your shopping bag."
        canonicalPath="/cart"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shopping Bag' }]} />

        <h1 className="font-serif text-4xl sm:text-5xl mb-8">Shopping Bag</h1>

        {demoOrderPlaced ? (
          <div className="border border-[#A58B5E]/40 bg-[#172820] p-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#A58B5E]">
              <Check className="w-4 h-4" />
              Prototype Order Recorded Locally
            </div>
            <h2 className="font-serif text-3xl text-[#F3EFE5]">
              Demo Checkout Preview Complete
            </h2>
            <p className="text-sm text-[#D8CBB6]/85 leading-relaxed">
              No payment was processed and no live WooCommerce order was transmitted. In production, this step routes directly to WooCommerce checkout &amp; payment gateways.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase"
            >
              Return to Shop <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="border border-[#A58B5E]/20 bg-[#172820]/50 p-14 text-center max-w-2xl">
            <ShoppingBag className="w-10 h-10 text-[#A58B5E]/65 mx-auto mb-4" />
            <h2 className="font-serif text-3xl mb-2">Your bag is currently empty</h2>
            <p className="text-sm text-[#D8CBB6]/75 mb-7 max-w-md mx-auto">
              Discover freeze-dried Siberian chaga extract powder, loose wild chaga tea, capsules, and raw birch chunks.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#D8CBB6] transition-colors"
            >
              Explore Formulations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 divide-y divide-[#F3EFE5]/10 border-y border-[#F3EFE5]/10">
              {items.map((item) => (
                <div key={item.key} className="py-6 flex flex-col sm:flex-row sm:items-center gap-5">
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-28 h-28 shrink-0 border border-[#A58B5E]/25 overflow-hidden"
                  >
                    <ProductVesselVisual
                      vesselStyle={item.vesselStyle}
                      productName={item.name}
                      className="w-full h-full !p-2"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#A58B5E]">
                      {item.category} · {item.skuPlaceholder}
                    </p>
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-serif text-2xl text-[#F3EFE5] hover:text-[#A58B5E] transition-colors block mt-1"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#D8CBB6]/75 mt-1">
                      {item.variantLabel}
                      {item.purchaseMode === 'subscription-preview'
                        ? ' · Replenishment Preview (-10%)'
                        : ''}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    <div className="inline-flex items-center border border-[#A58B5E]/35 bg-[#172820]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2.5 text-[#D8CBB6] hover:text-[#F3EFE5]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2.5 text-[#D8CBB6] hover:text-[#F3EFE5]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[76px]">
                      <span className="text-base font-medium tabular-nums">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="p-2 text-[#D8CBB6]/60 hover:text-[#F3EFE5]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-4 bg-[#172820] border border-[#A58B5E]/25 p-7 space-y-5">
              <h2 className="font-serif text-3xl">Order Summary</h2>
              <p className="text-xs text-[#D8CBB6]/80">
                {remaining === 0
                  ? 'Qualifies for complimentary domestic shipping.'
                  : `Add $${remaining.toFixed(2)} more for complimentary domestic shipping.`}
              </p>

              <div className="border-y border-[#F3EFE5]/10 py-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#D8CBB6]/80">Subtotal (Placeholder)</span>
                  <span className="tabular-nums font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D8CBB6]/80">Shipping</span>
                  <span className="text-[#D8CBB6]/80">
                    {remaining === 0 ? 'Complimentary' : 'Calculated at live checkout'}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-[#D8CBB6]/65 leading-relaxed">
                Frontend redesign prototype: checkout below simulates WooCommerce handoff without collecting payment credentials.
              </p>

              {!checkoutOpen ? (
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full py-3.5 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#D8CBB6] transition-colors"
                >
                  Open Checkout Preview
                </button>
              ) : (
                <div className="space-y-3 border-t border-[#A58B5E]/25 pt-4">
                  <p className="text-xs tracking-[0.14em] uppercase text-[#A58B5E]">
                    WooCommerce Handoff Preview
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setDemoOrderPlaced(true);
                    }}
                    className="w-full py-3.5 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#D8CBB6] transition-colors"
                  >
                    Simulate Order Confirmation
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
