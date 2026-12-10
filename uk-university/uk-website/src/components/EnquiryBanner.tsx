import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface EnquiryBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
}

export function EnquiryBanner({
  title = 'Plan your university applications with a dedicated advisor',
  description = 'Speak with our counseling desk for India or China to review your academic background, compare UK, US, and Canadian options, and map your next intake.',
  primaryLabel = 'Book Free Initial Consultation',
}: EnquiryBannerProps) {
  return (
    <section className="bg-navy-900 py-14 text-white sm:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
