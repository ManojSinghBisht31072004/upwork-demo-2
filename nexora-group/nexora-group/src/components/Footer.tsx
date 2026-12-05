import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '@/config';
import { SERVICES_DATA } from '@/data/services';
import { BrandLogo } from '@/components/BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Company Summary */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm font-medium text-steel-300 tracking-wide">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A B2B professional services and project delivery partner focused on structured
              governance, technical discipline, and dependable commercial outcomes.
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-steel-300" />
                <span>WhatsApp Commercial Desk</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">Company</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-slate-400 hover:text-white transition-colors">
                  Projects &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-slate-400 hover:text-white transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link
                  to="/tender-procurement"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Tender &amp; Procurement
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact &amp; Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">Services</h2>
            <ul className="space-y-3 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact?type=tender"
                  className="text-steel-300 hover:text-white transition-colors"
                >
                  Submit a Tender Inquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">Commercial Contact</h2>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 text-steel-300 shrink-0" />
                  <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-steel-300 shrink-0" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-steel-300 shrink-0" />
                <span>{SITE_CONFIG.contact.headquarters}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. All rights reserved.{' '}
            <span className="text-slate-500">
              Sample corporate demonstration content — customize via src/config.ts and src/data/.
            </span>
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <Link to="/tender-procurement" className="hover:text-white transition-colors">
              Compliance &amp; QA
            </Link>
            <Link to="/contact?type=quote" className="hover:text-white transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
