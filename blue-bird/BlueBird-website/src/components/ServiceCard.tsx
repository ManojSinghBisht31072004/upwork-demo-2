import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  featured?: boolean;
}

export function ServiceCard({ service, featured = false }: ServiceCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-[#C5D8DF]/80 bg-white transition-colors duration-200 hover:border-[#6F9FB5] ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <Link
        to={`/services/${service.slug}`}
        className={`relative block overflow-hidden bg-[#EBF1F4] ${
          featured ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[320px]' : 'aspect-[16/10]'
        }`}
      >
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? 'lg:col-span-5 lg:p-8' : ''
        }`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#64717A]">
            <span className="tabular-nums text-[#6F9FB5]">{service.number}.</span>
            <span aria-hidden="true">·</span>
            <span>{service.categoryLabel}</span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#142B3B]">
            <Link
              to={`/services/${service.slug}`}
              className="hover:text-[#6F9FB5] transition-colors"
            >
              {service.title}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#64717A]">
            {service.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#F0F3F5] flex items-center justify-between gap-4">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B3B] transition-colors group-hover:text-[#6F9FB5] whitespace-nowrap"
          >
            <span>Learn More</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <Link
            to={`/quote?service=${service.slug}`}
            className="text-xs font-medium text-[#64717A] hover:text-[#142B3B] transition-colors whitespace-nowrap"
          >
            Quote This Service
          </Link>
        </div>
      </div>
    </article>
  );
}
