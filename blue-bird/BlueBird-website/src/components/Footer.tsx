import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { SERVICES } from '../data/services';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#142B3B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Description */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/bluebird-logo.svg"
                alt="Bluebird Windows & Maintenance logo"
                className="h-10 w-10 rounded-md border border-white/15"
                width={40}
                height={40}
              />
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-white">
                  {SITE_CONFIG.businessName}
                </div>
                <div className="text-xs text-[#C5D8DF]">
                  {SITE_CONFIG.tagline}
                </div>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#C5D8DF]/90">
              Residential and commercial window cleaning and exterior property maintenance across the
              Perth Metropolitan Area. Reliable scheduling, careful detailing, and a clear finish.
            </p>

            <div className="pt-1">
              <Link
                to="/quote"
                className="inline-flex items-center justify-center rounded-lg bg-[#6F9FB5] px-5 py-2.5 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#84B2C7]"
              >
                Request a Free Quote
              </Link>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#C5D8DF]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/quote" className="hover:text-white transition-colors">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/owner-portal" className="hover:text-white transition-colors">
                  Owner Booking Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#C5D8DF]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Contact Perth
            </h2>
            <ul className="space-y-3.5 text-sm text-[#C5D8DF]">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#6F9FB5]" aria-hidden="true" />
                  <span className="tabular-nums font-medium text-white">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#6F9FB5]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6F9FB5]" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="inline-flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6F9FB5]" aria-hidden="true" />
                <span>{SITE_CONFIG.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#C5D8DF]/80 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.businessName}. Perth, Western Australia.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
