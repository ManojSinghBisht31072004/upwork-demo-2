import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const STANDARDS = [
  {
    title: 'Clear, Itemised Quotations',
    text: 'Every enquiry is reviewed personally using your property details and photos so expectations and pricing are clear before work begins.',
  },
  {
    title: 'Owner-Approved Scheduling',
    text: 'Jobs are coordinated by Perth region rather than automated blindly, keeping travel efficient and arrival times dependable.',
  },
  {
    title: 'Respect for Property & Surrounds',
    text: 'We take care around interior timber floors, stone surfaces, decking, garden beds, and pets on every visit.',
  },
  {
    title: 'Modern Pure-Water & Safety Gear',
    text: 'Pure deionised water pole systems, calibrated rotary pressure cleaners, and strict height-safety practices suit single and multi-storey properties.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'About Us | Bluebird Windows & Maintenance Perth',
    'Learn about Bluebird Windows & Maintenance — reliable residential and commercial window cleaning and exterior care across Perth, WA.',
  );

  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
              About Bluebird Windows &amp; Maintenance
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-5xl">
              Dependable Exterior Care for Perth Homes &amp; Commercial Properties
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#64717A] sm:text-lg">
              Operating across the Perth Metropolitan Area since 2022, Bluebird Windows &amp;
              Maintenance focuses on doing the fundamentals properly: turning up when promised,
              working methodically, and leaving glass and outdoor surfaces noticeably cleaner.
            </p>
          </div>
        </div>
      </section>

      {/* Split Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] overflow-hidden rounded-xl border border-[#C5D8DF] bg-[#EBF1F4]">
              <img
                src="/images/technician-window-cleaning.png"
                alt="Bluebird technician working on exterior architectural residential windows in Perth"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
              Practical Craftsmanship &amp; Personal Accountability
            </h2>
            <p className="text-base leading-relaxed text-[#64717A]">
              Perth’s coastal breeze, summer dust, and winter rain take a steady toll on architectural
              glass, flyscreens, limestone paving, gutters, and solar arrays. Whether caring for a
              family residence or managing a commercial building, property upkeep works best when
              communication stays direct and reliable.
            </p>
            <p className="text-base leading-relaxed text-[#64717A]">
              That is why Bluebird keeps quotation review and booking scheduling directly in the
              owner’s hands. Reviewing your property details and photos upfront ensures the right
              equipment arrives on site and your booking fits sensibly within your suburb’s route.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/quote"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E3D52]"
              >
                <span>Request a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#C5D8DF] bg-white px-5 py-2.5 text-sm font-semibold text-[#142B3B] transition-colors hover:border-[#142B3B]"
              >
                <Phone className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Standards */}
      <section className="border-t border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
              How We Approach Every Property
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {STANDARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#C5D8DF]/80 bg-[#F7F8F6] p-6 sm:p-7"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#142B3B] text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#142B3B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64717A]">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
