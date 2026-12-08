import { APP_CONFIG } from '@/config';
import {
  createSeedEvents,
  createSeedOrders,
  SEED_COMMUNITY_EVENTS,
  SEED_FAQS,
  SEED_PRODUCTS,
  SEED_SETTINGS,
  SEED_SITE_CONTENT,
  SEED_TESTIMONIALS,
} from '@/data/seedData';
import type {
  BakerySettings,
  BreadDropEvent,
  CommunityEvent,
  ContactMessage,
  FaqItem,
  MenuApiResponse,
  Order,
  OrderItem,
  OrderStatus,
  PickupSlot,
  Product,
  SiteContent,
  SubmitOrderPayload,
  SubmitOrderResponse,
  Testimonial,
} from '@/types/bakery';
import { generateId, getEventStatus, getRemainingStock, slugify } from '@/utils/format';
import { sendToSheets } from '@/services/sheetsSync';

/**
 * Integration Architecture Layer
 * ---------------------------------------------------------------------------
 * Production target: Cloudflare Pages Functions + Google Apps Script + Google Sheets.
 *   - GET  /api/menu  -> Public active drops, catalog, authoritative prices, live stock, pickup slots.
 *   - POST /api/order -> Authoritative server-side price calculation, schedule check,
 *                        atomic inventory locking, pickup slot check, idempotency protection.
 *
 * This POC runs a faithful localStorage-backed mock service implementing the exact
 * validation, inventory locking, and duplicate-order protection contracts so the UI
 * can later switch to live HTTP endpoints without refactoring components.
 */

interface PersistedDatabase {
  version: number;
  products: Product[];
  events: BreadDropEvent[];
  orders: Order[];
  siteContent: SiteContent;
  settings: BakerySettings;
  communityEvents: CommunityEvent[];
  faqs: FaqItem[];
  testimonials: Testimonial[];
  contactMessages: ContactMessage[];
  newsletterEmails: string[];
  nextOrderSeq: number;
}

const DB_KEY = `${APP_CONFIG.storagePrefix}_db`;
const DB_VERSION = 1;

function buildInitialDb(): PersistedDatabase {
  const events = createSeedEvents();
  const orders = createSeedOrders(events);
  return {
    version: DB_VERSION,
    products: structuredClone(SEED_PRODUCTS),
    events,
    orders,
    siteContent: { ...SEED_SITE_CONTENT },
    settings: { ...SEED_SETTINGS },
    communityEvents: structuredClone(SEED_COMMUNITY_EVENTS),
    faqs: structuredClone(SEED_FAQS),
    testimonials: structuredClone(SEED_TESTIMONIALS),
    contactMessages: [],
    newsletterEmails: ['elena.marchetti@example.com', 'mvance.si@example.com'],
    nextOrderSeq: 1046,
  };
}

