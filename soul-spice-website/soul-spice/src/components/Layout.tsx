import type { ReactNode } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function Layout({ children }: { children: ReactNode }) {
  const { lastAddedItemName, openCart, cartCount } = useStore();

  return (
    <div className="flex min-h-screen flex-col bg-[#073B2A] text-[#FFF2D8]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />

      {lastAddedItemName && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border border-[#FFC928]/40 bg-[#042419] px-4 py-3 text-sm text-[#FFF2D8] shadow-2xl"
        >
          <ShoppingBag className="h-4 w-4 text-[#FFC928] shrink-0" aria-hidden="true" />
          <span className="max-w-[220px] truncate">
            Added <strong className="text-[#FFC928]">{lastAddedItemName}</strong>
          </span>
          <button
            type="button"
            onClick={openCart}
            className="rounded-full bg-[#FFC928] px-3 py-1 text-xs font-bold text-[#073B2A] hover:bg-[#FFB800] whitespace-nowrap"
          >
            View ({cartCount})
          </button>
        </div>
      )}
    </div>
  );
}
