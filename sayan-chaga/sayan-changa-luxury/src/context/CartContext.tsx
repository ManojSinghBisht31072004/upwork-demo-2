import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Product, ProductVariant } from '../data/products';

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  category: string;
  vesselStyle: Product['vesselStyle'];
  variantId: string;
  variantLabel: string;
  skuPlaceholder: string;
  unitPrice: number;
  quantity: number;
  purchaseMode: 'one-time' | 'subscription-preview';
}

/**
 * Clean integration contract for a future headless WooCommerce Store API bridge
 * (e.g., GET/POST /wp-json/wc/store/v1/cart). Prototype persists locally.
 */
export interface WooCommerceCartAdapterContract {
  endpointPlaceholder: string;
  syncStatus: 'local-prototype';
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  freeShippingThreshold: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    product: Product,
    variant: ProductVariant,
    quantity?: number,
    purchaseMode?: 'one-time' | 'subscription-preview'
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'sayan_chaga_bag_v1';
const FREE_SHIPPING_THRESHOLD = 75;

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items]);

  const addItem = (
    product: Product,
    variant: ProductVariant,
    quantity = 1,
    purchaseMode: 'one-time' | 'subscription-preview' = 'one-time'
  ) => {
    const mode = product.supportsSubscriptionPreview ? purchaseMode : 'one-time';
    const key = `${product.id}__${variant.id}__${mode}`;
    const unitPrice =
      mode === 'subscription-preview'
        ? Number((variant.pricePlaceholder * 0.9).toFixed(2))
        : variant.pricePlaceholder;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          vesselStyle: product.vesselStyle,
          variantId: variant.id,
          variantLabel: variant.label,
          skuPlaceholder: variant.skuPlaceholder,
          unitPrice,
          quantity,
          purchaseMode: mode,
        },
      ];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setItems([]);

  const value = useMemo<CartContextValue>(() => {
    const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    return {
      items,
      totalCount,
      subtotal,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, isDrawerOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
