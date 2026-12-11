import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '@/src/utils/seo';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found', 'The requested page could not be found.');

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F4F6F9]">
      <div className="max-w-xl mx-auto text-center bg-white rounded-2xl p-10 border border-slate-200">
        <div className="text-sm font-bold text-[#A30D45] mb-2">404</div>
        <h1 className="text-3xl font-bold text-[#092B50] mb-3">Page not found</h1>
        <p className="text-sm text-slate-600 mb-7">
          The page you are looking for may have moved or does not exist. Explore our People,
          Process and Technology services or return to the homepage.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </section>
  );
}
