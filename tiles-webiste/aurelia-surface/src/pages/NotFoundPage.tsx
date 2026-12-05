import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested architectural surface or editorial guide could not be located."
      />
      <div className="pt-40 pb-28 px-5 text-center bg-[#F6F4EF] min-h-[75vh] flex flex-col items-center justify-center">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68] mb-3">
          404 · Route Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#242421] mb-4">
          Space Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#242421]/75 max-w-md mb-8">
          Explore our curated surface collections, technical product catalogue, or architectural Knowledge Centre.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3.5 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.14em]"
          >
            Return Home
          </Link>
          <Link
            to="/products"
            className="px-6 py-3.5 border border-[#242421] text-[#242421] text-xs uppercase tracking-[0.14em]"
          >
            Browse Catalogue
          </Link>
        </div>
      </div>
    </>
  );
}
