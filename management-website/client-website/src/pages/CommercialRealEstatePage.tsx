import {
  BarChart3,
  FileText,
  Handshake,
  KeyRound,
  PencilRuler,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { ServiceCategoryBar } from '../components/ServiceCategoryBar';
import { LightConsultationCta } from '../components/ConsultationCtaBand';
import { COMMERCIAL_SERVICES, COMMERCIAL_WHY_POPLI } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ICONS = {
  asset: BarChart3,
  key: KeyRound,
  maintenance: PencilRuler,
  reporting: FileText,
  construction: Wrench,
  risk: ShieldCheck,
  bed: BarChart3,
  users: Handshake,
  handshake: Handshake,
};

export function CommercialRealEstatePage() {
  useDocumentTitle('Commercial Real Estate & Multifamily');

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            Owner Services · Commercial Real Estate &amp; Multifamily
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white max-w-3xl">
            Asset and property management for commercial and multifamily
            investments.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-2xl">
            Office, retail, industrial and mixed-use buildings, and rental
            communities of every size. We protect your capital, keep buildings
            leased and well run, and grow net operating income with the same
            owner-level discipline we bring to hotels.
          </p>
        </div>
      </section>

      <ServiceCategoryBar />

      {/* What We Deliver */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              What we deliver
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              Every part of your property, managed by one accountable team.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#4E5970]">
              Full management or a single scoped service, for one building or a
              growing portfolio.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMERCIAL_SERVICES.map((service) => {
              const Icon = ICONS[service.iconKey];
              return (
                <div
                  key={service.title}
                  className="relative rounded-xl bg-white border border-[#E3E6EC] p-7"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[2.5px] rounded-t-xl bg-[#556F5B]"
                    aria-hidden="true"
                  />
                  <div className="w-10 h-10 rounded-lg bg-[#EEF3EF] text-[#4C6753] flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-display text-[19px] font-bold text-[#141C30]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#4E5970] leading-relaxed">
                    {service.subtitle}
                  </p>
                  <ul className="mt-4 space-y-2 text-[13.5px] text-[#3B465E]">
                    {service.bullets.map((bullet) => (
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
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Owners Choose Popli */}
      <section className="bg-[#1D2742] text-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
              Why owners choose Popli
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.15] text-white">
              Owner-level thinking for every building.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMMERCIAL_WHY_POPLI.map((item) => (
              <div
                key={item.title}
                className="pt-5 border-t-2 border-[#A8C2AE]/60"
              >
                <h3 className="font-display text-[17px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#C5CEE0]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LightConsultationCta
        title="Talk to us about your property."
        description="Start with a complimentary property performance review and benchmarking. No cost and no obligation."
      />
    </div>
  );
}
