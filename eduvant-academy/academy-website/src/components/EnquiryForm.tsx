import { FormEvent, useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/src/config';
import { PROGRAMS } from '@/src/data/programs';
import { EnquiryFormData, LearningMode } from '@/src/types';
import { validateEnquiryForm, ValidationErrors } from '@/src/utils/validation';

interface EnquiryFormProps {
  mode?: 'admission' | 'counselling';
  defaultProgram?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const LEARNING_MODES: (LearningMode | 'Undecided')[] = [
  'Classroom',
  'Live Online',
  'Hybrid',
  'Undecided',
];

export function EnquiryForm({
  mode = 'admission',
  defaultProgram = '',
  compact = false,
}: EnquiryFormProps) {
  const [formData, setFormData] = useState<EnquiryFormData>({
    studentName: '',
    email: '',
    phone: '',
    program: defaultProgram || PROGRAMS[0].shortTitle,
    learningMode: 'Hybrid',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryFormData | null>(null);

  const isCounselling = mode === 'counselling';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(formData, {
      requireDate: isCounselling,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedRecord(formData);
    }, 350);
  };

  if (submittedRecord) {
    return (
      <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
          <div className="space-y-3">
            <div>
              <p className="font-display text-xl font-semibold text-[#0F2342]">
                {isCounselling
                  ? 'Counselling Request Recorded (Demo Mode)'
                  : 'Admission Enquiry Recorded (Demo Mode)'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                Thank you, <span className="font-medium text-[#0F2342]">{submittedRecord.studentName}</span>.
                Your sample request for <span className="font-medium">{submittedRecord.program}</span> ({submittedRecord.learningMode}) has been validated locally in prototype demo mode. No data was transmitted to an external server.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRecord(null);
                  setFormData({
                    studentName: '',
                    email: '',
                    phone: '',
                    program: defaultProgram || PROGRAMS[0].shortTitle,
                    learningMode: 'Hybrid',
                    preferredDate: '',
                    message: '',
                  });
                }}
                className="rounded-md border border-[#0F2342] px-4 py-2 text-sm font-medium text-[#0F2342] hover:bg-[#0F2342] hover:text-white"
              >
                Submit Another Request
              </button>
              <a
                href={getWhatsAppUrl(
                  `Hello Eduvant Academy, I just submitted an enquiry for ${submittedRecord.program}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F2342] px-4 py-2 text-sm font-medium text-white hover:bg-[#18335E]"
              >
                <MessageCircle className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`studentName-${mode}`}
            className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700"
          >
            Student Full Name *
          </label>
          <input
            id={`studentName-${mode}`}
            type="text"
            value={formData.studentName}
            onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
            placeholder="e.g., Ananya Deshpande"
            className="w-full rounded-md border border-[#D4CFC4] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#0F2342] focus:outline-none focus:ring-1 focus:ring-[#0F2342]"
          />
          {errors.studentName && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`email-${mode}`}
            className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700"
          >
            Email Address *
          </label>
          <input
            id={`email-${mode}`}
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="student@example.com"
            className="w-full rounded-md border border-[#D4CFC4] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#0F2342] focus:outline-none focus:ring-1 focus:ring-[#0F2342]"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`phone-${mode}`}
            className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id={`phone-${mode}`}
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98000 00000"
            className="w-full rounded-md border border-[#D4CFC4] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#0F2342] focus:outline-none focus:ring-1 focus:ring-[#0F2342]"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`program-${mode}`}
            className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700"
          >
            Interested Program / Examination *
          </label>
          <select
            id={`program-${mode}`}
            value={formData.program}
            onChange={(e) => setFormData({ ...formData, program: e.target.value })}
            className="w-full rounded-md border border-[#D4CFC4] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0F2342] focus:outline-none focus:ring-1 focus:ring-[#0F2342]"
          >
            {PROGRAMS.map((prog) => (
              <option key={prog.slug} value={prog.shortTitle}>
                {prog.shortTitle} ({prog.category})
              </option>
            ))}
          </select>
          {errors.program && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.program}
            </p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${isCounselling ? 'sm:grid-cols-2' : ''}`}>
        <div>
          <label
            htmlFor={`learningMode-${mode}`}
            className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700"
          >
            Preferred Learning Mode
          </label>
          <select
            id={`learningMode-${mode}`}
            value={formData.learningMode}
            onChange={(e) =>
              setFormData({
                ...formData,
                learningMode: e.target.value as LearningMode | 'Undecided',
              })
            }
            className="w-full rounded-md border border-[#D4CFC4] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0F2342] focus:outline-none focus:ring-1 focus:ring-[#0F2342]"
          >
            {LEARNING_MODES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {isCounselling && (
          <div>
            <label
              htmlFor={`preferredDate-${mode}`}
              className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700"
            >
              Preferred Counselling Date *
            </label>
            <input
              id={`preferredDate-${mode}`}
              type="date"
              value={formData.preferredDate}
              onChange={(e) =>
                setFormData({ ...formData, preferredDate: e.target.value })
              }
              className="w-full rounded-md border border-[#D4CFC4] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0F2342] focus:outline-none focus:ring-1 focus:ring-[#0F2342]"
            />
            {errors.preferredDate && (
              <p className="mt-1 text-xs text-red-700" role="alert">
                {errors.preferredDate}
              </p>
            )}
          </div>
        )}
      </div>

      <div>
        <label
          htmlFor={`message-${mode}`}
          className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700"
        >
          Current Class / Target Intake &amp; Questions *
        </label>
        <textarea
          id={`message-${mode}`}
          rows={compact ? 3 : 4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Share your current academic grade, target exam year, or study-abroad destination..."
          className="w-full rounded-md border border-[#D4CFC4] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#0F2342] focus:outline-none focus:ring-1 focus:ring-[#0F2342]"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-md bg-[#0F2342] px-6 py-3 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#18335E] disabled:opacity-60"
        >
          {isSubmitting
            ? 'Validating Request...'
            : isCounselling
            ? 'Request Counselling Session'
            : 'Submit Admission Enquiry'}
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D4CFC4] bg-white px-4 py-3 text-sm font-medium text-[#0F2342] transition-colors hover:border-[#0F2342]"
        >
          <MessageCircle className="h-4 w-4 text-[#9A742B]" aria-hidden="true" />
          <span>WhatsApp Counselling</span>
        </a>
      </div>

      <p className="text-xs text-slate-500">
        Demo prototype form: Validates inputs and displays an immediate local confirmation without sending data to a live server.
      </p>
    </form>
  );
}
