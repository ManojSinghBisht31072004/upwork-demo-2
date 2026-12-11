import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Users,
  Youtube,
} from 'lucide-react';
import { APP_CONFIG } from '@/config';

interface ContactFormState {
  name: string;
  email: string;
  topic: 'General Enquiry' | 'Private Catering' | 'Pop-Up Venue Collaboration' | 'Dietary Question';
  message: string;
}

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    topic: 'General Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a few details (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      topic: 'General Enquiry',
      message: '',
    });
  };

  return (
    <div>
      {/* Header */}
      <section className="tropical-dark-surface border-b border-[#FFF2D8]/10 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.14em] text-[#FFC928]">
            GET IN TOUCH
          </p>
          <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">
            Contact &amp; Catering
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#FFF2D8]/85">
            Planning a private celebration, corporate lunch, or neighborhood festival? Reach
            out to our pop-up team below.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="cream-linen-surface py-12 text-[#073B2A] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info & Catering */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#073B2A]/12 bg-[#FFFDF7] p-7 shadow-sm">
                <h2 className="font-display text-2xl text-[#073B2A]">
                  Demo Contact Details
                </h2>
                <p className="mt-1 text-xs text-[#A34321] font-medium">
                  Placeholder contact info for prototype demonstration
                </p>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#C85A32] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#073B2A]">General Email (Demo)</p>
                      <p className="text-[#073B2A]/80">{APP_CONFIG.demoContact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#C85A32] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#073B2A]">Phone Line (Demo Placeholder)</p>
                      <p className="text-[#073B2A]/80">{APP_CONFIG.demoContact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#C85A32] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#073B2A]">Pop-Up Region</p>
                      <p className="text-[#073B2A]/80">{APP_CONFIG.demoContact.city}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#C85A32] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#073B2A]">Service Window</p>
                      <p className="text-[#073B2A]/80">{APP_CONFIG.demoContact.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#073B2A]/10 pt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#073B2A]/70">
                    Follow Soul &amp; Spice
                  </p>
                  <div className="mt-3 flex items-center gap-2.5">
                    <a
                      href={APP_CONFIG.socialLinks[0].href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#073B2A] text-[#FFF2D8] hover:bg-[#FFC928] hover:text-[#073B2A] transition-colors"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={APP_CONFIG.socialLinks[1].href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#073B2A] text-[#FFF2D8] hover:bg-[#FFC928] hover:text-[#073B2A] transition-colors"
                    >
                      <Facebook className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={APP_CONFIG.socialLinks[3].href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="YouTube"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#073B2A] text-[#FFF2D8] hover:bg-[#FFC928] hover:text-[#073B2A] transition-colors"
                    >
                      <Youtube className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Catering Card */}
              <div className="rounded-3xl bg-[#073B2A] p-7 text-[#FFF2D8] shadow-lg">
                <div className="flex items-center gap-2.5 text-[#FFC928]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-display text-2xl">Private Catering &amp; Festivals</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#FFF2D8]/85">
                  Bring our full Southern &amp; Caribbean spread—or our silver pop-up
                  trailer—to weddings, studio wrap parties, and team gatherings of 25 to 400
                  guests.
                </p>
                <p className="mt-3 text-xs text-[#FFC928]">
                  Catering Desk (Demo): {APP_CONFIG.demoContact.cateringEmail}
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#073B2A]/12 bg-[#FFFDF7] p-7 shadow-xl sm:p-9">
                <h2 className="font-display text-3xl text-[#073B2A]">Send Us a Message</h2>
                <p className="mt-1.5 text-sm text-[#073B2A]/75">
                  Tell us about your upcoming event, catering guest count, or menu question.
                </p>

                {submitted && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-2xl border border-[#073B2A]/15 bg-[#FFF2D8] p-4 text-sm text-[#073B2A]"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#C85A32] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold">Message received (Demo Confirmation)</p>
                      <p className="mt-0.5 text-xs text-[#073B2A]/80">
                        Thank you for reaching out! No live email is dispatched in this
                        prototype environment.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#073B2A]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Maya Campbell"
                        className="mt-1.5 w-full rounded-xl border border-[#073B2A]/20 bg-white px-4 py-2.5 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#A34321]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#073B2A]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="maya@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#073B2A]/20 bg-white px-4 py-2.5 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#A34321]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold text-[#073B2A]">
                      Enquiry Type
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          topic: e.target.value as ContactFormState['topic'],
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#073B2A]/20 bg-white px-4 py-2.5 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Private Catering">Private Catering</option>
                      <option value="Pop-Up Venue Collaboration">Pop-Up Venue Collaboration</option>
                      <option value="Dietary Question">Dietary Question</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[#073B2A]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your event date, expected guest count, or question..."
                      className="mt-1.5 w-full rounded-xl border border-[#073B2A]/20 bg-white px-4 py-2.5 text-sm text-[#073B2A] focus:border-[#073B2A] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#A34321]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-[#FFC928] px-8 py-3.5 text-sm font-bold text-[#073B2A] shadow-md transition-colors hover:bg-[#FFB800]"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
