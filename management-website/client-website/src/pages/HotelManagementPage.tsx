import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ServiceCategoryBar } from '../components/ServiceCategoryBar';
import {
  FAMILY_RUN_SAVINGS,
  HOTEL_SERVICES,
  HOW_HOTELS_LOSE_MONEY,
  HOW_WE_PROTECT_YOU,
  OWNER_PRESSURES,
} from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HotelManagementPage() {
  useDocumentTitle('Hotel Management');
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const requestedId = searchParams.get('service');
    if (requestedId) {
      const idx = HOTEL_SERVICES.findIndex((s) => s.id === requestedId);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    }
  }, [searchParams]);

  const activeService = HOTEL_SERVICES[activeIndex];
  const nextService = HOTEL_SERVICES[(activeIndex + 1) % HOTEL_SERVICES.length];

  const selectService = (index: number) => {
    setActiveIndex(index);
    setSearchParams({ service: HOTEL_SERVICES[index].id }, { replace: true });
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            Owner Services · Hotel Management
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white max-w-3xl">
            Full-service management for independent and branded hotels.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-2xl">
            Whether you own one hotel or a growing portfolio, we run your
            property the way an owner would. From daily operations and revenue
            to renovations and capital planning, you get one accountable team,
            proven systems and every fee disclosed.
          </p>
        </div>
      </section>

      <ServiceCategoryBar />

      {/* What We Deliver — 6 Integrated Services Tabs + Feature Card */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              What we deliver
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              Every part of your hotel, managed by one accountable team.
            </h2>
            <p className="mt-3.5 text-[15.5px] text-[#4E5970] leading-relaxed">
              Six integrated services, from daily operations and revenue to
              brand, construction and risk, built to lower your costs and grow
              the value of your hotel.
            </p>
          </div>

          {/* 6-Tab Horizontal Selector */}
          <div
            role="tablist"
            aria-label="Hotel management services"
            className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 rounded-xl border border-[#E3E6EC] overflow-hidden bg-white"
          >
            {HOTEL_SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectService(idx)}
                  className={`text-left px-4 py-4 border-b md:border-b-0 md:border-r last:border-r-0 border-[#E3E6EC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#4B5CC4] ${
                    isSelected
                      ? 'bg-[#F4F6FA] border-b-2 md:border-b-2 border-b-[#1D2742]'
                      : 'bg-white hover:bg-[#F9FAFC]'
                  }`}
                >
                  <div
                    className={`text-[11px] font-bold tabular-nums ${
                      isSelected ? 'text-[#4C6753]' : 'text-[#8C96AA]'
                    }`}
                  >
                    {service.index}
                  </div>
                  <div
                    className={`mt-1 text-[13px] font-bold leading-snug ${
                      isSelected ? 'text-[#141C30]' : 'text-[#4E5970]'
                    }`}
                  >
                    {service.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Service Showcase + Peek Next Card */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div
              role="tabpanel"
              className="lg:col-span-9 rounded-2xl border border-[#E3E6EC] overflow-hidden bg-white grid grid-cols-1 md:grid-cols-12 shadow-xs"
            >
              <div className="md:col-span-5 relative bg-[#1D2742] text-white min-h-[280px] flex flex-col justify-between overflow-hidden">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-b from-[#141C30]/65 via-[#141C30]/15 to-[#141C30]/80"
                  aria-hidden="true"
                />
                <div className="relative z-10 p-6 text-[12px] font-semibold tracking-wider text-white tabular-nums">
                  {activeService.index} / 0{HOTEL_SERVICES.length}
                </div>
                <div className="relative z-10 p-6 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      selectService(
                        (activeIndex - 1 + HOTEL_SERVICES.length) %
                          HOTEL_SERVICES.length
                      )
                    }
                    aria-label="Previous service"
                    className="w-9 h-9 rounded-md bg-[#141C30]/65 backdrop-blur-xs border border-white/25 hover:bg-[#141C30]/85 hover:border-white/60 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      selectService((activeIndex + 1) % HOTEL_SERVICES.length)
                    }
                    aria-label="Next service"
                    className="w-9 h-9 rounded-md bg-[#141C30]/65 backdrop-blur-xs border border-white/25 hover:bg-[#141C30]/85 hover:border-white/60 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-[24px] font-extrabold text-[#141C30]">
                    {activeService.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#4E5970]">
                    {activeService.detailedDescription}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[14px] text-[#323D54]">
                    {activeService.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#556F5B] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-[#ECEFF4]">
                  <Link
                    to="/owner-services/services-and-fees"
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#1D2742] hover:text-[#4B5CC4] transition-colors"
                  >
                    See services and fees
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Next Service Quick Preview Card */}
            <button
              type="button"
              onClick={() =>
                selectService((activeIndex + 1) % HOTEL_SERVICES.length)
              }
              className="group hidden lg:flex lg:col-span-3 relative rounded-2xl bg-[#1D2742] text-white p-6 flex-col justify-between text-left overflow-hidden cursor-pointer"
            >
              <img
                src={nextService.image}
                alt={nextService.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#141C30]/70 via-[#141C30]/35 to-[#141C30]/90"
                aria-hidden="true"
              />
              <div className="relative z-10 text-[12px] font-semibold tracking-wider text-white tabular-nums">
                {nextService.index} / 0{HOTEL_SERVICES.length}
              </div>
              <div className="relative z-10">
                <div className="text-[11px] uppercase tracking-wider text-[#C8DACB]">
                  Next service
                </div>
                <div className="mt-1 font-display text-[17px] font-bold text-white flex items-center justify-between gap-2">
                  <span>{nextService.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#C8DACB] transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>
          </div>

          {/* Progress indicator */}
          <div className="mt-5 h-1 w-full rounded-full bg-[#E6E9F0] overflow-hidden">
            <div
              className="h-full bg-[#1D2742] transition-all duration-300"
              style={{
                width: `${((activeIndex + 1) / HOTEL_SERVICES.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </section>

      {/* What Owners Are Facing */}
      <section className="bg-[#1D2742] text-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
              What owners are facing
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.15] text-white">
              The pressures on hotel owners today, and how we respond.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OWNER_PRESSURES.map((item) => (
              <div
                key={item.title}
                className="relative rounded-xl bg-[#253152]/90 border border-white/10 p-5 flex flex-col justify-between"
              >
                <div
                  className="absolute inset-x-0 top-0 h-[2px] rounded-t-xl bg-gradient-to-r from-white/55 via-[#A8C2AE]/60 to-transparent"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-[16.5px] font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#C5CEE0]">
                    {item.pressure}
                  </p>
                </div>

                <div className="mt-5 rounded-lg bg-[#1A233D] border border-white/6 p-3.5 text-[13px] leading-[1.55] text-[#D6DCE9]">
                  <strong className="text-white font-semibold">
                    How we help:
                  </strong>{' '}
                  {item.howWeHelp}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Protecting Your Revenue */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              Protecting your revenue
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              Theft rarely looks like theft. It looks like a slow leak.
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#4E5970]">
              Most losses aren&apos;t a single break-in. They are small amounts
              taken every day by people with access, hidden in voids, comps,
              payroll and invoices, until they quietly drain an owner&apos;s
              profit. Popli puts controls in place from day one so every dollar
              is accounted for.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#F4F5F7] border border-[#E3E6EC] p-7 sm:p-8">
              <h3 className="font-display text-[19px] font-bold text-[#141C30]">
                How hotels lose money
              </h3>
              <ul className="mt-5 space-y-4">
                {HOW_HOTELS_LOSE_MONEY.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#4E5970]"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8C96AA] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[#141C30]">
                        {item.title}:
                      </strong>{' '}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white border border-[#556F5B]/65 p-7 sm:p-8">
              <h3 className="font-display text-[19px] font-bold text-[#141C30]">
                How we protect you
              </h3>
              <ul className="mt-5 space-y-4">
                {HOW_WE_PROTECT_YOU.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#3B465E]"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#4C6753] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[#141C30]">
                        {item.title}:
                      </strong>{' '}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Family-Run Hotels */}
      <section className="bg-[#1D2742] text-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
                Family-run hotels
              </div>
              <h2 className="mt-3 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-white">
                Ready to step back from running the hotel yourself?
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#C5CEE0]">
                We take over the day-to-day management of family-owned and
                family-run hotels, respecting what you&apos;ve built while
                bringing the systems, buying power and controls of a
                professional operator. You keep ownership and control of the big
                decisions. We handle the rest and start finding savings from day
                one.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
              >
                Talk to us about a transition
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FAMILY_RUN_SAVINGS.map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl bg-[#253152]/70 border border-white/10 p-5"
                >
                  <h3 className="font-display text-[15.5px] font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#C5CEE0]">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transition & Services/Fees Next Step Cards */}
      <section className="bg-[#F4F5F7] py-16 border-t border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/owner-services/transition"
            className="group relative rounded-xl bg-white border border-[#E3E6EC] hover:border-[#1D2742]/40 p-7 transition-all"
          >
            <div
              className="absolute inset-x-0 top-0 h-[3px] rounded-t-xl bg-[#1D2742]"
              aria-hidden="true"
            />
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B657A]">
              The transition process
            </div>
            <h3 className="mt-2 font-display text-[22px] font-extrabold text-[#141C30] leading-snug">
              How your hotel moves to Popli in about 90 days
            </h3>
            <p className="mt-2 text-[14.5px] text-[#4E5970]">
              The five phases, who approves what, and the reports you receive.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#1D2742] group-hover:text-[#4B5CC4]">
              See the process
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            to="/owner-services/services-and-fees"
            className="group relative rounded-xl bg-white border border-[#E3E6EC] hover:border-[#556F5B]/60 p-7 transition-all"
          >
            <div
              className="absolute inset-x-0 top-0 h-[3px] rounded-t-xl bg-[#556F5B]"
              aria-hidden="true"
            />
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B657A]">
              Services and fees
            </div>
            <h3 className="mt-2 font-display text-[22px] font-extrabold text-[#141C30] leading-snug">
              What&apos;s included and every fee, in writing
            </h3>
            <p className="mt-2 text-[14.5px] text-[#4E5970]">
              The full service list, the fee schedule, commissions disclosure
              and the Owner Packet.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#1D2742] group-hover:text-[#4B5CC4]">
              See services and fees
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
