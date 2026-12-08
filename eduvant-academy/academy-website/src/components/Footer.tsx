import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG } from '@/src/config';

interface FooterProps {
  onOpenCounselling: () => void;
}

export function Footer({ onOpenCounselling }: FooterProps) {
  return (
    <footer className="border-t border-[#1E3A66] bg-[#0F2342] text-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="font-display text-xl font-semibold tracking-tight text-white">
              {SITE_CONFIG.brandName}
            </Link>
            <p className="text-sm text-[#E6CFA0]">{SITE_CONFIG.tagline}</p>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              An academic institution dedicated to Indian competitive examinations, international entrance testing, English proficiency, and global admissions mentorship.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B43]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.addressLine1}, {SITE_CONFIG.contact.addressLine2}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C59B43]" aria-hidden="true" />
                <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-white">
                  {SITE_CONFIG.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C59B43]" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white">
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Academic Tracks */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
              Examination Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/programs/jee-main-advanced" className="hover:text-white">
                  JEE Main &amp; Advanced
                </Link>
              </li>
              <li>
                <Link to="/programs/neet-ug" className="hover:text-white">
                  NEET UG Medical Entrance
                </Link>
              </li>
              <li>
                <Link to="/programs/cuet-ug" className="hover:text-white">
                  CUET (UG) Central Universities
                </Link>
              </li>
              <li>
                <Link to="/programs/digital-sat" className="hover:text-white">
                  Digital SAT &amp; ACT Prep
                </Link>
              </li>
              <li>
                <Link to="/programs/ielts-proficiency" className="hover:text-white">
                  IELTS Academic &amp; General
                </Link>
              </li>
              <li>
                <Link to="/programs/university-application-guidance" className="hover:text-white">
                  Study Abroad Admissions
                </Link>
              </li>
            </ul>
          </div>

          {/* Institution */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
              Institution
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-white">
                  Faculty Directory
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-white">
                  Results (Demo)
                </Link>
              </li>
              <li>
                <Link to="/success-stories" className="hover:text-white">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link to="/study-abroad" className="hover:text-white">
                  Study Abroad Hubs
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white">
                  Resources &amp; Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Admissions Action */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
              Admissions Desk
            </h3>
            <p className="text-sm text-slate-300">
              {SITE_CONFIG.contact.hours}
            </p>
            <div className="flex flex-col gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenCounselling}
                className="rounded-md bg-[#C59B43] px-4 py-2.5 text-sm font-semibold text-[#09162B] transition-colors hover:bg-[#D5AE5A] whitespace-nowrap"
              >
                Book Counselling Session
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#325180] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#18335E] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
                <span>WhatsApp Admissions Desk</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#1E3A66] pt-6 text-xs text-slate-400 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Eduvant Academy. Academic Prototype.</p>
          <p>{SITE_CONFIG.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
