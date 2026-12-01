import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { SERVICES, getServiceBySlug } from '../data/services';
import { FaqAccordion } from '../components/FaqAccordion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  useDocumentTitle(
    service
      ? service.seoTitle
      : 'Service Not Found | Bluebird Windows & Maintenance',
    service?.seoDescription,
  );

  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-[#142B3B]">
          Service Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#64717A]">
          The requested service could not be found. Browse all seven exterior maintenance services
          below.
        </p>
        <div className="mt-8">
          <Link
            to="/services"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </section>
    );
  }

  const otherServices = SERVICES.filter((item) => item.id !== service.id).slice(0, 3);

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#64717A] hover:text-[#142B3B] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Services</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#6F9FB5]">
                <span className="tabular-nums">{service.number}.</span>
                <span aria-hidden="true">·</span>
                <span>{service.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Perth, WA</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-5xl">
                {service.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#64717A] sm:text-lg">
                {service.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/quote?service=${service.slug}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#142B3B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3D52] whitespace-nowrap"
                >
                  <span>Request a Quote for {service.shortTitle}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-5 py-3 text-sm font-semibold text-[#142B3B] transition-colors hover:border-[#142B3B] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#C5D8DF] bg-[#EBF1F4]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Description, Benefits & Included Scope */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
              Tailored for Perth Homes &amp; Commercial Buildings
            </h2>
            {service.detailedDescription.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-[#64717A]">
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="font-display text-xl font-semibold text-[#142B3B]">
                Key Benefits
              </h3>
              <ul className="mt-4 space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-[#142B3B]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#142B3B] text-white">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#C5D8DF] bg-white p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-[#142B3B]">
                What&apos;s Included
              </h3>
              <ul className="mt-4 space-y-3 border-b border-[#E6ECEF] pb-5">
                {service.includedScope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#64717A]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6F9FB5]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-5 font-display text-lg font-semibold text-[#142B3B]">
                Ideal For
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#64717A]">
                {service.idealFor.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#E6ECEF]">
                <Link
                  to={`/quote?service=${service.slug}`}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E3D52]"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-[#C5D8DF]/70 bg-[#F7F8F6]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#142B3B]">
              Combine With Other Services
            </h2>
            <Link
              to="/services"
              className="text-sm font-semibold text-[#142B3B] hover:text-[#6F9FB5] whitespace-nowrap"
            >
              All 7 Services →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.slug}`}
                className="group rounded-xl border border-[#C5D8DF]/80 bg-white p-6 transition-colors hover:border-[#6F9FB5]"
              >
                <span className="text-xs font-medium tabular-nums text-[#6F9FB5]">
                  {item.number}. {item.categoryLabel}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#142B3B] group-hover:text-[#6F9FB5] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64717A]">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
