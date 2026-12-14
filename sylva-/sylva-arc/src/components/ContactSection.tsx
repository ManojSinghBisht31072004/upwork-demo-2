import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MapPin, Phone, Send } from 'lucide-react';
import { CLUB_CONFIG } from '@/config';
import { TRAINING_PROGRAMS } from '@/data/trainings';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ContactFormErrors, ContactFormValues } from '@/types/archery';
import { validateContactForm } from '@/utils/validation';
import { CelticDivider } from '@/components/CelticDivider';

interface ContactSectionProps {
  selectedProgramId: string;
}

export function ContactSection({ selectedProgramId }: ContactSectionProps) {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    contact: '',
    experience: 'beginner',
    sessionInterest: selectedProgramId || TRAINING_PROGRAMS[0].id,
    message: '',
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProgramId) {
      setValues((prev) => ({ ...prev, sessionInterest: selectedProgramId }));
      setSubmitted(false);
    }
  }, [selectedProgramId]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values, t.contact.validation);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setValues({
      name: '',
      contact: '',
      experience: 'beginner',
      sessionInterest: TRAINING_PROGRAMS[0].id,
      message: '',
    });
  };

  return (
    <section
      id="contact"
      ref={ref}
      data-visible={isVisible}
      className="reveal-section bg-[#F1EBDD] py-20 text-[#172D23] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#526747] uppercase">
            {t.contact.kicker}
          </p>
          <h2
            className="mt-3 font-serif font-semibold leading-[1.12] text-[#172D23]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            {t.contact.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#493B2D]">
            {t.contact.lead}
          </p>
          <CelticDivider tone="light" className="my-7 max-w-xs justify-start" />
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Location, Direct Contacts & Map Column */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-sm border border-[#493B2D]/15 bg-[#EAE2D0]/65 p-7">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#526747]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#172D23]">
                    {t.contact.locationTitle}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#172D23]">
                    {t.contact.locationAddress}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#493B2D]/85">
                    {t.contact.locationNote}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#493B2D]/15 pt-6">
                <a
                  href={CLUB_CONFIG.phoneHref}
                  className="inline-flex items-center justify-between gap-3 rounded-sm border border-[#172D23]/25 bg-[#F1EBDD] px-4 py-3 text-sm font-semibold text-[#172D23] transition-colors hover:border-[#172D23] hover:bg-[#E6DEC9]"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#526747]" aria-hidden="true" />
                    <span>{t.contact.phoneLabel}</span>
                  </span>
                  <span className="text-xs font-medium text-[#493B2D] tabular-nums">
                    {CLUB_CONFIG.phoneDisplay}
                  </span>
                </a>

                <a
                  href={CLUB_CONFIG.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-sm bg-[#172D23] px-4 py-3 text-sm font-semibold text-[#F1EBDD] transition-colors hover:bg-[#526747]"
                >
                  <span className="flex items-center gap-2.5">
                    <Send className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                    <span>{t.contact.telegramLabel}</span>
                  </span>
                  <span className="text-xs font-normal text-[#D4BA86]">
                    {CLUB_CONFIG.telegramHandle}
                  </span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed or Woodland Cartographic Placeholder */}
            <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-sm border border-[#493B2D]/20 bg-[#172D23] text-[#F1EBDD]">
              {CLUB_CONFIG.googleMapsEmbedUrl ? (
                <iframe
                  title={t.contact.mapPlaceholderTitle}
                  src={CLUB_CONFIG.googleMapsEmbedUrl}
                  className="h-full min-h-[260px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="relative flex flex-1 flex-col justify-between p-6">
                  {/* Subtle topographic contour SVG */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 220"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M-20 40 Q 90 10, 190 65 T 420 50"
                      fill="none"
                      stroke="#B89A62"
                      strokeWidth="1"
                    />
                    <path
                      d="M-20 95 Q 110 60, 220 110 T 420 95"
                      fill="none"
                      stroke="#B89A62"
                      strokeWidth="1"
                    />
                    <path
                      d="M-20 155 Q 130 120, 240 165 T 420 145"
                      fill="none"
                      stroke="#B89A62"
                      strokeWidth="1"
                    />
                    <circle cx="205" cy="105" r="24" fill="none" stroke="#F1EBDD" strokeWidth="1" />
                    <circle cx="205" cy="105" r="4" fill="#B89A62" />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#F1EBDD]/15 pb-3">
                    <span className="font-serif text-lg font-semibold text-[#F1EBDD]">
                      {t.contact.mapPlaceholderTitle}
                    </span>
                    <span className="text-xs text-[#D4BA86] tabular-nums">
                      {CLUB_CONFIG.coordinatesPlaceholder}
                    </span>
                  </div>

                  <p className="relative z-10 mt-6 max-w-md text-sm leading-relaxed text-[#F1EBDD]/82">
                    {t.contact.mapPlaceholderBody}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Validated Inquiry Form Column */}
          <div className="rounded-sm border border-[#493B2D]/15 bg-[#EAE2D0]/65 p-7 sm:p-9 lg:col-span-7">
            <h3 className="font-serif text-2xl font-semibold text-[#172D23] sm:text-3xl">
              {t.contact.formTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#493B2D]/85">
              {t.contact.formDisclaimer}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-sm border border-[#526747]/35 bg-[#F1EBDD] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#526747]" aria-hidden="true" />
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-[#172D23]">
                      {t.contact.success.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#493B2D]">
                      {t.contact.success.body}
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-5 rounded-sm bg-[#172D23] px-4 py-2.5 text-xs font-semibold text-[#F1EBDD] transition-colors hover:bg-[#526747] cursor-pointer"
                    >
                      {t.contact.success.reset}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#172D23]"
                    >
                      {t.contact.fields.name}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues({ ...values, name: e.target.value })}
                      placeholder={t.contact.fields.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full rounded-sm border border-[#493B2D]/25 bg-[#F1EBDD] px-3.5 py-2.5 text-sm text-[#172D23] placeholder:text-[#493B2D]/50 focus:border-[#172D23] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#7A2E22]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-handle"
                      className="block text-sm font-medium text-[#172D23]"
                    >
                      {t.contact.fields.contact}
                    </label>
                    <input
                      id="contact-handle"
                      type="text"
                      value={values.contact}
                      onChange={(e) => setValues({ ...values, contact: e.target.value })}
                      placeholder={t.contact.fields.contactPlaceholder}
                      aria-invalid={Boolean(errors.contact)}
                      className="mt-1.5 w-full rounded-sm border border-[#493B2D]/25 bg-[#F1EBDD] px-3.5 py-2.5 text-sm text-[#172D23] placeholder:text-[#493B2D]/50 focus:border-[#172D23] focus:outline-none"
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs font-medium text-[#7A2E22]">{errors.contact}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-experience"
                      className="block text-sm font-medium text-[#172D23]"
                    >
                      {t.contact.fields.experience}
                    </label>
                    <select
                      id="contact-experience"
                      value={values.experience}
                      onChange={(e) => setValues({ ...values, experience: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-[#493B2D]/25 bg-[#F1EBDD] px-3.5 py-2.5 text-sm text-[#172D23] focus:border-[#172D23] focus:outline-none"
                    >
                      <option value="beginner">
                        {t.contact.fields.experienceOptions.beginner}
                      </option>
                      <option value="some">
                        {t.contact.fields.experienceOptions.some}
                      </option>
                      <option value="experienced">
                        {t.contact.fields.experienceOptions.experienced}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-session"
                      className="block text-sm font-medium text-[#172D23]"
                    >
                      {t.contact.fields.session}
                    </label>
                    <select
                      id="contact-session"
                      value={values.sessionInterest}
                      onChange={(e) =>
                        setValues({ ...values, sessionInterest: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#493B2D]/25 bg-[#F1EBDD] px-3.5 py-2.5 text-sm text-[#172D23] focus:border-[#172D23] focus:outline-none"
                    >
                      {TRAINING_PROGRAMS.map((program) => (
                        <option key={program.id} value={program.id}>
                          {program.title[language]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#172D23]"
                  >
                    {t.contact.fields.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    placeholder={t.contact.fields.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-sm border border-[#493B2D]/25 bg-[#F1EBDD] px-3.5 py-2.5 text-sm text-[#172D23] placeholder:text-[#493B2D]/50 focus:border-[#172D23] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#7A2E22]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-sm bg-[#172D23] px-6 py-3.5 text-sm font-semibold text-[#F1EBDD] transition-colors duration-150 hover:bg-[#526747] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172D23] sm:w-auto cursor-pointer"
                >
                  {t.contact.fields.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
