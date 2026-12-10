import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useScrollToTop } from '@/hooks/useScrollToTop';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  useScrollToTop();

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
