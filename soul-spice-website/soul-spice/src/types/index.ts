export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'CAD';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  flag: string;
  label: string;
  /** Sample exchange rate relative to 1 USD (demonstration only) */
  sampleRateFromUsd: number;
}

export type MenuCategory =
  | 'Caribbean Classics'
  | 'Southern Comfort'
  | 'Seafood'
  | 'Sides'
  | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceUsd: number;
  image: string;
  imageAlt: string;
  dietary?: string[];
  spiceLevel?: 'Mild' | 'Medium' | 'Fiery';
  featured?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface PopUpEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  neighborhood: string;
  description: string;
  image: string;
  imageAlt: string;
  directionsUrl: string;
  featured?: boolean;
  isPast?: boolean;
  highlights?: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  rating: number;
  avatar: string;
  isDemo: boolean;
}

export type FulfillmentMethod = 'pickup' | 'delivery';

export interface OrderFormValues {
  fullName: string;
  email: string;
  phone: string;
  fulfillment: FulfillmentMethod;
  pickupEventOrAddress: string;
  notes: string;
}

export interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  currency: CurrencyCode;
  subtotalUsd: number;
  serviceFeeUsd: number;
  totalUsd: number;
  items: CartItem[];
  customer: OrderFormValues;
}
