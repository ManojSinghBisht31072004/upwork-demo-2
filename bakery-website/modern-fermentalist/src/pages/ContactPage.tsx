import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useBakery } from '@/context/BakeryContext';
import { publicApi } from '@/services/bakeryApi';

export function ContactPage() {
  const { settings, siteContent, pushToast, refreshData } = useBakery();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Bread Drop & Pickup');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await publicApi.submitContact({ name, email, topic, message });
      await refreshData();
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      pushToast({
        type: 'success',
        title: 'Message sent to the bakery',
        description: 'We typically reply within one business day.',
      });
    } catch (err) {
      pushToast({
        type: 'error',
        title: 'Please check the form',
        description: err instanceof Error ? err.message : 'Unable to send message.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-14">
      <div className="max-w-2xl pb-8 border-b border-[#2A1E17]/10">
        <p className="text-xs text-[#7C685A]">Staten Island, New York</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2A1E17] mt-1.5">
          Contact & Pickup Location
        </h1>
        <p className="text-sm sm:text-base text-[#5C473B] mt-3 leading-relaxed">
          Questions about an upcoming Bread Drop, allergens, workshops, or special neighborhood
          orders? Reach out below or stop by during your scheduled pickup slot.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Bakery info + illustrated Staten Island map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-6 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#B45B3E] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-[#2A1E17]">Pickup Window</p>
                <p className="text-[#5C473B] mt-0.5">{settings.pickupLocation}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#B45B3E] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-[#2A1E17]">Pickup Hours</p>
                <p className="text-[#5C473B] mt-0.5">{siteContent.pickupHours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#B45B3E] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-[#2A1E17]">Email</p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="text-[#5C473B] hover:text-[#2A1E17] underline underline-offset-4 mt-0.5 inline-block"
                >
                  {settings.contactEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#B45B3E] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-[#2A1E17]">Phone / Pickup Text</p>
                <p className="text-[#5C473B] mt-0.5 tabular-nums">{settings.contactPhone}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A1E17]/8 flex items-center justify-between text-xs text-[#7C685A]">
              <span>Instagram: {APP_CONFIG.instagramHandle}</span>
              <span>West Brighton, SI</span>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#2A1E17]/12 bg-white">
            <img
              src="/images/staten-island-map.svg"
              alt="Map of The Modern Fermentalist pickup window in West Brighton, Staten Island, NY"
              className="w-full h-auto block"
            />
            <div className="px-5 py-3.5 border-t border-[#2A1E17]/8 text-xs text-[#5C473B] flex items-center justify-between">
              <span>Google Maps Location Preview · West Brighton</span>
              <span className="font-mono text-[11px] text-[#7C685A]">40.6340° N, 74.1112° W</span>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-[#2A1E17]/10 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#3D6B52] mx-auto" strokeWidth={1.6} />
                <h2 className="font-serif text-2xl text-[#2A1E17]">
                  Thank you for writing to us
                </h2>
                <p className="text-sm text-[#5C473B] max-w-md mx-auto leading-relaxed">
                  Your note has been logged for our bakery team. We’ll reply as soon as the next
                  batch comes out of the oven.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl text-[#2A1E17]">Send a Message</h2>
                  <p className="text-xs text-[#7C685A] mt-1">
                    For existing order changes, please include your order number (e.g. MF-2026-1042).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#2A1E17] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Marchetti"
                      className="w-full px-3.5 min-h-[44px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#2A1E17] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@example.com"
                      className="w-full px-3.5 min-h-[44px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-[#2A1E17] mb-1.5">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 min-h-[44px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17]"
                  >
                    <option>Bread Drop & Pickup</option>
                    <option>Order Question or Cancellation</option>
                    <option>Allergens & Ingredients</option>
                    <option>Workshops & Private Events</option>
                    <option>Wholesale & Local Collaborations</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#2A1E17] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-6 min-h-[46px] rounded-lg bg-[#B45B3E] text-[#FAF7F2] text-sm font-medium hover:bg-[#94442B] transition-colors disabled:opacity-50"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
