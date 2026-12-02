import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { TRAVEL_GUIDES } from '../data/guides';

export function InspirationPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [hash]);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-14">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#183D32]">
          ResaNord Magasin
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#242724] tracking-tight text-balance">
          Destinationsguider och reseinspiration
        </h1>
        <p className="text-base text-[#242724]/75 leading-relaxed">
          Fördjupningar om lugnare kuststräckor, rätt tid på året och hur du väljer boende som passar din typ av semester.
        </p>
      </div>

      <div className="space-y-16">
        {TRAVEL_GUIDES.map((guide, index) => (
          <article
            key={guide.id}
            id={guide.id}
            className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-10 border-t border-[#242724]/12"
          >
            <div
              className={`lg:col-span-6 aspect-[4/3] overflow-hidden rounded-lg bg-[#E9E1D5] ${
                index % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <ResilientImage
                src={guide.image}
                alt={guide.imageAlt}
                fallbackTitle={guide.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-[#183D32]">
                {guide.kicker} · {guide.readTime}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#242724] leading-tight">
                {guide.title}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#242724]/80 leading-relaxed">
                {guide.body.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to={`/resor?destination=${guide.destinationSlug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#183D32] hover:bg-[#122E25] text-[#F8F7F3] text-xs sm:text-sm font-semibold rounded-md transition-colors"
                >
                  Jämför resor till destinationen
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
