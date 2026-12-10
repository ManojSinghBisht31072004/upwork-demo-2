import { EnquiryBanner } from '@/components/EnquiryBanner';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { SectionHeader } from '@/components/SectionHeader';
import { ABOUT_INTRO, TEAM_MEMBERS, TRUST_PILLARS } from '@/data/about';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle(
    'About Us | Meridian Education',
    'Learn about Meridian Education, our mission, our regional advisory team for India and China, and our transparent approach to international admissions.',
  );

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-teal-700">
              {ABOUT_INTRO.eyebrow}
            </p>
            <h1 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              {ABOUT_INTRO.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {ABOUT_INTRO.lead}
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-base font-bold text-navy-900">
                {ABOUT_INTRO.missionTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {ABOUT_INTRO.missionBody}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <ResponsiveImage
                src="/images/about-library.jpg"
                alt="Students studying quietly in a bright university reading room"
                aspectClassName="aspect-[4/3]"
                fallbackLabel="Meridian Education Advisory"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Advisory Principles"
            title="Why students and parents trust our guidance"
            description="We focus on clear communication, realistic university matching, and ethical admissions coaching."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-teal-700">
                    {pillar.number}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2.5 pl-7 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Advisory Team"
            title="Regional specialists across India and China"
            description="Advisors familiar with national curricula, grading scales, and UK, US, and Canadian university expectations."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <p className="text-xs font-medium text-teal-700">
                    {member.regionFocus}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-navy-900">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-slate-700">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  Languages: {member.languages}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EnquiryBanner />
    </>
  );
}
