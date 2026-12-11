import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SERVICES } from '@/src/data/services';
import { SITE_CONFIG } from '@/src/config';
import { useDocumentTitle } from '@/src/utils/seo';

interface ContactLocationState {
  selectedService?: string;
}

interface FormValues {
  name: string;
  email: string;
  organisation: string;
  areaOfInterest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  message?: string;
}

const INTEREST_OPTIONS = [
  'General Enquiry',
  'People Overview',
  'Process Overview',
  'Technology Overview',
  ...SERVICES.map((s) => s.title),
];

export default function ContactPage() {
  useDocumentTitle(
    'Contact Telligent Solutions | Start the Conversation',
    'Get in touch with Telligent Solutions in Ireland regarding People, Process, Compliance, Digital Learning or Workforce Technology.'
  );

  const [searchParams] = useSearchParams();
  const location = useLocation();
  const state = location.state as ContactLocationState | null;

  const incomingService =
    state?.selectedService || searchParams.get('service') || '';

  const matchedInterest =
    INTEREST_OPTIONS.find(
      (opt) => opt.toLowerCase() === incomingService.trim().toLowerCase()
    ) || (incomingService ? incomingService : '');

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    organisation: '',
    areaOfInterest: matchedInterest,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (matchedInterest) {
      setValues((prev) => ({
        ...prev,
        areaOfInterest: matchedInterest,
      }));
    }
  }, [matchedInterest]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!values.organisation.trim()) {
      nextErrors.organisation = 'Please enter your organisation name.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief summary of your goals or question (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues({
      name: '',
      email: '',
      organisation: '',
      areaOfInterest: '',
      message: '',
    });
    setErrors({});
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#092B50] text-white py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white font-medium">Contact</span>
          </nav>

          <div className="max-w-3xl">
            <div className="text-sm font-semibold text-[#F4729B] mb-2">
              Start the Conversation
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
              Contact Telligent Solutions
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Tell us about your team, operational goals or technology plans. We respond directly
              without pushy sales scripts.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Form + Details */}
      <section className="py-14 lg:py-20 bg-[#F4F6F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
              <h2 className="text-xl font-bold text-[#092B50] mb-3">
                Speak with our advisory team
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Whether you are exploring a leadership capability review, streamlining SOPs and
                compliance operations, or selecting a digital learning platform, we can arrange an
                initial discovery conversation.
              </p>

              <div className="space-y-4 text-sm text-[#092B50]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#A30D45] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-slate-600">{SITE_CONFIG.location}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#A30D45] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-slate-600 hover:text-[#A30D45]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#A30D45] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Telephone</div>
                    <div className="text-slate-600 tabular-nums">{SITE_CONFIG.phone}</div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-6 pt-4 border-t border-slate-100">
                {SITE_CONFIG.officeNote}
              </p>
            </div>

            <div className="bg-[#092B50] text-white rounded-2xl p-6 sm:p-8">
              <h3 className="text-base font-bold mb-2">Specialist Partner Enquiries</h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Looking for statutory health and safety consultancy with{' '}
                <strong className="text-white">MELA Safety</strong> or core HRIS exploration with{' '}
                <strong className="text-white">HiBob</strong>? Mention it in your message and we
                will make the right introduction alongside our workforce transformation advice.
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-xs">
            {submitted ? (
              <div className="py-6" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#092B50] mb-2">
                  Enquiry recorded
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  Thank you, <strong className="text-[#092B50]">{values.name}</strong>. Your
                  enquiry for <strong className="text-[#092B50]">{values.organisation}</strong>{' '}
                  has been validated and prepared for review.
                </p>

                <div className="rounded-xl bg-[#F4F6F9] border border-slate-200 p-5 space-y-2 text-sm text-slate-700 mb-6">
                  <div>
                    <strong className="text-[#092B50]">Work Email:</strong> {values.email}
                  </div>
                  <div>
                    <strong className="text-[#092B50]">Area of Interest:</strong>{' '}
                    {values.areaOfInterest || 'General Enquiry'}
                  </div>
                  <div>
                    <strong className="text-[#092B50]">Message:</strong> {values.message}
                  </div>
                </div>

                <p className="text-xs text-slate-500 mb-6">
                  Note: This static frontend build validates and confirms enquiries client-side.
                  Connect your preferred form handler or CRM endpoint when deploying to production.
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 border border-slate-300 text-[#092B50] hover:bg-[#F4F6F9] text-sm font-semibold px-6 py-3 rounded-full transition-colors"
                  >
                    Return Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-[#092B50] mb-1">
                    Send us an enquiry
                  </h2>
                  <p className="text-sm text-slate-600">
                    Fields marked with <span className="text-[#A30D45]">*</span> are required.
                  </p>
                </div>

                {matchedInterest && (
                  <div className="rounded-xl bg-[#F4F6F9] border border-slate-200 px-4 py-3 text-sm text-[#092B50]">
                    Pre-selected service from your previous page:{' '}
                    <strong className="text-[#A30D45]">{matchedInterest}</strong>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#092B50] mb-1.5"
                    >
                      Name <span className="text-[#A30D45]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues({ ...values, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#092B50] focus:outline-none focus:ring-2 focus:ring-[#A30D45] ${
                        errors.name ? 'border-[#A30D45]' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs font-medium text-[#A30D45] mt-1.5">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#092B50] mb-1.5"
                    >
                      Work Email <span className="text-[#A30D45]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="name@company.ie"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#092B50] focus:outline-none focus:ring-2 focus:ring-[#A30D45] ${
                        errors.email ? 'border-[#A30D45]' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs font-medium text-[#A30D45] mt-1.5">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-organisation"
                      className="block text-sm font-semibold text-[#092B50] mb-1.5"
                    >
                      Organisation <span className="text-[#A30D45]">*</span>
                    </label>
                    <input
                      id="contact-organisation"
                      name="organisation"
                      type="text"
                      required
                      value={values.organisation}
                      onChange={(e) => {
                        setValues({ ...values, organisation: e.target.value });
                        if (errors.organisation) setErrors({ ...errors, organisation: undefined });
                      }}
                      placeholder="Company or organisation name"
                      aria-invalid={Boolean(errors.organisation)}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#092B50] focus:outline-none focus:ring-2 focus:ring-[#A30D45] ${
                        errors.organisation ? 'border-[#A30D45]' : 'border-slate-300'
                      }`}
                    />
                    {errors.organisation && (
                      <p className="text-xs font-medium text-[#A30D45] mt-1.5">
                        {errors.organisation}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-sm font-semibold text-[#092B50] mb-1.5"
                    >
                      Area of Interest (Optional)
                    </label>
                    <select
                      id="contact-interest"
                      name="areaOfInterest"
                      value={values.areaOfInterest}
                      onChange={(e) => setValues({ ...values, areaOfInterest: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#092B50] bg-white focus:outline-none focus:ring-2 focus:ring-[#A30D45]"
                    >
                      <option value="">Select a service or topic...</option>
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#092B50] mb-1.5"
                  >
                    How can we help? <span className="text-[#A30D45]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues({ ...values, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Share a brief overview of your goals, challenges or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 rounded-lg border text-sm text-[#092B50] focus:outline-none focus:ring-2 focus:ring-[#A30D45] ${
                      errors.message ? 'border-[#A30D45]' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs font-medium text-[#A30D45] mt-1.5">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Send Enquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
