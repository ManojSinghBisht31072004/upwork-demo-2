import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { SERVICES } from '../data/services';
import { PERTH_SERVICE_AREAS } from '../data/serviceAreas';
import { ServiceCard } from '../components/ServiceCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const TRUST_ITEMS = [
  {
    title: 'Professional Service',
    description:
      'Methodical window and exterior detailing using commercial-grade tools and pure-water systems.',
  },
  {
    title: 'Residential & Commercial',
    description:
      'Equipped for single-storey homes, architectural residences, shopfronts, and strata properties.',
  },
  {
    title: 'Reliable Scheduling',
    description:
      'Every appointment is personally reviewed and confirmed by the owner for punctual Perth arrival.',
  },
  {
    title: 'Quality-Focused Results',
    description:
      'Clear edges, tidy work zones, and careful protection around timber, stone, and indoor flooring.',
  },
];

const WHY_CHOOSE_POINTS = [
  {
    title: 'Attention to detail on glass and frames',
    body: 'We clean glass edge-to-edge while wiping down sills, frames, and exterior surrounds so the finish holds up in bright Perth sunlight.',
  },
  {
    title: 'Convenient photo-based quotation process',
    body: 'Share your property details and upload photos online in minutes — saving unnecessary back-and-forth before receiving a tailored quote.',
  },
  {
    title: 'Residential & commercial capability',
    body: 'From coastal homes in Cottesloe and City Beach to commercial premises in West Perth and Subiaco, every site receives the same care.',
  },
  {
    title: 'Flexible, geographically planned scheduling',
    body: 'Jobs are coordinated by Perth suburb cluster so arrival windows stay realistic and travel delays are kept to a minimum.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Request a Quote',
    description:
      'Complete our online quotation request with your contact details and the exterior services your property requires.',
  },
  {
    step: '02',
    title: 'Share Property Details & Photos',
    description:
      'Include your suburb, storey count, and optional property photos so we can assess access, glass area, and surface condition accurately.',
  },
  {
    step: '03',
    title: 'Receive Your Quotation',
    description:
      'The owner reviews your enquiry and sends a clear, itemised quotation for your review and acceptance.',
  },
  {
    step: '04',
    title: 'Approve Your Booking',
    description:
      'Once you accept the quotation, the owner selects and confirms your final appointment date and time window based on Perth suburb scheduling.',
  },
];

