import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Building2,
  Cpu,
  FileText,
  Home,
  Layers,
  PencilRuler,
  Settings,
  ShieldCheck,
  TrendingUp,
  User,
} from 'lucide-react';
import {
  HOME_KPIS,
  HOTEL_SERVICES,
  LEADERSHIP_TEAM,
  RESOURCE_ARTICLES,
  WHY_POPLI_HOME,
} from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SITE_CONFIG } from '../utils/config';

const SERVICE_ICONS = {
  hotel: Home,
  asset: BarChart3,
  revenue: TrendingUp,
  brand: Layers,
  construction: PencilRuler,
  risk: ShieldCheck,
};

const WHY_ICONS = {
  user: User,
  document: FileText,
  gear: Settings,
  building: Building2,
  shield: ShieldCheck,
  cpu: Cpu,
};

export function HomePage() {
  useDocumentTitle('Hotel & Real Estate Management');

  const featuredResources = RESOURCE_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h1 className="font-display text-[38px] sm:text-[48px] lg:text-[52px] font-extrabold tracking-[-0.025em] leading-[1.08] text-white">
                Hotel management that grows the value of your asset.
              </h1>
              <p className="mt-6 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-[52ch]">
                Built for owners of midscale, upper-midscale and select-service
                hotels, branded or independent. Backed by more than 25 years of
                hotel, asset management and construction leadership across four
                countries, we are one accountable partner from daily operations
                to capital projects, with every fee disclosed.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
                >
                  Book an owner consultation
                </Link>
                <Link
                  to="/owner-services/hotels"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-white/25 hover:border-white/50 text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
                >
                  Explore our services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-[#253152] flex items-center justify-center">
                <img
                  src="/images/hero-hotel.jpg"
                  alt="Popli-managed hotel architectural exterior and lobby at twilight"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Strip */}
      <section className="bg-[#F4F5F7] border-b border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-9">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {HOME_KPIS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-[32px] sm:text-[36px] font-extrabold tracking-tight text-[#141C30] tabular-nums leading-none">
                  {stat.value}
                </div>
                <div className="mt-2 text-[13.5px] text-[#4E5970] leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-[#1D2742] text-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
              What we do
            </div>
            <h2 className="mt-3 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.14] text-white">
              One team for every part of your hotel&apos;s performance.
            </h2>
            <p className="mt-4 text-[15.5px] text-[#C5CEE0] leading-relaxed">
              From the front desk to the balance sheet to the construction site,
              Popli manages operations, acquisitions and dispositions for
              independent and branded hotels, and delivers construction and
              rehabilitation projects on time and on budget.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOTEL_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.iconKey];
              return (
                <Link
                  key={service.id}
                  to={`/owner-services/hotels?service=${service.id}`}
                  className="group relative rounded-xl bg-[#253152]/80 border border-white/10 hover:border-[#A8C2AE]/50 p-7 flex flex-col justify-between transition-all"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] rounded-t-xl bg-gradient-to-r from-[#A8C2AE]/70 via-white/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center text-[#A8C2AE]">
                      <Icon className="w-5 h-5" strokeWidth={1.7} />
                    </div>
                    <h3 className="mt-5 font-display text-[19px] font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#C5CEE0]">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#C8DACB] group-hover:text-white transition-colors">
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Shared services callout bar */}
          <Link
            to="/owner-services/people-benefits-risk"
            className="mt-7 group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-[#253152]/90 border border-white/12 hover:border-[#A8C2AE]/50 px-6 py-5 transition-colors"
          >
            <p className="text-[14.5px] text-[#D6DCE9] leading-relaxed">
              <strong className="text-white font-semibold">
                Shared services:
              </strong>{' '}
              a dedicated HR team for every property we manage, covering hiring,
              payroll, benefits and employment compliance.
            </p>
            <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#C8DACB] group-hover:text-white whitespace-nowrap shrink-0">
              Learn more
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* Why Popli */}
      <section className="bg-[#F4F5F7] py-20 border-b border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
                Why Popli
              </div>
              <h2 className="mt-3 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
                Why hotel owners choose Popli
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#4E5970]">
                Owners choose Popli for our leadership. Our team has owned,
                developed, renovated and asset-managed properties ourselves, so
                we make every decision the way an owner would: protecting the
                asset, controlling costs and growing long-term value.
              </p>

              <div className="mt-7 pl-4 border-l-2 border-[#556F5B]">
                <div className="font-display text-[24px] font-extrabold text-[#141C30] tabular-nums">
                  25+ years
                </div>
                <div className="text-[13px] text-[#5B657A] mt-0.5 leading-snug">
                  of hotel, asset management and construction leadership across
                  four countries
                </div>
              </div>

              <Link
                to="/about#leadership"
                className="mt-7 inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#1D2742] hover:bg-[#141C30] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap"
              >
                Meet our leadership
              </Link>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_POPLI_HOME.map((item) => {
                const Icon = item.iconKey ? WHY_ICONS[item.iconKey] : Building2;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl bg-white border border-[#E3E6EC] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-9 h-9 rounded-lg bg-[#EEF3EF] text-[#4C6753] flex items-center justify-center">
                        <Icon className="w-4 h-4" strokeWidth={1.9} />
                      </span>
                      <span className="font-display text-[13px] font-bold text-[#9AA4B8] tabular-nums">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[17px] font-bold text-[#141C30] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#4E5970]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Results Strip */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
                Results
              </div>
              <h2 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#141C30] leading-tight">
                From receivership to market leader.
              </h2>
              <p className="mt-3 text-[15px] text-[#4E5970] leading-relaxed">
                Our leadership took a struggling hotel in Grande Prairie,
                Alberta, out of receivership, re-branded it, and opened a new
                Delta Hotels by Marriott alongside it.
              </p>
            </div>
            <Link
              to="/results"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D2742] hover:text-[#4B5CC4] transition-colors whitespace-nowrap shrink-0"
            >
              See the full results
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-8 rounded-xl bg-[#1D2742] text-white px-7 py-8 grid grid-cols-1 md:grid-cols-3 gap-7">
            <div>
              <div className="font-display text-[28px] sm:text-[32px] font-extrabold text-[#C8DACB] tabular-nums">
                35% → 69%
              </div>
              <div className="mt-1 text-[13.5px] text-[#C5CEE0]">
                Occupancy, start to finish
              </div>
            </div>
            <div>
              <div className="font-display text-[28px] sm:text-[32px] font-extrabold text-[#C8DACB] tabular-nums">
                +40%
              </div>
              <div className="mt-1 text-[13.5px] text-[#C5CEE0]">
                RevPAR growth ($76.92 to $108.02)
              </div>
            </div>
            <div>
              <div className="font-display text-[28px] sm:text-[32px] font-extrabold text-[#C8DACB] tabular-nums">
                +9 pts
              </div>
              <div className="mt-1 text-[13.5px] text-[#C5CEE0]">
                GOP margin improvement
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Grid */}
      <section className="bg-[#1D2742] text-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-xl">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
                Leadership
              </div>
              <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.14] text-white">
                Proven leaders in hospitality, commercial real estate and
                construction.
              </h2>
            </div>
            <Link
              to="/about#leadership"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#C8DACB] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Meet our leadership
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_TEAM.map((leader) => (
              <Link
                key={leader.id}
                to={`/about#leader-${leader.id}`}
                className="group block"
              >
                <div className="aspect-[4/5] rounded-lg overflow-hidden bg-[#141C30] border border-white/10">
                  <img
                    src={leader.image}
                    alt={`${leader.name}, ${leader.title}`}
                    className="w-full h-full object-cover object-top grayscale group-hover:scale-[1.02] transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="mt-3.5">
                  <div className="font-display text-[16px] font-bold text-white group-hover:text-[#C8DACB] transition-colors">
                    {leader.name}
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9AA8C7]">
                    {leader.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Preview */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-[26px] sm:text-[30px] font-extrabold tracking-[-0.02em] text-[#141C30]">
              Resources for owners
            </h2>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D2742] hover:text-[#4B5CC4] transition-colors whitespace-nowrap"
            >
              All resources
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredResources.map((article) => (
              <Link
                key={article.slug}
                to={`/resources/${article.slug}`}
                className="group rounded-xl border border-[#E3E6EC] hover:border-[#1D2742]/40 bg-white p-6 transition-all"
              >
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4C6753]">
                  {article.categoryLabel}
                </div>
                <h3 className="mt-2 font-display text-[17px] font-bold text-[#141C30] group-hover:text-[#4B5CC4] transition-colors leading-snug">
                  {article.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-[#2A365A] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-[30px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-white">
              See where your hotel is leaving money on the table.
            </h2>
            <p className="mt-3 text-[15px] text-[#CBD4E6] leading-relaxed">
              Start with a complimentary risk and benefits assessment with
              benchmarking. No cost and no obligation: you keep the findings,
              whoever manages your hotel.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-2 text-[14px] text-[#C8DACB]">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="underline underline-offset-4 hover:text-white"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${SITE_CONFIG.contactPhone.replace(/[^0-9]/g, '')}`}
                className="underline underline-offset-4 hover:text-white tabular-nums"
              >
                {SITE_CONFIG.contactPhone}
              </a>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Request my complimentary assessment
          </Link>
        </div>
      </section>
    </div>
  );
}
