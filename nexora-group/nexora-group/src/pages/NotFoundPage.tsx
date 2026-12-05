import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSEO } from '@/hooks/useSEO';

export function NotFoundPage() {
  useSEO({
    title: 'Page Not Found',
    description: 'The requested page could not be found on the NEXORA GROUP corporate website.',
    path: '/404',
  });

  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold text-steel-600 tabular-nums">404 Error</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy-900">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          The link you followed may be outdated, or the page may have moved. Return to the homepage
          or contact our team directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 text-navy-900 text-sm font-semibold hover:bg-slate-50 transition-colors"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
