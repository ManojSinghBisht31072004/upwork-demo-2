import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  CONTACT_CHECKLIST,
  CONTACT_STEPS,
  RESPONSE_TIMES,
} from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SITE_CONFIG } from '../utils/config';
import { downloadOwnerPacket } from '../utils/downloads';

const INTEREST_OPTIONS = [
  'Risk and benefits assessment and benchmarking',
  'Property performance review',
  'Revenue and distribution audit',
  'Renovation and PIP scoping',
  'Full hotel management proposal',
  'Commercial real estate or student housing management',
];

export function ContactPage() {
  useDocumentTitle('Talk to Us');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [hotelBrand, setHotelBrand] = useState('');
  const [cityRooms, setCityRooms] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero & Assessment Form */}
      <section id="contact-form" className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left copy & checklist */}
            <div className="lg:col-span-5">
              <h1 className="font-display text-[36px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-white">
                See where your hotel is leaving money on the table.
              </h1>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#C5CEE0]">
                Contact us for a complimentary risk and benefits assessment with
                benchmarking. No cost and no obligation: you keep the findings,
                whoever manages your hotel.
              </p>

              <ul className="mt-7 space-y-3.5 text-[14px] leading-[1.6] text-[#CBD4E6]">
                {CONTACT_CHECKLIST.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#A8C2AE] mt-1 shrink-0"
                      strokeWidth={2.4}
                    />
                    <span>
                      <strong className="font-semibold text-white">
                        {item.title}:
                      </strong>{' '}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={downloadOwnerPacket}
                className="mt-8 inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-white/25 hover:border-white/55 text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#A8C2AE]" />
                Download the Owner Packet
              </button>
            </div>

            {/* Right form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-xl bg-[#253152] border border-[#A8C2AE]/45 p-8">
                  <div className="flex items-center gap-3 text-[#C8DACB]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <h2 className="font-display text-[22px] font-bold text-white">
                      Thank you — we&apos;ll reply within one business day.
                    </h2>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#D0D8E8]">
                    Your request for <strong>{interest}</strong> has been
                    received. Our CEO or COO will contact{' '}
                    <strong className="text-white">{email}</strong> to arrange
                    your introductory call.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setHotelBrand('');
                      setCityRooms('');
                      setNotes('');
                    }}
                    className="mt-6 text-[14px] font-semibold text-[#C8DACB] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white focus:outline-none focus:border-[#A8C2AE]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white focus:outline-none focus:border-[#A8C2AE]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-hotel"
                        className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                      >
                        Hotel and brand
                      </label>
                      <input
                        id="contact-hotel"
                        type="text"
                        value={hotelBrand}
                        onChange={(e) => setHotelBrand(e.target.value)}
                        className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white focus:outline-none focus:border-[#A8C2AE]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-city"
                        className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                      >
                        City and rooms
                      </label>
                      <input
                        id="contact-city"
                        type="text"
                        value={cityRooms}
                        onChange={(e) => setCityRooms(e.target.value)}
                        className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white focus:outline-none focus:border-[#A8C2AE]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                    >
                      I&apos;m interested in
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white focus:outline-none focus:border-[#A8C2AE]"
                    >
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#1D2742]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                    >
                      Tell us about your property
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white focus:outline-none focus:border-[#A8C2AE]"
                    />
                  </div>

                  {error && (
                    <p className="text-[13.5px] text-amber-300" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14.5px] font-semibold transition-colors cursor-pointer"
                  >
                    Request my complimentary assessment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Five Steps From First Call to Handover */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
            How to get started
          </div>
          <h2 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#141C30]">
            Five steps from first call to handover.
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CONTACT_STEPS.map((item, idx) => (
              <div key={item.step} className="relative">
                <div className="flex items-center">
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-[13.5px] font-bold text-white shrink-0 tabular-nums ${
                      item.highlight ? 'bg-[#556F5B]' : 'bg-[#1D2742]'
                    }`}
                  >
                    {item.step}
                  </span>
                  {idx < CONTACT_STEPS.length - 1 && (
                    <div
                      className="hidden lg:block h-[1px] flex-1 bg-[#DCE1EA] ml-3"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7A8499]">
                  Step {item.step}
                </div>
                <h3 className="mt-1 font-display text-[17px] font-bold text-[#141C30]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4E5970]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Response Times */}
          <div className="mt-14">
            <h3 className="font-display text-[17px] font-bold text-[#141C30]">
              Our response times
            </h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-5">
              {RESPONSE_TIMES.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg bg-[#F4F5F7] border border-[#E3E6EC] px-6 py-5"
                >
                  <div className="font-display text-[20px] font-extrabold text-[#141C30] tabular-nums">
                    {item.value}
                  </div>
                  <div className="mt-1 text-[13.5px] text-[#5B657A]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details */}
      <section className="bg-[#1D2742] text-white py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-white/10">
            <div>
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
                Contact details
              </div>
              <h2 className="mt-2 font-display text-[28px] sm:text-[32px] font-extrabold tracking-[-0.02em] text-white">
                Talk to our leadership team directly.
              </h2>
            </div>
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Request my complimentary assessment
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="flex items-center gap-4 group"
            >
              <span className="w-10 h-10 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center text-[#A8C2AE] shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9AA8C7]">
                  Email
                </div>
                <div className="text-[15px] font-bold text-white group-hover:text-[#C8DACB] transition-colors">
                  {SITE_CONFIG.contactEmail}
                </div>
              </div>
            </a>

            <a
              href={`tel:${SITE_CONFIG.contactPhone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-4 group"
            >
              <span className="w-10 h-10 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center text-[#A8C2AE] shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9AA8C7]">
                  Phone
                </div>
                <div className="text-[15px] font-bold text-white group-hover:text-[#C8DACB] transition-colors tabular-nums">
                  {SITE_CONFIG.contactPhone}
                </div>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <span className="w-10 h-10 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center text-[#A8C2AE] shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9AA8C7]">
                  Office
                </div>
                <div className="text-[15px] font-bold text-white">
                  {SITE_CONFIG.officeAddress}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
