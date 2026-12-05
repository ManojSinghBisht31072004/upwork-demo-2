import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { ResponsiveImage } from '@/components/ResponsiveImage';

interface CTABannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTABanner({
  title = 'Ready to Start Your Next Project?',
  description = "Let's discuss your requirements, delivery timeline, and how our team can support your commercial objectives.",
  primaryLabel = 'Discuss Your Project',
  primaryTo = '/contact?type=project',
  secondaryLabel = 'Tender & Procurement Desk',
  secondaryTo = '/tender-procurement',
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 border-t border-white/10">
      <div className="absolute inset-0">
        <ResponsiveImage
          src={SITE_CONFIG.images.hero}
          alt="Illuminated modern glass commercial architecture at dusk"
          className="w-full h-full object-cover object-top opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/55"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-steel-300 mb-3">
              Start the Conversation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white tracking-tight leading-tight">
              {title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to={primaryTo}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-navy-950 text-sm font-semibold shadow-[0_12px_32px_rgba(0,0,0,0.28)] hover:bg-slate-100 transition-all whitespace-nowrap"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
            {secondaryLabel && secondaryTo && (
              <Link
                to={secondaryTo}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/30 bg-white/5 text-white text-sm font-semibold hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <span>{secondaryLabel}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