export function HomePage() {
  useDocumentTitle(
    'Bluebird Windows & Maintenance | Window Cleaning & Exterior Care Perth',
    'Professional window cleaning, pressure washing, gutter cleaning, solar panel cleaning, and exterior property maintenance across Perth, WA.',
  );

  const [selectedRegion, setSelectedRegion] = useState(0);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#142B3B]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-perth-residence.png"
            alt="Modern Perth architectural home at twilight with spotless floor-to-ceiling glass windows and pool"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142B3B]/92 via-[#142B3B]/72 to-[#142B3B]/35" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#C5D8DF]">
              {SITE_CONFIG.hero.trustLabel}
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.08 }}
            >
              {SITE_CONFIG.hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E7EFF2] sm:text-lg">
              {SITE_CONFIG.hero.supportingText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#6F9FB5] px-6 py-3 text-sm font-semibold text-[#142B3B] transition-colors duration-150 hover:bg-[#86B3C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
              >
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/35 bg-[#142B3B]/45 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:border-white hover:bg-white/10 whitespace-nowrap"
              >
                {SITE_CONFIG.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#C5D8DF]">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-white hover:text-[#C5D8DF] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <span aria-hidden="true">·</span>
              <span>{SITE_CONFIG.hours}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="space-y-2 border-t border-[#E6ECEF] pt-4 sm:border-t-0 sm:pt-0 lg:border-l lg:border-[#E6ECEF] lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
              >
                <div className="text-xs font-medium tabular-nums text-[#6F9FB5]">
                  0{idx + 1}
                </div>
                <h2 className="font-display text-base font-semibold text-[#142B3B]">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#64717A]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
              Exterior &amp; Glass Maintenance
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
              Services Built for Perth Homes &amp; Businesses
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64717A]">
              From coastal architectural glazing to driveways, gutters, and rooftop solar arrays —
              request a single service or bundle multiple tasks into one coordinated visit.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B3B] hover:text-[#6F9FB5] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={service.id} service={service} featured={idx === 0} />
          ))}
        </div>
      </section>

      {/* Why Choose Bluebird (Split Layout) */}
      <section className="border-y border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] overflow-hidden rounded-xl border border-[#C5D8DF]/70 bg-[#EBF1F4]">
                <img
                  src="/images/technician-window-cleaning.png"
                  alt="Bluebird technician in navy uniform cleaning a modern Perth home window with a squeegee"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
                Why Choose Bluebird
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
                Careful Workmanship Without Guesswork
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#64717A]">
                We built our service around straightforward communication, thorough preparation, and
                clean finishing across residential and commercial sites in Perth.
              </p>

              <ul className="mt-8 space-y-5">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <li key={point.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#142B3B] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#142B3B]">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#64717A]">{point.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#142B3B] px-5 py-2.5 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#142B3B] hover:text-white whitespace-nowrap"
                >
                  About Bluebird
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E3D52] whitespace-nowrap"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Demonstration Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
            Surface &amp; Glass Clarity
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
            Before &amp; After Demonstration
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64717A]">
            Explore how methodical glass detailing and calibrated surface pressure washing lift
            coastal salt haze, mineral spots, and weathered paving grime.
          </p>
        </div>

        <div className="mt-8">
          <BeforeAfterSlider />
        </div>
      </section>

      {/* How It Works (Owner-Controlled Booking Workflow) */}
      <section className="border-y border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
              How Booking Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
              Four Clear Steps From Enquiry to Confirmed Visit
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64717A]">
              Appointments are never auto-booked online. Every enquiry is reviewed personally by
              the owner so jobs are scheduled efficiently across Perth suburbs.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-[#C5D8DF]/80 bg-[#F7F8F6] p-6"
              >
                <div>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#6F9FB5]">
                    Step {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#142B3B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64717A]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#C5D8DF] bg-[#F7F8F6] px-6 py-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#142B3B]" aria-hidden="true" />
              <p className="text-sm text-[#142B3B]">
                <strong>Owner-Approved Scheduling:</strong> Submitting a quote request reserves your
                place in the review queue. Final appointment times are confirmed only after quote
                acceptance and owner route approval.
              </p>
            </div>
            <Link
              to="/quote"
              className="text-sm font-semibold text-[#142B3B] hover:text-[#6F9FB5] transition-colors whitespace-nowrap shrink-0"
            >
              Start Quote Request →
            </Link>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
              Perth Metropolitan Coverage
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
              Servicing Suburbs Across Perth, WA
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64717A]">
              We group bookings geographically across the Perth Metropolitan Area to maintain
              dependable arrival times. If your suburb is nearby and not listed below, include your
              postcode in your quote request and we will confirm availability.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#142B3B]">
              <MapPin className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
              <span>Perth, Western Australia · {SITE_CONFIG.hours}</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#C5D8DF]/80 bg-white p-6">
              <div className="flex flex-wrap gap-1.5 border-b border-[#E6ECEF] pb-4">
                {PERTH_SERVICE_AREAS.map((area, index) => (
                  <button
                    key={area.region}
                    type="button"
                    onClick={() => setSelectedRegion(index)}
                    className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      selectedRegion === index
                        ? 'bg-[#142B3B] text-white'
                        : 'bg-[#F7F8F6] text-[#64717A] hover:text-[#142B3B]'
                    }`}
                  >
                    {area.region}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <p className="text-sm text-[#64717A]">
                  {PERTH_SERVICE_AREAS[selectedRegion].description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {PERTH_SERVICE_AREAS[selectedRegion].suburbs.map((suburb) => (
                    <div
                      key={suburb.name}
                      className="rounded-lg border border-[#E6ECEF] bg-[#F7F8F6] px-3.5 py-2.5"
                    >
                      <div className="text-sm font-semibold text-[#142B3B]">{suburb.name}</div>
                      <div className="font-mono text-xs tabular-nums text-[#64717A]">
                        WA {suburb.postcode}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Genuine Customer Feedback Section (Ready for Supplied Reviews — No Invented Quotes) */}
      <section className="border-t border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
                Client Feedback
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
                Trusted by Perth Homeowners &amp; Property Managers
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#64717A]">
                We only publish verified feedback directly supplied by Bluebird clients — never
                fabricated ratings or generic placeholder reviews.
              </p>
            </div>
            <Link
              to="/contact"
              className="text-sm font-semibold text-[#142B3B] hover:text-[#6F9FB5] transition-colors whitespace-nowrap"
            >
              Share Client Feedback →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                category: 'Residential Window Cleaning',
                suburb: 'Western Suburbs, Perth',
                note: 'Verified client feedback slot ready for published homeowner review following completed service.',
              },
              {
                category: 'Commercial & Strata Maintenance',
                suburb: 'Inner Perth, WA',
                note: 'Verified property manager feedback slot ready for published commercial client testimonial.',
              },
              {
                category: 'Exterior Pressure & Gutter Care',
                suburb: 'Northern & Southern Suburbs',
                note: 'Verified client feedback slot ready for published residential exterior maintenance review.',
              },
            ].map((slot) => (
              <div
                key={slot.category}
                className="flex flex-col justify-between rounded-xl border border-[#C5D8DF]/80 bg-[#F7F8F6] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#64717A]">
                    <span>{slot.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{slot.suburb}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#142B3B]">{slot.note}</p>
                </div>
                <p className="mt-6 border-t border-[#E1E8EC] pt-4 text-xs text-[#64717A]">
                  Verified Client Review Slot (Editable in Business CMS)
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#142B3B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/15 bg-white/[0.04] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {SITE_CONFIG.finalCta.headline}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#C5D8DF]">
                {SITE_CONFIG.finalCta.text}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/quote"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#6F9FB5] px-6 py-3 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#86B3C7] whitespace-nowrap"
              >
                <span>{SITE_CONFIG.finalCta.buttonText}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
