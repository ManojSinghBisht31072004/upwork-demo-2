import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import type { PropertyRecord } from '@/types/property';
import { isListedStatus } from '@/utils/formatters';

interface ContactFormProps {
  property: PropertyRecord;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactForm({ property }: ContactFormProps) {
  const isCommercial = property.category === 'commercial';
  const listed = isListedStatus(property.listingStatus);

  const defaultMessage = listed
    ? `Hello, I would like to request more information about ${property.address} in ${property.city}, ${property.provinceCode}.`
    : `Hello, I viewed the sample address profile for ${property.address} (${property.city}) and would like to be notified about similar properties nearby.`;

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: defaultMessage,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const phoneDigits = values.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      next.phone = 'Please enter a 10-digit Canadian phone number.';
    }
    if (values.message.trim().length < 12) {
      next.message = 'Please include a short message (at least 12 characters).';
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="font-display text-lg font-bold text-[#0F1F38]">
        {isCommercial
          ? 'Contact Commercial Broker'
          : listed
            ? 'Request Information'
            : 'Inquire About Nearby Listings'}
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-slate-600">
        {isCommercial
          ? 'Submit a lease or purchase inquiry for this commercial property (prototype form — no external email is sent).'
          : listed
            ? 'Request floor plans, viewing availability, or additional details (prototype demonstration form).'
            : 'Since this address is not currently listed, request alerts for comparable residences in the same neighbourhood.'}
      </p>

      {submitted ? (
        <div
          role="status"
          className="mt-5 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-4"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#15803D]">
                Demo inquiry recorded
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                Thank you, {form.name}. Your inquiry for {property.address} was validated locally in this prototype. No external email was transmitted.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    email: '',
                    phone: '',
                    message: defaultMessage,
                  });
                }}
                className="mt-3 text-xs font-semibold text-[#2B5B84] hover:underline"
              >
                Send another inquiry
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="contact-name" className="mb-1 block text-xs font-medium text-slate-700">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder="Jordan Tremblay"
              aria-invalid={Boolean(errors.name)}
              className={`h-10 w-full rounded-lg border px-3 text-sm text-[#0F1F38] focus:outline-none focus:ring-2 ${
                errors.name
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-200 focus:border-[#2B5B84] focus:ring-[#2B5B84]/15'
              }`}
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1 block text-xs font-medium text-slate-700">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              placeholder="jordan@example.ca"
              aria-invalid={Boolean(errors.email)}
              className={`h-10 w-full rounded-lg border px-3 text-sm text-[#0F1F38] focus:outline-none focus:ring-2 ${
                errors.email
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-200 focus:border-[#2B5B84] focus:ring-[#2B5B84]/15'
              }`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-phone" className="mb-1 block text-xs font-medium text-slate-700">
              Phone Number
            </label>
            <input
              id="contact-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => {
                setForm({ ...form, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: undefined });
              }}
              placeholder="(416) 555-0194"
              aria-invalid={Boolean(errors.phone)}
              className={`h-10 w-full rounded-lg border px-3 text-sm text-[#0F1F38] focus:outline-none focus:ring-2 ${
                errors.phone
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-200 focus:border-[#2B5B84] focus:ring-[#2B5B84]/15'
              }`}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1 block text-xs font-medium text-slate-700">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => {
                setForm({ ...form, message: e.target.value });
                if (errors.message) setErrors({ ...errors, message: undefined });
              }}
              aria-invalid={Boolean(errors.message)}
              className={`w-full rounded-lg border p-3 text-sm text-[#0F1F38] focus:outline-none focus:ring-2 ${
                errors.message
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-200 focus:border-[#2B5B84] focus:ring-[#2B5B84]/15'
              }`}
            />
            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2B5B84] px-4 text-sm font-semibold text-white hover:bg-[#1E4668] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B5B84]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Inquiry</span>
          </button>
        </form>
      )}
    </div>
  );
}
