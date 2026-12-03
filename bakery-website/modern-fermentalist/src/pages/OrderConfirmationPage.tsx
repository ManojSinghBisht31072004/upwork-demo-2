import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Clock, MapPin, Printer } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';
import { publicApi } from '@/services/bakeryApi';
import type { Order } from '@/types/bakery';
import { formatCurrencyExact, formatDateLong, formatDateTime } from '@/utils/format';

export function OrderConfirmationPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const location = useLocation();
  const { settings } = useBakery();

  const stateOrder = (location.state as { order?: Order } | null)?.order ?? null;
  const [order, setOrder] = useState<Order | null>(stateOrder);
  const [loading, setLoading] = useState(!stateOrder);

  useEffect(() => {
    if (stateOrder || !orderNumber) {
      setLoading(false);
      return;
    }
    let active = true;
    publicApi.getOrderByNumber(orderNumber).then((found) => {
      if (active) {
        setOrder(found);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [orderNumber, stateOrder]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-20 text-center text-sm text-[#7C685A]">
        Loading your order receipt...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#2A1E17]">Order receipt not found</h1>
        <p className="text-sm text-[#5C473B]">
          We couldn’t locate order {orderNumber}. Please check your order number or browse current
          Bread Drops.
        </p>
        <Link
          to="/order"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium"
        >
          Return to Bread Drops
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <div className="bg-white border border-[#2A1E17]/12 rounded-2xl p-6 sm:p-10 space-y-8">
        {/* Confirmation Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#2A1E17]/10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3D6B52]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Order Confirmed · {order.status}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#2A1E17]">
              Thank you, {order.customerName.split(' ')[0]}
            </h1>
            <p className="text-sm text-[#5C473B]">
              Your loaves have been reserved in <strong className="text-[#2A1E17]">{order.eventTitle}</strong>.
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs text-[#7C685A]">Order Number</p>
            <p className="font-mono text-lg font-medium text-[#2A1E17] tabular-nums mt-0.5">
              {order.orderNumber}
            </p>
            <p className="text-[11px] text-[#7C685A] mt-1 tabular-nums">
              Submitted {formatDateTime(order.createdAt)}
            </p>
          </div>
        </div>

        {/* Pickup & Payment Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#2A1E17]/10 text-sm">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#7C685A]">Pickup Details</p>
            <p className="flex items-center gap-2 text-[#2A1E17] font-medium">
              <Calendar className="w-4 h-4 text-[#B45B3E] shrink-0" />
              <span>{formatDateLong(order.pickupDate)}</span>
            </p>
            <p className="flex items-center gap-2 text-[#2A1E17]">
              <Clock className="w-4 h-4 text-[#B45B3E] shrink-0" />
              <span className="tabular-nums">{order.pickupSlotLabel}</span>
            </p>
            <p className="flex items-start gap-2 text-xs text-[#5C473B] leading-relaxed">
              <MapPin className="w-4 h-4 text-[#B45B3E] shrink-0 mt-0.5" />
              <span>{settings.pickupLocation}</span>
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#7C685A]">Payment & Contact</p>
            <p className="text-[#2A1E17] font-medium">Method: {order.paymentMethod}</p>
            <p className="text-xs text-[#5C473B] leading-relaxed">
              {order.paymentMethod === 'Zelle' && (
                <>
                  Send {formatCurrencyExact(order.totalAmount)} via Zelle to{' '}
                  <strong className="text-[#2A1E17]">{settings.zelleHandle}</strong> with memo{' '}
                  <span className="font-mono">{order.orderNumber}</span>.
                </>
              )}
              {order.paymentMethod === 'Venmo' && (
                <>
                  Send {formatCurrencyExact(order.totalAmount)} via Venmo to{' '}
                  <strong className="text-[#2A1E17]">{settings.venmoHandle}</strong> with note{' '}
                  <span className="font-mono">{order.orderNumber}</span>.
                </>
              )}
              {order.paymentMethod === 'Cash' && (
                <>
                  Bring {formatCurrencyExact(order.totalAmount)} exact cash at pickup and mention
                  order <span className="font-mono">{order.orderNumber}</span>.
                </>
              )}
            </p>
            <p className="text-xs text-[#7C685A]">
              Receipt copy: {order.customerEmail} · {order.customerPhone}
            </p>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#7C685A]">Reserved Bakes</p>
          <div className="divide-y divide-[#2A1E17]/8 border-y border-[#2A1E17]/8">
            {order.items.map((item) => (
              <div
                key={item.productId}
                className="py-3.5 flex items-center justify-between gap-4 text-sm"
              >
                <div>
                  <p className="font-medium text-[#2A1E17]">{item.productName}</p>
                  <p className="text-xs text-[#7C685A] tabular-nums">
                    Qty {item.quantity} × {formatCurrencyExact(item.unitPrice)}
                  </p>
                </div>
                <p className="font-semibold text-[#2A1E17] tabular-nums">
                  {formatCurrencyExact(item.lineTotal)}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#2A1E17]">Total Due ({order.paymentMethod})</span>
            <span className="font-serif text-2xl text-[#2A1E17] tabular-nums">
              {formatCurrencyExact(order.totalAmount)}
            </span>
          </div>

          {order.notes && (
            <div className="pt-4">
              <p className="text-xs font-semibold text-[#7C685A]">Your Notes</p>
              <p className="text-sm text-[#5C473B] mt-1">{order.notes}</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#2A1E17]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              to="/order"
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap"
            >
              Back to Bread Drops
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-lg border border-[#2A1E17]/15 text-sm font-medium text-[#2A1E17] hover:bg-[#F3ECE1] transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Print Receipt
            </button>
          </div>
          <Link
            to="/admin/orders"
            className="text-center sm:text-right py-1 text-xs font-medium text-[#7C685A] hover:text-[#2A1E17] underline underline-offset-4"
          >
            Inspect in Admin Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
