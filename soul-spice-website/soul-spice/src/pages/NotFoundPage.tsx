import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="cream-linen-surface py-24 text-center text-[#073B2A]">
      <div className="mx-auto max-w-lg px-4">
        <p className="text-xs font-bold tracking-[0.14em] text-[#A34321]">404</p>
        <h1 className="mt-2 font-display text-4xl text-[#073B2A]">Page Not Found</h1>
        <p className="mt-3 text-sm text-[#073B2A]/80">
          Looks like that plate has already left the pass. Head back to our homepage or
          explore the full pop-up menu.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link
            to="/"
            className="rounded-full bg-[#FFC928] px-6 py-3 text-sm font-bold text-[#073B2A] hover:bg-[#FFB800]"
          >
            Back Home
          </Link>
          <Link
            to="/menu"
            className="rounded-full border border-[#073B2A]/20 px-6 py-3 text-sm font-semibold text-[#073B2A] hover:bg-[#073B2A]/5"
          >
            Explore Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
