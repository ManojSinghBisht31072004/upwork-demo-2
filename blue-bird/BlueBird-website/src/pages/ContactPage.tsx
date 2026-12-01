import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { isValidAustralianPhone, isValidEmail } from '../utils/storage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    'Contact Us | Bluebird Windows & Maintenance Perth',
    'Call 0437 995 249 or message Bluebird Windows & Maintenance in Perth, WA for residential and commercial window cleaning enquiries.',
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    if (!isValidEmail(email)) nextErrors.email = 'Please enter a valid email address.';
    if (phone.trim() && !isValidAustralianPhone(phone)) {
      nextErrors.phone = 'Please enter a valid Australian phone number.';
    }
    if (message.trim().length < 10) nextErrors.message = 'Please enter a brief message.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSent(true);
  };

  return (
    <div>
      <section className="border-b border-[#C5D8DF]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
              Perth, Western Australia
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-5xl">
              Contact Bluebird
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#64717A] sm:text-lg">
              Call directly during operating hours, send us a message below, or use our 6-step
              quotation builder to upload property photos.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#C5D8DF]/80 bg-white p-6 sm:p-8 space-y-6">
              <div>
                <div className="text-xs font-semibold text-[#6F9FB5]">Phone</div>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2.5 font-display text-xl font-bold tabular-nums text-[#142B3B] hover:text-[#6F9FB5]"
                >
                  <Phone className="h-5 w-5 text-[#6F9FB5]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#6F9FB5]">Email</div>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="mt-1.5 inline-flex items-center gap-2.5 text-sm font-medium text-[#142B3B] hover:text-[#6F9FB5] break-all"
                >
                  <Mail className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#6F9FB5]">Operating Hours</div>
                <div className="mt-1.5 inline-flex items-center gap-2.5 text-sm text-[#64717A]">
                  <Clock className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
                  <span>{SITE_CONFIG.hours}</span>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#6F9FB5]">Service Region</div>
                <div className="mt-1.5 inline-flex items-center gap-2.5 text-sm text-[#64717A]">
                  <MapPin className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
                  <span>{SITE_CONFIG.serviceRegion}</span>
                </div>
              </div>

              <div className="border-t border-[#E6ECEF] pt-5">
                <p className="text-xs leading-relaxed text-[#64717A]">
                  Need pricing for windows, pressure cleaning, gutters, or solar panels? Upload
                  photos directly through our quotation request form.
                </p>
                <Link
                  to="/quote"
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3D52]"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* General Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#C5D8DF]/80 bg-white p-6 sm:p-8">
              {sent ? (
                <div className="space-y-4 py-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF6EF] text-[#175938]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#142B3B]">
                    Message Recorded
                  </h2>
                  <p className="text-sm leading-relaxed text-[#64717A]">
                    Thank you, {name}. In this prototype preview, form submission is simulated. For
                    immediate assistance in Perth, please call{' '}
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-semibold text-[#142B3B] underline"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>{' '}
                    or email{' '}
                    <a
                      href={SITE_CONFIG.emailHref}
                      className="font-semibold text-[#142B3B] underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="inline-flex min-h-10 items-center rounded-lg border border-[#C5D8DF] px-4 py-2 text-xs font-semibold text-[#142B3B]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#142B3B]">
                      Send a General Enquiry
                    </h2>
                    <p className="mt-1 text-sm text-[#64717A]">
                      Questions about commercial maintenance, strata scheduling, or service areas?
                    </p>
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#142B3B]">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#142B3B]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#142B3B]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#142B3B]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#142B3B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E3D52]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
