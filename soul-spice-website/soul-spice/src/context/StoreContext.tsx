import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { APP_CONFIG } from '@/config';
import { CURRENCIES } from '@/data/currencies';
import type { CartItem, CurrencyCode, MenuItem } from '@/types';
import { detectSuggestedCurrency } from '@/utils/currency';

interface StoreContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  suggestedCurrency: CurrencyCode;
  cart: CartItem[];
  cartCount: number;
  subtotalUsd: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: MenuItem, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  lastAddedItemName: string | null;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const SESSION_CURRENCY_KEY = 'soul_spice_session_currency';
const CART_STORAGE_KEY = 'soul_spice_cart_items';

function readInitialCurrency(): CurrencyCode {
  try {
    const saved = sessionStorage.getItem(SESSION_CURRENCY_KEY) as CurrencyCode | null;
    if (saved && CURRENCIES[saved]) return saved;
  } catch {
    // Ignore storage access errors in restricted frames
  }
  const detected = detectSuggestedCurrency();
  return CURRENCIES[detected] ? detected : APP_CONFIG.defaultCurrency;
}

function readInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [suggestedCurrency] = useState<CurrencyCode>(() => detectSuggestedCurrency());
  const [currency, setCurrencyState] = useState<CurrencyCode>(readInitialCurrency);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedItemName, setLastAddedItemName] = useState<string | null>(null);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      sessionStorage.setItem(SESSION_CURRENCY_KEY, code);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage access errors
    }
  }, [cart]);

  useEffect(() => {
    if (!lastAddedItemName) return;
    const timer = window.setTimeout(() => setLastAddedItemName(null), 2600);
    return () => window.clearTimeout(timer);
  }, [lastAddedItemName]);

  const addToCart = (item: MenuItem, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [...prev, { item, quantity }];
    });
    setLastAddedItemName(item.name);
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
      return;
    }
    setCart((prev) =>
      prev.map((entry) => (entry.item.id === itemId ? { ...entry, quantity } : entry))
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const subtotalUsd = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.item.priceUsd * entry.quantity, 0),
    [cart]
  );

  const value: StoreContextValue = {
    currency,
    setCurrency,
    suggestedCurrency,
    cart,
    cartCount,
    subtotalUsd,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    lastAddedItemName,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
