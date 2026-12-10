import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/config';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
            >
              <img
                src="/images/logo-mark.svg"
                alt=""
                className="h-7 w-7 shrink-0"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.brandName}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.tagline}. Structured guidance from shortlisting through pre-departure.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Study Destinations</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/destinations#uk"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Study in the UK
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations#usa"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Study in the USA
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations#canada"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Study in Canada
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Advisory Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Admissions Desk</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-300">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                <div>
                  <p>India Desk: {SITE_CONFIG.contactPhoneIndia}</p>
                  <p className="text-xs text-slate-400">{SITE_CONFIG.officeHoursIndia}</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-slate-300">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                <div>
                  <p>China Desk: {SITE_CONFIG.contactPhoneChina}</p>
                  <p className="text-xs text-slate-400">{SITE_CONFIG.officeHoursChina}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. Independent International Education Advisory.
          </p>
          <p>Serving students and families across India and China.</p>
        </div>
      </div>
    </footer>
  );
}
