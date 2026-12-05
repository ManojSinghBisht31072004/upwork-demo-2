import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES_DATA, getServiceBySlug } from '@/data/services';
import { PROJECTS_DATA } from '@/data/projects';
import { useSEO } from '@/hooks/useSEO';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionHeading } from '@/components/SectionHeading';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { InquiryForm } from '@/components/InquiryForm';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  useSEO({
    title: service ? service.title : 'Service Details',
    description: service
      ? `${service.title} by NEXORA GROUP: ${service.tagline}`
      : 'Explore professional project delivery services from NEXORA GROUP.',
    path: service ? `/services/${service.slug}` : '/services',
    structuredData: service
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.overview,
          provider: {
            '@type': 'Organization',
            name: 'NEXORA GROUP',
          },
        }
      : undefined,
  });

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relatedProjects = PROJECTS_DATA.filter((project) =>
    service.relatedProjectIds.includes(project.id),
  );
  const otherServices = SERVICES_DATA.filter((item) => item.slug !== service.slug);

  return (
    <div className="pt-16 lg:pt-20">
      {/* Service Hero */}
      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
            variant="light"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-steel-300 tabular-nums mb-3">
                {service.index}. Service Capability
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="mt-5 text-lg text-slate-200 leading-relaxed max-w-2xl">
                {service.tagline}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#service-inquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-navy-900 text-sm font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  <span>Request a Quote for {service.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/tender-procurement"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <span>Procurement Standards</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/15 h-64 sm:h-80">
              <ResponsiveImage
                src={service.heroImage}
                alt={service.heroAlt}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Deliverables */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Service Overview"
                title={`How We Deliver ${service.title}`}
              />
              <p className="mt-5 text-base text-slate-600 leading-relaxed">{service.overview}</p>
            </div>

            <div className="lg:col-span-6 p-8 rounded-2xl bg-surface-50 border border-slate-200">
              <h2 className="font-display text-xl font-bold text-navy-900 mb-5">
                What We Deliver
              </h2>
              <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-steel-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-20 bg-surface-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Business Benefits"
            title="Commercial Value for Your Organization"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.benefits.map((benefit) => (
              <div key={benefit.title} className="bg-white rounded-2xl border border-slate-200 p-7">
                <h3 className="font-display text-lg font-bold text-navy-900">{benefit.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Process & Approach"
            title="Structured Stage-Gate Execution"
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.approachSteps.map((step) => (
              <div key={step.step} className="pt-6 border-t-2 border-navy-900/15">
                <p className="font-display text-2xl font-bold text-steel-600 tabular-nums">
                  {step.step}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Sample Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="py-20 bg-surface-50 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <SectionHeading
                eyebrow="Relevant Sample Case Studies"
                title="Demonstration Projects in This Discipline"
              />
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-steel-600 whitespace-nowrap"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/projects?project=${project.id}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-navy-700/40 hover:shadow-md transition-all"
                >
                  <div className="h-56 overflow-hidden">
                    <ResponsiveImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-medium text-slate-500">
                      Sample Case Study · {project.sector} · {project.duration}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy-900 group-hover:text-steel-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {project.overview}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Embedded Service Inquiry Form + Other Services */}
      <section id="service-inquiry" className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Start a Conversation"
                title={`Inquire About ${service.title}`}
                description="Share your scope, project schedule, or tender documentation requirements to receive a tailored commercial response."
              />

              <div className="pt-6 border-t border-slate-200">
                <p className="text-sm font-semibold text-navy-900 mb-4">
                  Explore Other Service Lines
                </p>
                <div className="space-y-3">
                  {otherServices.map((other) => (
                    <Link
                      key={other.slug}
                      to={`/services/${other.slug}`}
                      className="flex items-center justify-between p-4 rounded-xl bg-surface-50 border border-slate-200 hover:border-navy-700/40 transition-colors"
                    >
                      <span className="font-display text-sm font-semibold text-navy-900">
                        {other.index}. {other.title}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-500" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm
                defaultType="quote"
                defaultService={service.title}
                heading={`Request a ${service.title} Proposal`}
                subheading="Our commercial team reviews every inquiry and outlines practical next steps."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
