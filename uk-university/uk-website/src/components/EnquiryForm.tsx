import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import type { EnquiryFormErrors, EnquiryFormValues } from '@/types';
import { validateEnquiryForm } from '@/utils/validation';

const INITIAL_VALUES: EnquiryFormValues = {
  fullName: '',
  email: '',
  phone: '',
  originCountry: '',
  preferredDestination: '',
  studyLevel: '',
  targetIntake: '',
  message: '',
};

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedData, setSubmittedData] = useState<EnquiryFormValues | null>(null);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof EnquiryFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData(values);
  }

  function handleReset() {
    setSubmittedData(null);
    setValues(INITIAL_VALUES);
    setErrors({});
  }

  if (submittedData) {
    return (
      <div
        className="rounded-xl border border-teal-200 bg-teal-50/60 p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-700" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-navy-900">
              Enquiry Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Thank you, <span className="font-semibold">{submittedData.fullName}</span>. Your
              consultation request for{' '}
              <span className="font-semibold">
                {submittedData.preferredDestination === 'Undecided'
                  ? 'UK, USA, or Canada'
                  : submittedData.preferredDestination}
              </span>{' '}
              ({submittedData.studyLevel}, {submittedData.targetIntake}) has been recorded. An
              advisor from our {submittedData.originCountry} desk will contact you at{' '}
              <span className="font-semibold">{submittedData.email}</span> within one business day.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-teal-200/80 pt-5">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-navy-900 transition-colors hover:bg-slate-50"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {errorCount > 0 && (
        <div
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>Please review the highlighted fields below before submitting your enquiry.</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-navy-900">
            Student or Parent Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            placeholder="e.g. Priya Sharma or Wei Zhang"
            aria-invalid={Boolean(errors.fullName)}
            className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.fullName
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy-900">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.email
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-navy-900">
            Phone / WhatsApp Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="+91 98... or +86 13..."
            aria-invalid={Boolean(errors.phone)}
            className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.phone
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="originCountry" className="block text-sm font-medium text-navy-900">
            Country of Residence <span className="text-red-600">*</span>
          </label>
          <select
            id="originCountry"
            name="originCountry"
            value={values.originCountry}
            onChange={handleChange}
            aria-invalid={Boolean(errors.originCountry)}
            className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
              errors.originCountry
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
            }`}
          >
            <option value="">Select country</option>
            <option value="India">India</option>
            <option value="China">China</option>
            <option value="Other">Other</option>
          </select>
          {errors.originCountry && (
            <p className="mt-1 text-xs text-red-700">{errors.originCountry}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="preferredDestination" className="block text-sm font-medium text-navy-900">
            Preferred Destination <span className="text-red-600">*</span>
          </label>
          <select
            id="preferredDestination"
            name="preferredDestination"
            value={values.preferredDestination}
            onChange={handleChange}
            aria-invalid={Boolean(errors.preferredDestination)}
            className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
              errors.preferredDestination
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
            }`}
          >
            <option value="">Select destination</option>
            <option value="UK">United Kingdom</option>
            <option value="USA">United States</option>
            <option value="Canada">Canada</option>
            <option value="Undecided">Undecided / Comparing</option>
          </select>
          {errors.preferredDestination && (
            <p className="mt-1 text-xs text-red-700">{errors.preferredDestination}</p>
          )}
        </div>

        <div>
          <label htmlFor="studyLevel" className="block text-sm font-medium text-navy-900">
            Study Level <span className="text-red-600">*</span>
          </label>
          <select
            id="studyLevel"
            name="studyLevel"
            value={values.studyLevel}
            onChange={handleChange}
            aria-invalid={Boolean(errors.studyLevel)}
            className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
              errors.studyLevel
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
            }`}
          >
            <option value="">Select level</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
            <option value="Foundation / Pathway">Foundation / Pathway</option>
          </select>
          {errors.studyLevel && (
            <p className="mt-1 text-xs text-red-700">{errors.studyLevel}</p>
          )}
        </div>

        <div>
          <label htmlFor="targetIntake" className="block text-sm font-medium text-navy-900">
            Target Intake <span className="text-red-600">*</span>
          </label>
          <select
            id="targetIntake"
            name="targetIntake"
            value={values.targetIntake}
            onChange={handleChange}
            aria-invalid={Boolean(errors.targetIntake)}
            className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
              errors.targetIntake
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
            }`}
          >
            <option value="">Select intake</option>
            <option value="September 2027">September 2027</option>
            <option value="January 2028">January 2028</option>
            <option value="September 2028">September 2028</option>
            <option value="Flexible / Exploring">Flexible / Exploring</option>
          </select>
          {errors.targetIntake && (
            <p className="mt-1 text-xs text-red-700">{errors.targetIntake}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy-900">
          Academic Background & Questions <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us your current school or degree curriculum, intended subject area, and any questions about applications or visas."
          aria-invalid={Boolean(errors.message)}
          className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
            errors.message
              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
              : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-700">{errors.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          No spam or third-party sharing. Your enquiry goes directly to our admissions desk.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          Request Consultation
        </button>
      </div>
    </form>
  );
}
