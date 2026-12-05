import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { getWhatsAppUrl } from '@/config';
import type { InquiryType, LeadFormPayload, LeadSubmissionResult } from '@/types';
import {
  submitLeadInquiry,
  validateLeadForm,
  type LeadValidationErrors,
} from '@/utils/leadSubmission';

interface InquiryFormProps {
  defaultType?: InquiryType;
  defaultService?: string;
  hideTypeSelector?: boolean;
  heading?: string;
  subheading?: string;
}

const INQUIRY_TABS: { id: InquiryType; label: string; description: string }[] = [
  {
    id: 'quote',
    label: 'Request a Quote',
    description: 'Share your scope and target timeline for a commercial proposal.',
  },
  {
    id: 'project',
    label: 'Discuss a Project',
    description: 'Schedule an initial consultation with a senior delivery director.',
  },
  {
    id: 'tender',
    label: 'Tender / Partnership',
    description: 'Invite NEXORA GROUP to an RFP, pre-qualification, or joint venture.',
  },
];

const TIMELINE_OPTIONS = [
  'Immediate (Within 30 days)',
  'Near-Term (1 – 3 months)',
  'Planned (3 – 6 months)',
  'Long-Term / Multi-Phase (6+ months)',
  'Tender Submission Window',
];

export function InquiryForm({
  defaultType = 'quote',
  defaultService = '',
  hideTypeSelector = false,
  heading,
  subheading,
}: InquiryFormProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>(defaultType);
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceRequired, setServiceRequired] = useState(
    defaultService || SERVICES_DATA[0].title,
  );
  const [projectTimeline, setProjectTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [tenderReference, setTenderReference] = useState('');
  const [projectDetails, setProjectDetails] = useState('');

  const [errors, setErrors] = useState<LeadValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  const activeTab = INQUIRY_TABS.find((tab) => tab.id === inquiryType) || INQUIRY_TABS[0];

  const handleReset = () => {
    setResult(null);
    setSubmitError(null);
    setErrors({});
    setFullName('');
    setCompanyName('');
    setEmail('');
    setPhone('');
    setEstimatedBudget('');
    setTenderReference('');
    setProjectDetails('');
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const payload: LeadFormPayload = {
      inquiryType,
      fullName,
      companyName,
      email,
      phone,
      serviceRequired,
      projectTimeline,
      estimatedBudget: estimatedBudget.trim() || undefined,
      tenderReference: tenderReference.trim() || undefined,
      projectDetails,
    };

    const validationErrors = validateLeadForm(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const submissionResult = await submitLeadInquiry(payload);
      setResult(submissionResult);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while processing your inquiry. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-700" aria-hidden="true" />
          </div>
          <div className="space-y-3 flex-1">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Inquiry Recorded · Reference {result.referenceId}
              </p>
              <h3 className="font-display text-2xl font-bold text-navy-900 mt-1">
                Thank you, {fullName}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {result.message}
            </p>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700 space-y-1.5">
              <p>
                <span className="font-semibold text-navy-900">Inquiry Type:</span>{' '}
                {activeTab.label}
              </p>
              <p>
                <span className="font-semibold text-navy-900">Organization:</span> {companyName}
              </p>
              <p>
                <span className="font-semibold text-navy-900">Primary Service:</span>{' '}
                {serviceRequired}
              </p>
              <p>
                <span className="font-semibold text-navy-900">Response Email:</span> {email}
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Submit Another Inquiry</span>
              </button>
              <a
                href={getWhatsAppUrl(
                  `Hello NEXORA GROUP, I just prepared inquiry ${result.referenceId} regarding ${serviceRequired} for ${companyName}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-navy-900 text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-steel-600" />
                <span>Continue on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      {(heading || subheading) && (
        <div className="mb-6">
          {heading && (
            <h3 className="font-display text-2xl font-bold text-navy-900">{heading}</h3>
          )}
          {subheading && (
            <p className="mt-2 text-sm sm:text-base text-slate-600">{subheading}</p>
          )}
        </div>
      )}

      {!hideTypeSelector && (
        <div className="mb-6">
          <div
            role="tablist"
            aria-label="Inquiry category"
            className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 bg-slate-100 rounded-xl"
          >
            {INQUIRY_TABS.map((tab) => {
              const selected = inquiryType === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setInquiryType(tab.id)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                    selected
                      ? 'bg-white text-navy-900 shadow-xs'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-sm text-slate-600">{activeTab.description}</p>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Submission Error</p>
            <p className="mt-0.5">{submitError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor={`fullName-${defaultType}`}
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id={`fullName-${defaultType}`}
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              placeholder="e.g. Jordan Ellis"
              aria-invalid={Boolean(errors.fullName)}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-900 bg-white transition-colors ${
                errors.fullName
                  ? 'border-red-400 focus:border-red-600'
                  : 'border-slate-300 focus:border-steel-600'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`companyName-${defaultType}`}
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Company / Organization <span className="text-red-600">*</span>
            </label>
            <input
              id={`companyName-${defaultType}`}
              type="text"
              autoComplete="organization"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                if (errors.companyName)
                  setErrors((prev) => ({ ...prev, companyName: undefined }));
              }}
              placeholder="e.g. Meridian Infrastructure Ltd."
              aria-invalid={Boolean(errors.companyName)}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-900 bg-white transition-colors ${
                errors.companyName
                  ? 'border-red-400 focus:border-red-600'
                  : 'border-slate-300 focus:border-steel-600'
              }`}
            />
            {errors.companyName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.companyName}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor={`email-${defaultType}`}
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Business Email <span className="text-red-600">*</span>
            </label>
            <input
              id={`email-${defaultType}`}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-900 bg-white transition-colors ${
                errors.email
                  ? 'border-red-400 focus:border-red-600'
                  : 'border-slate-300 focus:border-steel-600'
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`phone-${defaultType}`}
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id={`phone-${defaultType}`}
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="+1 (555) 000-0000"
              aria-invalid={Boolean(errors.phone)}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-900 bg-white transition-colors ${
                errors.phone
                  ? 'border-red-400 focus:border-red-600'
                  : 'border-slate-300 focus:border-steel-600'
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor={`serviceRequired-${defaultType}`}
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Service Required <span className="text-red-600">*</span>
            </label>
            <select
              id={`serviceRequired-${defaultType}`}
              value={serviceRequired}
              onChange={(e) => {
                setServiceRequired(e.target.value);
                if (errors.serviceRequired)
                  setErrors((prev) => ({ ...prev, serviceRequired: undefined }));
              }}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-steel-600"
            >
              {SERVICES_DATA.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Multi-Service Commercial Package">
                Multi-Service Commercial Package
              </option>
              <option value="Tender / RFP Pre-Qualification">
                Tender / RFP Pre-Qualification
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor={`projectTimeline-${defaultType}`}
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Target Timeline
            </label>
            <select
              id={`projectTimeline-${defaultType}`}
              value={projectTimeline}
              onChange={(e) => setProjectTimeline(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-steel-600"
            >
              {TIMELINE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {inquiryType === 'tender' ? (
          <div>
            <label
              htmlFor={`tenderRef-${defaultType}`}
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Tender / RFP Reference Number (Optional)
            </label>
            <input
              id={`tenderRef-${defaultType}`}
              type="text"
              value={tenderReference}
              onChange={(e) => setTenderReference(e.target.value)}
              placeholder="e.g. RFP-2026-0412 or Portal ID"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-steel-600"
            />
          </div>
        ) : (
          <div>
            <label
              htmlFor={`budget-${defaultType}`}
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Estimated Project Scope / Budget Band (Optional)
            </label>
            <input
              id={`budget-${defaultType}`}
              type="text"
              value={estimatedBudget}
              onChange={(e) => setEstimatedBudget(e.target.value)}
              placeholder="e.g. $100k – $500k, Multi-Site Program, or TBD"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-steel-600"
            />
          </div>
        )}

        <div>
          <label
            htmlFor={`projectDetails-${defaultType}`}
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Project Details &amp; Objectives <span className="text-red-600">*</span>
          </label>
          <textarea
            id={`projectDetails-${defaultType}`}
            rows={4}
            value={projectDetails}
            onChange={(e) => {
              setProjectDetails(e.target.value);
              if (errors.projectDetails)
                setErrors((prev) => ({ ...prev, projectDetails: undefined }));
            }}
            placeholder="Outline your project scope, site location, procurement deadlines, or key technical requirements..."
            aria-invalid={Boolean(errors.projectDetails)}
            className={`w-full px-4 py-3 rounded-lg border text-sm text-slate-900 bg-white transition-colors resize-y ${
              errors.projectDetails
                ? 'border-red-400 focus:border-red-600'
                : 'border-slate-300 focus:border-steel-600'
            }`}
          />
          {errors.projectDetails && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.projectDetails}</span>
            </p>
          )}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500 max-w-sm">
            Frontend validation active. Connect a CRM or email webhook via{' '}
            <code className="font-mono text-slate-700">VITE_CONTACT_WEBHOOK_URL</code> for live
            routing.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <span>
                  {inquiryType === 'tender'
                    ? 'Submit Tender Inquiry'
                    : inquiryType === 'project'
                      ? 'Schedule Project Discussion'
                      : 'Request Commercial Quote'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
