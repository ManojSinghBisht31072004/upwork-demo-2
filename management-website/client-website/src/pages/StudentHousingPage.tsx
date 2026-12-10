import {
  BarChart3,
  BedDouble,
  Handshake,
  PencilRuler,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ServiceCategoryBar } from '../components/ServiceCategoryBar';
import { LightConsultationCta } from '../components/ConsultationCtaBand';
import {
  STUDENT_HOUSING_SERVICES,
  STUDENT_HOUSING_WHY_POPLI,
} from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ICONS = {
  bed: BedDouble,
  users: Users,
  maintenance: PencilRuler,
  risk: ShieldCheck,
  handshake: Handshake,
  asset: BarChart3,
  key: BedDouble,
  reporting: BarChart3,
  construction: PencilRuler,
};

export function StudentHousingPage() {
  useDocumentTitle('Student Housing');

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            Owner Services · Student Housing
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white max-w-3xl">
            Student housing managed for full buildings, safe residents and
            steady returns.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-2xl">
            Purpose-built and converted student residences near colleges and
            universities. We fill beds every academic year, run safe, well-kept
            buildings and manage the busy move-in and move-out cycle so your
            investment performs.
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
              Everything a student residence needs, from lease-up to move-out.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#4E5970]">
              Full management or a single scoped service for your residence.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDENT_HOUSING_SERVICES.map((service) => {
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
              Built on housing, hospitality and risk expertise.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STUDENT_HOUSING_WHY_POPLI.map((item) => (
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
        title="Talk to us about your residence."
        description="Start with a complimentary property performance review and benchmarking. No cost and no obligation."
      />
    </div>
  );
}
