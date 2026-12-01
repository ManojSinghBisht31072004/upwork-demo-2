import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ServiceCard } from '../components/ServiceCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type CategoryFilter = 'all' | 'glass' | 'exterior' | 'roof-solar';

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'glass', label: 'Glass & Windows' },
  { id: 'exterior', label: 'Exterior Surfaces' },
  { id: 'roof-solar', label: 'Roof & Solar' },
];

export function ServicesPage() {
  useDocumentTitle(
    'Services | Bluebird Windows & Maintenance Perth',
    'Explore all seven window cleaning and exterior property maintenance services offered across Perth by Bluebird Windows & Maintenance.',
  );

  const [filter, setFilter] = useState<CategoryFilter>('all');

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((service) => service.category === filter);

  return (
    <div>
      <section className="border-b border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
                Residential &amp; Commercial Services
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-5xl">
                Window Cleaning &amp; Exterior Maintenance
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#64717A] sm:text-lg">
                Select any service below to explore what is included, typical Perth care advice, and
                how to combine multiple services into one convenient quotation.
              </p>
            </div>

            <Link
              to="/quote"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#142B3B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3D52] whitespace-nowrap shrink-0"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Functional Category Filter Tabs */}
          <div className="mt-10 inline-flex flex-wrap gap-1.5 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-1">
            {FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-10 rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#142B3B] text-white'
                    : 'text-[#64717A] hover:text-[#142B3B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </div>
  );
}
