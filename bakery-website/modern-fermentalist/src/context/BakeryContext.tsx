import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { APP_CONFIG } from '@/config';
import { adminApi, publicApi } from '@/services/bakeryApi';
import type {
  BakerySettings,
  BreadDropEvent,
  CartItem,
  CommunityEvent,
  ContactMessage,
  FaqItem,
  Order,
  OrderStatus,
  PickupSlot,
  Product,
  SiteContent,
  SubmitOrderPayload,
  SubmitOrderResponse,
  Testimonial,
  ToastMessage,
} from '@/types/bakery';
import { generateId, getEventStatus, getRemainingStock } from '@/utils/format';

const CART_KEY = `${APP_CONFIG.storagePrefix}_cart`;

interface BakeryContextValue {
  // Core domain data
  products: Product[];
  events: BreadDropEvent[];
  orders: Order[];
  siteContent: SiteContent;
  settings: BakerySettings;
  communityEvents: CommunityEvent[];
  faqs: FaqItem[];
  testimonials: Testimonial[];
  contactMessages: ContactMessage[];
  newsletterCount: number;
  isLoading: boolean;

  // Cart state & actions
  cart: CartItem[];
  cartEventId: string | null;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (eventId: string, productId: string, quantity: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;

  // Customer actions
  submitOrder: (payload: SubmitOrderPayload) => Promise<SubmitOrderResponse>;
  refreshData: () => Promise<void>;

  // Admin actions
  createProduct: (data: Omit<Product, 'id' | 'slug'>) => void;
  updateProduct: (productId: string, updates: Partial<Omit<Product, 'id'>>) => void;
  deleteProduct: (productId: string) => void;
  updateInventoryLimit: (eventId: string, productId: string, newLimit: number) => void;
  createEvent: (data: Omit<BreadDropEvent, 'id' | 'slug'>) => void;
  updateEvent: (eventId: string, updates: Partial<Omit<BreadDropEvent, 'id'>>) => void;
  deleteEvent: (eventId: string) => void;
  addPickupSlot: (eventId: string, slot: Omit<PickupSlot, 'id' | 'eventId' | 'bookedOrders'>) => void;
  updatePickupSlot: (eventId: string, slotId: string, updates: Partial<PickupSlot>) => void;
  deletePickupSlot: (eventId: string, slotId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateSiteContent: (updates: Partial<SiteContent>) => void;
  updateSettings: (updates: Partial<BakerySettings>) => void;
  resetDemoData: () => void;

  // Toast notifications
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const BakeryContext = createContext<BakeryContextValue | null>(null);

function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BakeryProvider({ children }: { children: React.ReactNode }) {
  const initialSnap = adminApi.getSnapshot();
  const [products, setProducts] = useState<Product[]>(initialSnap.products);
  const [events, setEvents] = useState<BreadDropEvent[]>(initialSnap.events);
  const [orders, setOrders] = useState<Order[]>(initialSnap.orders);
  const [siteContent, setSiteContent] = useState<SiteContent>(initialSnap.siteContent);
  const [settings, setSettings] = useState<BakerySettings>(initialSnap.settings);
  const [newsletterCount, setNewsletterCount] = useState<number>(initialSnap.newsletterCount);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(
    initialSnap.contactMessages
  );
  const [communityEvents, setCommunityEvents] = useState<CommunityEvent[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = generateId('toast');
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const syncFromStore = useCallback(() => {
    const snap = adminApi.getSnapshot();
    setProducts(snap.products);
    setEvents(snap.events);
    setOrders(snap.orders);
    setSiteContent(snap.siteContent);
    setSettings(snap.settings);
    setNewsletterCount(snap.newsletterCount);
    setContactMessages(snap.contactMessages);
  }, []);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [, publicData] = await Promise.all([
        publicApi.getMenu(),
        publicApi.getPublicStoreData(),
      ]);
      syncFromStore();
      setCommunityEvents(publicData.communityEvents);
      setFaqs(publicData.faqs);
      setTestimonials(publicData.testimonials);
    } finally {
      setIsLoading(false);
    }
  }, [syncFromStore]);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const cartEventId = cart.length > 0 ? cart[0].eventId : null;

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const addToCart = useCallback(
    (eventId: string, productId: string, quantity: number) => {
      const targetEvent = events.find((e) => e.id === eventId);
      const product = products.find((p) => p.id === productId);
      if (!targetEvent || !product) return;

      if (getEventStatus(targetEvent) !== 'Open') {
        pushToast({
          type: 'error',
          title: 'Ordering closed',
          description: `"${targetEvent.title}" is not currently accepting preorders.`,
        });
        return;
      }

      const remaining = getRemainingStock(targetEvent, productId);
      if (remaining <= 0) {
        pushToast({
          type: 'error',
          title: 'Sold out',
          description: `${product.name} is sold out for this Bread Drop.`,
        });
        return;
      }

      setCart((prev) => {
        const switchingDrops = prev.length > 0 && prev[0].eventId !== eventId;
        const base = switchingDrops ? [] : prev;
        const existing = base.find((i) => i.productId === productId);
        const desiredQty = (existing ? existing.quantity : 0) + quantity;
        const maxAllowed = Math.min(remaining, settings.maxQuantityPerProduct);
        const finalQty = Math.min(desiredQty, maxAllowed);

        if (desiredQty > maxAllowed) {
          pushToast({
            type: 'info',
            title: 'Quantity adjusted to available stock',
            description: `Maximum ${maxAllowed} available for ${product.name}.`,
          });
        } else {
          pushToast({
            type: 'success',
            title: switchingDrops ? 'Switched Bread Drop & added to bag' : 'Added to your bag',
            description: `${quantity} × ${product.name}`,
          });
        }

        if (existing) {
          return base.map((i) =>
            i.productId === productId ? { ...i, quantity: finalQty } : i
          );
        }
        return [...base, { eventId, productId, quantity: finalQty }];
      });
    },
    [events, products, pushToast, settings.maxQuantityPerProduct]
  );

  const updateCartQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) => prev.filter((i) => i.productId !== productId));
        return;
      }
      setCart((prev) => {
        const item = prev.find((i) => i.productId === productId);
        if (!item) return prev;
        const evt = events.find((e) => e.id === item.eventId);
        const remaining = evt ? getRemainingStock(evt, productId) : quantity;
        const maxAllowed = Math.min(remaining, settings.maxQuantityPerProduct);
        const clamped = Math.min(quantity, maxAllowed);
        if (quantity > maxAllowed) {
          pushToast({
            type: 'info',
            title: 'Stock limit reached',
            description: `Only ${maxAllowed} available for this bake.`,
          });
        }
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: clamped } : i
        );
      });
    },
    [events, pushToast, settings.maxQuantityPerProduct]
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const submitOrder = useCallback(
    async (payload: SubmitOrderPayload) => {
      const response = await publicApi.submitOrder(payload);
      syncFromStore();
      clearCart();
      pushToast({
        type: 'success',
        title: `Order ${response.order.orderNumber} received`,
        description: `Pickup scheduled for ${response.order.pickupSlotLabel}.`,
      });
      return response;
    },
    [clearCart, pushToast, syncFromStore]
  );

  // Admin mutation wrappers with immediate state sync and toast feedback
  const createProduct = useCallback(
    (data: Omit<Product, 'id' | 'slug'>) => {
      adminApi.createProduct(data);
      syncFromStore();
      pushToast({ type: 'success', title: 'Product added', description: data.name });
    },
    [pushToast, syncFromStore]
  );

  const updateProduct = useCallback(
    (productId: string, updates: Partial<Omit<Product, 'id'>>) => {
      const updated = adminApi.updateProduct(productId, updates);
      syncFromStore();
      pushToast({ type: 'success', title: 'Product updated', description: updated.name });
    },
    [pushToast, syncFromStore]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      adminApi.deleteProduct(productId);
      syncFromStore();
      pushToast({ type: 'info', title: 'Product removed from catalog' });
    },
    [pushToast, syncFromStore]
  );

  const updateInventoryLimit = useCallback(
    (eventId: string, productId: string, newLimit: number) => {
      adminApi.updateInventoryLimit(eventId, productId, newLimit);
      syncFromStore();
      pushToast({ type: 'success', title: 'Inventory limit updated' });
    },
    [pushToast, syncFromStore]
  );

  const createEvent = useCallback(
    (data: Omit<BreadDropEvent, 'id' | 'slug'>) => {
      adminApi.createEvent(data);
      syncFromStore();
      pushToast({ type: 'success', title: 'Bread Drop created', description: data.title });
    },
    [pushToast, syncFromStore]
  );

  const updateEvent = useCallback(
    (eventId: string, updates: Partial<Omit<BreadDropEvent, 'id'>>) => {
      const updated = adminApi.updateEvent(eventId, updates);
      syncFromStore();
      pushToast({ type: 'success', title: 'Bread Drop saved', description: updated.title });
    },
    [pushToast, syncFromStore]
  );

  const deleteEvent = useCallback(
    (eventId: string) => {
      adminApi.deleteEvent(eventId);
      syncFromStore();
      pushToast({ type: 'info', title: 'Bread Drop deleted' });
    },
    [pushToast, syncFromStore]
  );

  const addPickupSlot = useCallback(
    (eventId: string, slot: Omit<PickupSlot, 'id' | 'eventId' | 'bookedOrders'>) => {
      adminApi.addPickupSlot(eventId, slot);
      syncFromStore();
      pushToast({ type: 'success', title: 'Pickup slot added', description: slot.label });
    },
    [pushToast, syncFromStore]
  );

  const updatePickupSlot = useCallback(
    (eventId: string, slotId: string, updates: Partial<PickupSlot>) => {
      adminApi.updatePickupSlot(eventId, slotId, updates);
      syncFromStore();
      pushToast({ type: 'success', title: 'Pickup slot updated' });
    },
    [pushToast, syncFromStore]
  );

  const deletePickupSlot = useCallback(
    (eventId: string, slotId: string) => {
      try {
        adminApi.deletePickupSlot(eventId, slotId);
        syncFromStore();
        pushToast({ type: 'info', title: 'Pickup slot removed' });
      } catch (err) {
        pushToast({
          type: 'error',
          title: 'Cannot delete slot',
          description: err instanceof Error ? err.message : 'Unable to remove slot.',
        });
      }
    },
    [pushToast, syncFromStore]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      try {
        const updated = adminApi.updateOrderStatus(orderId, status);
        syncFromStore();
        pushToast({
          type: 'success',
          title: `Order ${updated.orderNumber} marked ${status}`,
          description:
            status === 'Cancelled'
              ? 'Product inventory and pickup slot capacity have been restored.'
              : undefined,
        });
      } catch (err) {
        pushToast({
          type: 'error',
          title: 'Unable to update order',
          description: err instanceof Error ? err.message : 'Status update failed.',
        });
      }
    },
    [pushToast, syncFromStore]
  );

  const updateSiteContent = useCallback(
    (updates: Partial<SiteContent>) => {
      adminApi.updateSiteContent(updates);
      syncFromStore();
      pushToast({ type: 'success', title: 'Website content published' });
    },
    [pushToast, syncFromStore]
  );

  const updateSettings = useCallback(
    (updates: Partial<BakerySettings>) => {
      adminApi.updateSettings(updates);
      syncFromStore();
      pushToast({ type: 'success', title: 'Bakery settings saved' });
    },
    [pushToast, syncFromStore]
  );

  const resetDemoData = useCallback(() => {
    adminApi.resetDemoData();
    clearCart();
    syncFromStore();
    pushToast({
      type: 'info',
      title: 'Demo data reset',
      description: 'Restored initial seeded Bread Drops, products, and sample orders.',
    });
  }, [clearCart, pushToast, syncFromStore]);

  const value = useMemo<BakeryContextValue>(
    () => ({
      products,
      events,
      orders,
      siteContent,
      settings,
      communityEvents,
      faqs,
      testimonials,
      contactMessages,
      newsletterCount,
      isLoading,
      cart,
      cartEventId,
      cartCount,
      cartSubtotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      submitOrder,
      refreshData,
      createProduct,
      updateProduct,
      deleteProduct,
      updateInventoryLimit,
      createEvent,
      updateEvent,
      deleteEvent,
      addPickupSlot,
      updatePickupSlot,
      deletePickupSlot,
      updateOrderStatus,
      updateSiteContent,
      updateSettings,
      resetDemoData,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      products,
      events,
      orders,
      siteContent,
      settings,
      communityEvents,
      faqs,
      testimonials,
      contactMessages,
      newsletterCount,
      isLoading,
      cart,
      cartEventId,
      cartCount,
      cartSubtotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      submitOrder,
      refreshData,
      createProduct,
      updateProduct,
      deleteProduct,
      updateInventoryLimit,
      createEvent,
      updateEvent,
      deleteEvent,
      addPickupSlot,
      updatePickupSlot,
      deletePickupSlot,
      updateOrderStatus,
      updateSiteContent,
      updateSettings,
      resetDemoData,
      toasts,
      pushToast,
      dismissToast,
    ]
  );

  return <BakeryContext.Provider value={value}>{children}</BakeryContext.Provider>;
}

export function useBakery(): BakeryContextValue {
  const ctx = useContext(BakeryContext);
  if (!ctx) throw new Error('useBakery must be used inside BakeryProvider');
  return ctx;
}
