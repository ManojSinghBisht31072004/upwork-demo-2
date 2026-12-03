import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';
import { formatDateLong } from '@/utils/format';

export function EventsPage() {
  const { communityEvents } = useBakery();

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-2xl pb-8 border-b border-[#2A1E17]/10">
        <p className="text-xs text-[#7C685A]">Staten Island Community</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2A1E17] mt-1.5">
          Pop-Ups, Markets & Baking Workshops
        </h1>
        <p className="text-sm sm:text-base text-[#5C473B] mt-3 leading-relaxed">
          Beyond our weekly West Brighton porch drops, find us at neighborhood farmers markets,
          small-group sourdough workshops, and local tasting collaborations.
        </p>
      </div>

      <div className="divide-y divide-[#2A1E17]/10 border-b border-[#2A1E17]/10">
        {communityEvents.map((ev) => (
          <article
            key={ev.id}
            className="py-8 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-3 space-y-1">
              <p className="text-xs font-medium text-[#B45B3E]">{ev.category}</p>
              <p className="font-serif text-xl text-[#2A1E17]">{formatDateLong(ev.date)}</p>
              <p className="text-xs text-[#7C685A] flex items-center gap-1.5 pt-1">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{ev.time}</span>
              </p>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <h2 className="font-serif text-2xl text-[#2A1E17]">{ev.title}</h2>
              <p className="text-sm text-[#5C473B] leading-relaxed">{ev.description}</p>
              <p className="text-xs text-[#7C685A] flex items-center gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#B45B3E] shrink-0" />
                <span>{ev.location}</span>
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-3">
              <span className="text-xs text-[#5C473B]">{ev.spotsNote}</span>
              {ev.linkedDropId ? (
                <Link
                  to={`/order?drop=${ev.linkedDropId}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap"
                >
                  Reserve Loaves
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#2A1E17]/20 text-[#2A1E17] text-xs font-medium hover:bg-[#F3ECE1] transition-colors whitespace-nowrap"
                >
                  Inquire / RSVP
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      <section className="bg-[#F3ECE1] border border-[#2A1E17]/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs text-[#7C685A] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#B45B3E]" />
            Private Gatherings & Collaborations
          </p>
          <h2 className="font-serif text-2xl text-[#2A1E17]">
            Planning a Staten Island dinner party or community event?
          </h2>
          <p className="text-sm text-[#5C473B]">
            Reach out at least 10 days ahead for custom focaccia trays and sourdough pairings.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap shrink-0"
        >
          Contact the Bakery
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
