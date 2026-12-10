import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { EnquiryBanner } from '@/components/EnquiryBanner';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { STUDY_DESTINATIONS } from '@/data/destinations';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { DestinationSlug } from '@/types';

type FilterOption = 'all' | DestinationSlug;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Destinations' },
  { id: 'uk', label: 'United Kingdom' },
  { id: 'usa', label: 'United States' },
  { id: 'canada', label: 'Canada' },
];

export function DestinationsPage() {
  useDocumentTitle(
    'Study Destinations: UK, USA & Canada | Meridian Education',
    'Compare university degree structures, academic opportunities, intakes, and key benefits in the UK, USA, and Canada for students from India and China.',
  );

  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');

  const visibleDestinations =
    selectedFilter === 'all'
      ? STUDY_DESTINATIONS
      : STUDY_DESTINATIONS.filter((item) => item.id === selectedFilter);

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-teal-700">
            Study Destinations
          </p>
          <h1 className="mt-2 max-w-3xl text-balance font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Academic pathways in the UK, USA, and Canada
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Each destination offers distinct degree lengths, teaching styles, and post-study work
            frameworks. Compare all three or filter by country below.
          </p>

          <div
            className="mt-8 inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1"
            role="tablist"
            aria-label="Filter study destinations"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = selectedFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFilter(option.id)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    isSelected
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="divide-y divide-slate-200">
        {visibleDestinations.map((destination, index) => (
          <section
            key={destination.id}
            id={destination.id}
            className={`scroll-mt-20 py-16 sm:py-20 ${
              index % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'
            }`}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-xl border border-slate-200">
                    <ResponsiveImage
                      src={destination.image}
                      alt={destination.imageAlt}
                      aspectClassName="aspect-[4/3]"
                      fallbackLabel={`Study in ${destination.name}`}
                    />
                  </div>
                  <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-semibold text-teal-700">
                      India &amp; China Applicant Note
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {destination.applicantFocus}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold text-teal-700">
                    {destination.typicalDegrees} · {destination.mainIntakes}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                    Study in the {destination.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {destination.summary}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Post-study context: {destination.postStudyContext}.
                  </p>

                  <div className="mt-8">
                    <h3 className="font-display text-base font-bold text-navy-900">
                      Key Benefits for International Students
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {destination.keyBenefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3 text-sm text-slate-700">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-slate-200 pt-8">
                    <h3 className="font-display text-base font-bold text-navy-900">
                      Academic &amp; University Opportunities
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {destination.academicOpportunities.map((track) => (
                        <div
                          key={track.title}
                          className="rounded-lg border border-slate-200 bg-white p-4"
                        >
                          <h4 className="font-display text-sm font-bold text-navy-900">
                            {track.title}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {track.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-navy-800"
                    >
                      <span>Discuss {destination.shortLabel} options with an advisor</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <EnquiryBanner />
    </>
  );
}
