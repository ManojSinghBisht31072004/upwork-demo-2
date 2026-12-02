import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Scale, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { DestinationCard } from '../components/DestinationCard';
import { ResilientImage } from '../components/ResilientImage';
import { SearchForm } from '../components/SearchForm';
import { TravelOfferCard } from '../components/TravelOfferCard';
import { DESTINATIONS } from '../data/destinations';
import { TRAVEL_GUIDES } from '../data/guides';
import { TRAVEL_OFFERS } from '../data/offers';
import { SearchCriteria } from '../types/travel';

interface HomePageProps {
  preferredAirport: string;
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
}

export function HomePage({
  preferredAirport,
  isSaved,
  onToggleSave,
}: HomePageProps) {
  const navigate = useNavigate();

  const handleSearch = (criteria: SearchCriteria) => {
    const params = new URLSearchParams();
    if (criteria.destination && criteria.destination !== 'alla') {
      params.set('destination', criteria.destination);
    }
    if (criteria.departureAirport && criteria.departureAirport !== 'Alla flygplatser') {
      params.set('airport', criteria.departureAirport);
    }
    if (criteria.departureMonth && criteria.departureMonth !== 'all') {
      params.set('month', criteria.departureMonth);
    }
    if (criteria.durationNights > 0) {
      params.set('nights', String(criteria.durationNights));
    }
    params.set('adults', String(criteria.adults));
    if (criteria.children > 0) {
      params.set('children', String(criteria.children));
    }
    navigate(`/resor?${params.toString()}`);
  };

  const featuredOffers = TRAVEL_OFFERS.filter((o) => o.isFeatured).slice(0, 3);
  const leadGuide = TRAVEL_GUIDES[0];
  const secondaryGuides = TRAVEL_GUIDES.slice(1);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#183D32]">
        <div className="relative min-h-[540px] lg:min-h-[600px] flex items-end">
          <ResilientImage
            src="/images/hero-mediterranean-terrace.jpg"
            alt="Solbelyst stenterrass med linnesängar och utsikt över Medelhavet på Kreta"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#183D32]/90 via-[#242724]/45 to-black/25"
          />

          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-10 sm:pb-12 space-y-8">
            <div className="max-w-2xl space-y-4 text-[#F8F7F3]">
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight leading-[1.06] text-white text-balance">
                Hitta din nästa resa. Till rätt pris.
              </h1>
              <p className="text-base sm:text-lg text-[#F8F7F3]/90 leading-relaxed max-w-xl">
                Jämför semesterresor, upptäck nya destinationer och hitta erbjudandet som passar dig.
              </p>
            </div>

            <SearchForm
              variant="hero"
              initialCriteria={{
                destination: 'kreta',
                departureAirport: preferredAirport,
                departureMonth: 'all',
                durationNights: 7,
                adults: 2,
                children: 0,
              }}
              onSearch={handleSearch}
            />
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section
        id="destinationer"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#183D32]">
              Utvalda resmål
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#242724] tracking-tight">
              Populära destinationer från Sverige
            </h2>
          </div>
          <Link
            to="/resor"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D32] hover:underline whitespace-nowrap shrink-0"
          >
            Visa alla resor
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Editorial 2 + 4 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <DestinationCard destination={DESTINATIONS[0]} featured />
          <DestinationCard destination={DESTINATIONS[1]} featured />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.slice(2).map((dest) => (
            <DestinationCard key={dest.slug} destination={dest} />
          ))}
        </div>
      </section>

      {/* Recommended Holiday Packages */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#183D32]">
              Aktuella exempelerbjudanden
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#242724] tracking-tight">
              Rekommenderade paketresor
            </h2>
          </div>
          <Link
            to="/resor?destination=kreta&airport=Stockholm+Arlanda&nights=7&adults=2"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D32] hover:underline whitespace-nowrap shrink-0"
          >
            Jämför fler paketresor
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredOffers.map((offer) => (
            <TravelOfferCard
              key={offer.id}
              offer={offer}
              variant="grid"
              isSaved={isSaved(offer.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </section>

      {/* Why ResaNord */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        <div className="bg-[#E9E1D5]/55 border border-[#242724]/10 rounded-lg p-8 sm:p-12">
          <div className="max-w-xl mb-10 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#183D32]">
              Varför ResaNord
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#242724] tracking-tight text-balance">
              En lugnare väg till nästa semesterresa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            <div className="pt-5 border-t border-[#242724]/15 space-y-3">
              <div className="flex items-center justify-between text-[#183D32]">
                <span className="text-xs font-semibold tabular-nums">01</span>
                <Scale className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#242724]">
                Jämför flera reseerbjudanden
              </h3>
              <p className="text-sm text-[#242724]/75 leading-relaxed">
                Se flyg och hotell från etablerade svenska och nordiska researrangörer samlat i en och samma tydliga översikt.
              </p>
            </div>

            <div className="pt-5 border-t border-[#242724]/15 space-y-3">
              <div className="flex items-center justify-between text-[#183D32]">
                <span className="text-xs font-semibold tabular-nums">02</span>
                <SlidersHorizontal className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#242724]">
                Hitta priser som passar din budget
              </h3>
              <p className="text-sm text-[#242724]/75 leading-relaxed">
                Filtrera enkelt på avreseflygplats, måltider, strandavstånd och totalpris per person utan dolda avgifter.
              </p>
            </div>

            <div className="pt-5 border-t border-[#242724]/15 space-y-3">
              <div className="flex items-center justify-between text-[#183D32]">
                <span className="text-xs font-semibold tabular-nums">03</span>
                <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#242724]">
                Boka tryggt hos researrangören
              </h3>
              <p className="text-sm text-[#242724]/75 leading-relaxed">
                När du valt din resa skickas du vidare direkt till arrangören för att slutföra bokningen under svensk paketreselag.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Inspiration */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#183D32]">
              Redaktionella guider
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#242724] tracking-tight">
              Reseinspiration
            </h2>
          </div>
          <Link
            to="/inspiration"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D32] hover:underline whitespace-nowrap shrink-0"
          >
            Läs alla guider
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Lead Editorial Story */}
          <Link
            to={`/inspiration#${leadGuide.id}`}
            className="lg:col-span-7 group bg-white border border-[#242724]/10 rounded-lg overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#E9E1D5]">
              <ResilientImage
                src={leadGuide.image}
                alt={leadGuide.imageAlt}
                fallbackTitle={leadGuide.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#183D32]">
                  {leadGuide.kicker} · {leadGuide.readTime}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724] group-hover:text-[#183D32] transition-colors leading-snug">
                  {leadGuide.title}
                </h3>
                <p className="text-sm text-[#242724]/75 leading-relaxed">
                  {leadGuide.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183D32] pt-3">
                Läs guiden
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Secondary Guides */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondaryGuides.map((guide) => (
              <Link
                key={guide.id}
                to={`/inspiration#${guide.id}`}
                className="group bg-white border border-[#242724]/10 rounded-lg overflow-hidden flex-1 grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#E9E1D5]">
                  <ResilientImage
                    src={guide.image}
                    alt={guide.imageAlt}
                    fallbackTitle={guide.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#183D32]">
                      {guide.kicker} · {guide.readTime}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#242724] group-hover:text-[#183D32] transition-colors leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-[#242724]/75 leading-relaxed line-clamp-3">
                      {guide.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#183D32]">
                    Läs mer
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
