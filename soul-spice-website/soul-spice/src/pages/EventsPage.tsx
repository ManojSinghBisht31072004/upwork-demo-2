import { Link } from 'react-router-dom';
import { Calendar, Sparkles } from 'lucide-react';
import { EventCard } from '@/components/EventCard';
import { SafeImage } from '@/components/SafeImage';
import { PAST_EVENTS_GALLERY, UPCOMING_EVENTS } from '@/data/events';

export function EventsPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="tropical-dark-surface border-b border-[#FFF2D8]/10 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.14em] text-[#FFC928]">
                SAMPLE POP-UP SCHEDULE
              </p>
              <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">
                Find Our Next Pop-Up
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#FFF2D8]/85">
                We bring our live-fire jerk grill and cast-iron skillets to waterfront night
                markets, neighborhood courtyards, and weekend festivals. Note: dates and
                venues below are sample schedule data for demonstration.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/order"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-6 py-3 text-sm font-bold text-[#073B2A] hover:bg-[#FFB800] whitespace-nowrap"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Pre-Order for Pickup</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFF2D8]/35 px-6 py-3 text-sm font-semibold text-[#FFF2D8] hover:border-[#FFC928] hover:text-[#FFC928] whitespace-nowrap"
                >
                  <span>Book Us for Private Events</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#FFF2D8]/15 shadow-2xl">
                <SafeImage
                  src="/images/popup-airstream-night.png"
                  alt="Soul & Spice Airstream pop-up glowing under palm trees"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Pop-Up Events */}
      <section className="cream-linen-surface py-12 text-[#073B2A] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#A34321]">
                UPCOMING DATES (DEMO SCHEDULE)
              </p>
              <h2 className="mt-1 font-display text-3xl text-[#073B2A] sm:text-4xl">
                Upcoming Pop-Up Events
              </h2>
            </div>
            <p className="text-xs font-medium text-[#073B2A]/70">
              Walk-ups welcome · Pre-orders guarantee priority pickup
            </p>
          </div>

          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {UPCOMING_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Past Event Gallery */}
      <section className="bg-[#052E20] border-t border-[#FFF2D8]/10 py-14 text-[#FFF2D8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#FFC928]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PAST EVENT GALLERY (SAMPLE ARCHIVE)</span>
              </p>
              <h2 className="mt-1 font-display text-3xl text-white sm:text-4xl">
                Moments From the Pop-Up Circuit
              </h2>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PAST_EVENTS_GALLERY.map((past) => (
              <article
                key={past.id}
                className="overflow-hidden rounded-2xl border border-[#FFF2D8]/12 bg-[#073B2A] shadow-lg"
              >
                <SafeImage
                  src={past.image}
                  alt={past.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-xs font-semibold text-[#FFC928]">
                    {past.dateLabel} · {past.location}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-white">{past.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FFF2D8]/80">
                    {past.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