function readDb(): PersistedDatabase {
  try {
    const raw = window.localStorage.getItem(DB_KEY);
    if (!raw) {
      const fresh = buildInitialDb();
      writeDb(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw) as PersistedDatabase;
    if (!parsed || parsed.version !== DB_VERSION || !Array.isArray(parsed.products)) {
      const fresh = buildInitialDb();
      writeDb(fresh);
      return fresh;
    }
    return parsed;
  } catch {
    const fresh = buildInitialDb();
    writeDb(fresh);
    return fresh;
  }
}

function writeDb(db: PersistedDatabase): void {
  try {
    window.localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota exceptions in restricted browsing modes
  }
}

function simulateLatency(ms = 180): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

// ============================================================================
// PUBLIC API (Customer-facing surface — mirrors GET /api/menu & POST /api/order)
// ============================================================================

export const publicApi = {
  /**
   * GET /api/menu
   * Returns active events with computed statuses, active products, live inventory, and pickup slots.
   */
  async getMenu(): Promise<MenuApiResponse> {
    if (APP_CONFIG.apiMode === 'live' && APP_CONFIG.apiBaseUrl) {
      const res = await fetch(`${APP_CONFIG.apiBaseUrl}/api/menu`);
      if (!res.ok) throw new Error('Unable to load bakery menu.');
      return (await res.json()) as MenuApiResponse;
    }

    await simulateLatency(120);
    const db = readDb();
    const now = new Date();
    const eventsWithStatus = db.events.map((evt) => ({
      ...evt,
      status: getEventStatus(evt, now),
    }));

    return {
      generatedAt: now.toISOString(),
      mode: 'mock',
      events: eventsWithStatus,
      products: db.products.filter((p) => p.isActive),
    };
  },

  /**
   * POST /api/order
   * Enforces authoritative pricing, schedule gating, inventory locking,
   * slot capacity validation, and idempotency duplicate protection.
   */
  async submitOrder(payload: SubmitOrderPayload): Promise<SubmitOrderResponse> {
    if (APP_CONFIG.apiMode === 'live' && APP_CONFIG.apiBaseUrl) {
      const res = await fetch(`${APP_CONFIG.apiBaseUrl}/api/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body?.error || 'Order submission failed.');
      const liveResult = body as SubmitOrderResponse;
      if (!liveResult.duplicatePrevented) {
        await sendToSheets({ type: 'order', data: liveResult.order });
      }
      return liveResult;
    }

    await simulateLatency(260);
    const db = readDb();

    // 1. Duplicate submission / idempotency protection
    if (payload.idempotencyKey) {
      const existing = db.orders.find((o) => o.idempotencyKey === payload.idempotencyKey);
      if (existing) {
        return { order: existing, duplicatePrevented: true };
      }
    }

    // 2. Customer input validation
    const customerName = payload.customerName.trim();
    const customerEmail = payload.customerEmail.trim().toLowerCase();
    const customerPhone = payload.customerPhone.trim();

    if (customerName.length < 2) {
      throw new Error('Please enter your full name.');
    }
    if (!isValidEmail(customerEmail)) {
      throw new Error('Please enter a valid email address.');
    }
    if (!isValidPhone(customerPhone)) {
      throw new Error('Please enter a valid 10-digit phone number.');
    }
    if (!db.settings.acceptedPayments.includes(payload.paymentMethod)) {
      throw new Error('Selected payment method is not currently accepted.');
    }
    if (!payload.items || payload.items.length === 0) {
      throw new Error('Your cart is empty. Add at least one bake before checking out.');
    }

    // 3. Event schedule validation (reject closed or upcoming drops)
    const eventIdx = db.events.findIndex((e) => e.id === payload.eventId);
    if (eventIdx === -1) {
      throw new Error('Selected Bread Drop was not found.');
    }
    const targetEvent = db.events[eventIdx];
    const eventStatus = getEventStatus(targetEvent, new Date());
    if (eventStatus !== 'Open') {
      throw new Error(
        eventStatus === 'Upcoming'
          ? `Ordering for "${targetEvent.title}" has not opened yet.`
          : `Ordering for "${targetEvent.title}" is closed.`
      );
    }

    // 4. Pickup slot validation
    const slotIdx = targetEvent.pickupSlots.findIndex((s) => s.id === payload.pickupSlotId);
    if (slotIdx === -1) {
      throw new Error('Please choose a valid pickup time slot.');
    }
    const slot = targetEvent.pickupSlots[slotIdx];
    if (slot.bookedOrders >= slot.maxOrders) {
      throw new Error(`The ${slot.label} pickup slot is now full. Please select another time.`);
    }

    // 5. Inventory & authoritative price validation (atomic pre-check)
    const validatedItems: OrderItem[] = [];
    for (const reqItem of payload.items) {
      if (!Number.isInteger(reqItem.quantity) || reqItem.quantity <= 0) {
        throw new Error('Invalid product quantity requested.');
      }
      if (reqItem.quantity > db.settings.maxQuantityPerProduct) {
        throw new Error(
          `Maximum ${db.settings.maxQuantityPerProduct} per bake per order to keep drops fair.`
        );
      }

      const product = db.products.find((p) => p.id === reqItem.productId && p.isActive);
      if (!product || !targetEvent.productIds.includes(product.id)) {
        throw new Error('One of the items in your cart is no longer available in this Bread Drop.');
      }

      const remaining = getRemainingStock(targetEvent, product.id);
      if (remaining === 0) {
        throw new Error(`"${product.name}" just sold out. Please remove it from your cart.`);
      }
      if (reqItem.quantity > remaining) {
        throw new Error(
          `Only ${remaining} remaining for "${product.name}". Please reduce the quantity in your cart.`
        );
      }

      // Server-side authoritative pricing (never trusts client price)
      validatedItems.push({
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity: reqItem.quantity,
        lineTotal: Number((product.price * reqItem.quantity).toFixed(2)),
      });
    }

    // 6. Atomic commit: decrement inventory, book slot, create order
    for (const item of validatedItems) {
      const inv = targetEvent.inventoryByProduct[item.productId];
      if (inv) {
        inv.sold += item.quantity;
      }
    }
    slot.bookedOrders += 1;

    const totalAmount = Number(
      validatedItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2)
    );
    const nowIso = new Date().toISOString();
    const year = new Date().getFullYear();
    const orderNumber = `MF-${year}-${db.nextOrderSeq}`;
    db.nextOrderSeq += 1;

    const newOrder: Order = {
      id: generateId('ord'),
      orderNumber,
      idempotencyKey: payload.idempotencyKey || generateId('idem'),
      eventId: targetEvent.id,
      eventTitle: targetEvent.title,
      customerName,
      customerEmail,
      customerPhone,
      pickupDate: slot.date || targetEvent.pickupDate,
      pickupSlotId: slot.id,
      pickupSlotLabel: slot.label,
      paymentMethod: payload.paymentMethod,
      notes: payload.notes.trim().slice(0, 500),
      items: validatedItems,
      totalAmount,
      status: 'Pending',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    db.orders.unshift(newOrder);
    writeDb(db);

    // Save the order to the Google Sheet (queued for retry if it fails).
    await sendToSheets({ type: 'order', data: newOrder });

    return { order: newOrder, duplicatePrevented: false };
  },

  async getPublicStoreData() {
    const db = readDb();
    return {
      siteContent: db.siteContent,
      settings: db.settings,
      communityEvents: db.communityEvents,
      faqs: db.faqs,
      testimonials: db.testimonials,
    };
  },

  async getOrderByNumber(orderNumber: string): Promise<Order | null> {
    const db = readDb();
    return db.orders.find((o) => o.orderNumber === orderNumber) ?? null;
  },

  async submitContact(input: { name: string; email: string; topic: string; message: string }) {
    await simulateLatency(180);
    if (!input.name.trim() || !isValidEmail(input.email) || input.message.trim().length < 5) {
      throw new Error('Please fill out your name, a valid email, and a short message.');
    }
    const db = readDb();
    const entry: ContactMessage = {
      id: generateId('msg'),
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      topic: input.topic.trim() || 'General Inquiry',
      message: input.message.trim(),
      createdAt: new Date().toISOString(),
    };
    db.contactMessages.unshift(entry);
    writeDb(db);
    await sendToSheets({ type: 'contact', data: entry });
    return entry;
  },

  async subscribeNewsletter(email: string): Promise<{ alreadySubscribed: boolean }> {
    await simulateLatency(140);
    const cleaned = email.trim().toLowerCase();
    if (!isValidEmail(cleaned)) {
      throw new Error('Please enter a valid email address.');
    }
    const db = readDb();
    if (db.newsletterEmails.includes(cleaned)) {
      return { alreadySubscribed: true };
    }
    db.newsletterEmails.push(cleaned);
    writeDb(db);
    await sendToSheets({
      type: 'newsletter',
      data: { email: cleaned, source: typeof window !== 'undefined' ? window.location.pathname : '' },
    });
    return { alreadySubscribed: false };
  },
};

// ============================================================================
// ADMIN API (Separate internal surface for Bakery Dashboard operations)
// ============================================================================

export const adminApi = {
  getSnapshot() {
    const db = readDb();
    return {
      products: db.products,
      events: db.events,
      orders: db.orders,
      siteContent: db.siteContent,
      settings: db.settings,
      newsletterCount: db.newsletterEmails.length,
      contactMessages: db.contactMessages,
    };
  },

  createProduct(data: Omit<Product, 'id' | 'slug'>): Product {
    const db = readDb();
    const product: Product = {
      ...data,
      id: generateId('prod'),
      slug: slugify(data.name) || generateId('bake'),
    };
    db.products.push(product);
    writeDb(db);
    return product;
  },

  updateProduct(productId: string, updates: Partial<Omit<Product, 'id'>>): Product {
    const db = readDb();
    const idx = db.products.findIndex((p) => p.id === productId);
    if (idx === -1) throw new Error('Product not found.');
    db.products[idx] = {
      ...db.products[idx],
      ...updates,
      slug: updates.name ? slugify(updates.name) : db.products[idx].slug,
    };
    writeDb(db);
    return db.products[idx];
  },

  deleteProduct(productId: string): void {
    const db = readDb();
    db.products = db.products.filter((p) => p.id !== productId);
    db.events = db.events.map((evt) => {
      const nextInventory = { ...evt.inventoryByProduct };
      delete nextInventory[productId];
      return {
        ...evt,
        productIds: evt.productIds.filter((id) => id !== productId),
        inventoryByProduct: nextInventory,
      };
    });
    writeDb(db);
  },

  updateInventoryLimit(eventId: string, productId: string, newLimit: number): void {
    const db = readDb();
    const evt = db.events.find((e) => e.id === eventId);
    if (!evt) throw new Error('Bread Drop not found.');
    const current = evt.inventoryByProduct[productId] || { limit: 0, sold: 0 };
    const safeLimit = Math.max(current.sold, Math.max(0, Math.floor(newLimit)));
    evt.inventoryByProduct[productId] = { ...current, limit: safeLimit };
    if (!evt.productIds.includes(productId)) {
      evt.productIds.push(productId);
    }
    writeDb(db);
  },

  createEvent(data: Omit<BreadDropEvent, 'id' | 'slug'>): BreadDropEvent {
    const db = readDb();
    const eventId = generateId('evt');
    const event: BreadDropEvent = {
      ...data,
      id: eventId,
      slug: slugify(data.title) || eventId,
      pickupSlots: data.pickupSlots.map((slot) => ({
        ...slot,
        id: slot.id || generateId('slot'),
        eventId,
      })),
    };
    db.events.unshift(event);
    writeDb(db);
    return event;
  },

  updateEvent(eventId: string, updates: Partial<Omit<BreadDropEvent, 'id'>>): BreadDropEvent {
    const db = readDb();
    const idx = db.events.findIndex((e) => e.id === eventId);
    if (idx === -1) throw new Error('Bread Drop not found.');
    const existing = db.events[idx];
    const nextProductIds = updates.productIds ?? existing.productIds;
    const nextInventory = { ...(updates.inventoryByProduct ?? existing.inventoryByProduct) };

    for (const pid of nextProductIds) {
      if (!nextInventory[pid]) {
        const prod = db.products.find((p) => p.id === pid);
        nextInventory[pid] = {
          limit: prod?.defaultInventoryLimit ?? 12,
          sold: 0,
        };
      }
    }

    db.events[idx] = {
      ...existing,
      ...updates,
      slug: updates.title ? slugify(updates.title) : existing.slug,
      productIds: nextProductIds,
      inventoryByProduct: nextInventory,
    };
    writeDb(db);
    return db.events[idx];
  },

  deleteEvent(eventId: string): void {
    const db = readDb();
    db.events = db.events.filter((e) => e.id !== eventId);
    writeDb(db);
  },

  addPickupSlot(eventId: string, slot: Omit<PickupSlot, 'id' | 'eventId' | 'bookedOrders'>): PickupSlot {
    const db = readDb();
    const evt = db.events.find((e) => e.id === eventId);
    if (!evt) throw new Error('Bread Drop not found.');
    const created: PickupSlot = {
      ...slot,
      id: generateId('slot'),
      eventId,
      bookedOrders: 0,
    };
    evt.pickupSlots.push(created);
    writeDb(db);
    return created;
  },

  updatePickupSlot(eventId: string, slotId: string, updates: Partial<PickupSlot>): void {
    const db = readDb();
    const evt = db.events.find((e) => e.id === eventId);
    if (!evt) throw new Error('Bread Drop not found.');
    const slot = evt.pickupSlots.find((s) => s.id === slotId);
    if (!slot) throw new Error('Pickup slot not found.');
    if (updates.maxOrders !== undefined) {
      slot.maxOrders = Math.max(slot.bookedOrders, Math.floor(updates.maxOrders));
    }
    if (updates.label !== undefined) slot.label = updates.label;
    if (updates.date !== undefined) slot.date = updates.date;
    if (updates.startTime !== undefined) slot.startTime = updates.startTime;
    if (updates.endTime !== undefined) slot.endTime = updates.endTime;
    writeDb(db);
  },

  deletePickupSlot(eventId: string, slotId: string): void {
    const db = readDb();
    const evt = db.events.find((e) => e.id === eventId);
    if (!evt) throw new Error('Bread Drop not found.');
    const slot = evt.pickupSlots.find((s) => s.id === slotId);
    if (slot && slot.bookedOrders > 0) {
      throw new Error('Cannot remove a pickup slot that already has assigned orders.');
    }
    evt.pickupSlots = evt.pickupSlots.filter((s) => s.id !== slotId);
    writeDb(db);
  },

  updateOrderStatus(orderId: string, nextStatus: OrderStatus): Order {
    const db = readDb();
    const order = db.orders.find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found.');

    const prevStatus = order.status;
    if (prevStatus === nextStatus) return order;

    const evt = db.events.find((e) => e.id === order.eventId);

    // Restore stock & slot capacity when an active order is cancelled
    if (prevStatus !== 'Cancelled' && nextStatus === 'Cancelled' && evt) {
      for (const item of order.items) {
        const inv = evt.inventoryByProduct[item.productId];
        if (inv) {
          inv.sold = Math.max(0, inv.sold - item.quantity);
        }
      }
      const slot = evt.pickupSlots.find((s) => s.id === order.pickupSlotId);
      if (slot) {
        slot.bookedOrders = Math.max(0, slot.bookedOrders - 1);
      }
    }

    // Re-claim stock & slot capacity if a cancelled order is restored
    if (prevStatus === 'Cancelled' && nextStatus !== 'Cancelled' && evt) {
      for (const item of order.items) {
        const remaining = getRemainingStock(evt, item.productId);
        if (remaining < item.quantity) {
          throw new Error(
            `Cannot restore order: only ${remaining} left in stock for ${item.productName}.`
          );
        }
      }
      const slot = evt.pickupSlots.find((s) => s.id === order.pickupSlotId);
      if (slot && slot.bookedOrders >= slot.maxOrders) {
        throw new Error('Cannot restore order: original pickup slot is now full.');
      }
      for (const item of order.items) {
        const inv = evt.inventoryByProduct[item.productId];
        if (inv) inv.sold += item.quantity;
      }
      if (slot) slot.bookedOrders += 1;
    }

    order.status = nextStatus;
    order.updatedAt = new Date().toISOString();
    writeDb(db);
    return order;
  },

  updateSiteContent(updates: Partial<SiteContent>): SiteContent {
    const db = readDb();
    db.siteContent = { ...db.siteContent, ...updates };
    writeDb(db);
    return db.siteContent;
  },

  updateSettings(updates: Partial<BakerySettings>): BakerySettings {
    const db = readDb();
    db.settings = { ...db.settings, ...updates };
    writeDb(db);
    return db.settings;
  },

  resetDemoData(): void {
    const fresh = buildInitialDb();
    writeDb(fresh);
  },
};
