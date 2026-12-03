export type ProductCategory =
  | 'Sourdough Loaves'
  | 'Focaccia & Flatbreads'
  | 'Sweet Bakes'
  | 'Seasonal Specials';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  shortDescription: string;
  description: string;
  ingredients: string;
  allergens: string[];
  weight: string;
  fermentationHours: number;
  image: string;
  isActive: boolean;
  isFeatured: boolean;
  isSeasonal: boolean;
  defaultInventoryLimit: number;
  tastingNotes: string;
}

export interface PickupSlot {
  id: string;
  eventId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // e.g. "09:00"
  endTime: string; // e.g. "10:00"
  label: string; // e.g. "9:00 AM – 10:00 AM"
  maxOrders: number;
  bookedOrders: number;
}

export type EventType = 'Weekly Bread Drop' | 'Seasonal Preorder' | 'Special Event Menu';

export type EventStatus = 'Upcoming' | 'Open' | 'Closed';

export interface EventInventoryEntry {
  limit: number;
  sold: number;
}

export interface BreadDropEvent {
  id: string;
  slug: string;
  title: string;
  type: EventType;
  subtitle: string;
  description: string;
  opensAt: string; // ISO datetime string
  closesAt: string; // ISO datetime string
  pickupDate: string; // YYYY-MM-DD
  pickupLocation: string;
  isActive: boolean;
  productIds: string[];
  inventoryByProduct: Record<string, EventInventoryEntry>;
  pickupSlots: PickupSlot[];
}

export type PaymentMethod = 'Cash' | 'Zelle' | 'Venmo';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Ready for Pickup'
  | 'Completed'
  | 'Cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  idempotencyKey: string;
  eventId: string;
  eventTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  pickupDate: string;
  pickupSlotId: string;
  pickupSlotLabel: string;
  paymentMethod: PaymentMethod;
  notes: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  eventId: string;
  productId: string;
  quantity: number;
}

export interface SiteContent {
  announcementText: string;
  announcementEnabled: boolean;
  heroTitle: string;
  heroSubtitle: string;
  bakerNoteTitle: string;
  bakerNoteBody: string;
  pickupSummary: string;
  pickupHours: string;
}

export interface BakerySettings {
  bakeryName: string;
  pickupLocation: string;
  contactEmail: string;
  contactPhone: string;
  zelleHandle: string;
  venmoHandle: string;
  lowStockThreshold: number;
  maxQuantityPerProduct: number;
  acceptedPayments: PaymentMethod[];
}

export interface CommunityEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  spotsNote: string;
  linkedDropId?: string;
}

export interface FaqItem {
  id: string;
  category: 'Ordering' | 'Pickup' | 'Payment & Cancellations' | 'Bread & Care';
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  neighborhood: string;
  favoriteBake: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface MenuApiResponse {
  generatedAt: string;
  mode: 'mock' | 'live';
  events: Array<BreadDropEvent & { status: EventStatus }>;
  products: Product[];
}

export interface SubmitOrderPayload {
  idempotencyKey: string;
  eventId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  pickupDate: string;
  pickupSlotId: string;
  paymentMethod: PaymentMethod;
  notes: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
}

export interface SubmitOrderResponse {
  order: Order;
  duplicatePrevented: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}
