import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { InquiryPayload } from '@/types';
import { COUNTRY_MARKETS } from '@/data/brand';
import { PRODUCTS } from '@/data/products';
import { useLocale } from '@/context/LocaleContext';

interface InquiryFormProps {
  inquiryType: InquiryPayload['inquiryType'];
  defaultProduct?: string;
  showProductFields?: boolean;
  compact?: boolean;
  onSubmitted?: () => void;
}

export function InquiryForm({
  inquiryType,
  defaultProduct = '',
  showProductFields = true,
  compact = false,
  onSubmitted,
}: InquiryFormProps) {
  const { market } = useLocale();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState(market.name);
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState(defaultProduct);
  const [quantity, setQuantity] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryPayload | null>(null);

  useEffect(() => {
    setProduct(defaultProduct);
  }, [defaultProduct]);

  useEffect(() => {
    setCountry(market.name);
  }, [market.name]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    if (!company.trim()) nextErrors.company = 'Please enter your studio, firm, or company name.';
    if (!country.trim()) nextErrors.country = 'Please select a country or region.';
    if (!phone.trim() || phone.trim().length < 6) {
      nextErrors.phone = 'Please provide a contact telephone number.';
    }
    if (showProductFields && !product.trim() && inquiryType !== 'General Inquiry') {
      nextErrors.product = 'Please specify a surface or collection.';
    }
    if (!projectDetails.trim() || projectDetails.trim().length < 10) {
      nextErrors.projectDetails = 'Please share a brief note on your space or requirements.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: InquiryPayload = {
      inquiryType,
      fullName: fullName.trim(),
      email: email.trim(),
      company: company.trim(),
      country,
      phone: phone.trim(),
      product: product.trim() || undefined,
      quantity: quantity.trim() || undefined,
      projectDetails: projectDetails.trim(),
    };
    setSubmittedRecord(payload);
    if (onSubmitted) {
      onSubmitted();
    }
  };

  if (submittedRecord) {
    return (
      <div className="border border-[#E7E0D5] bg-[#F6F4EF] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#A58B68] shrink-0 mt-0.5" />
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] font-medium">
              {submittedRecord.inquiryType} · Recorded Locally
            </p>
            <h3 className="font-serif text-2xl text-[#242421]">
              Thank you, {submittedRecord.fullName}.
            </h3>
            <p className="text-sm leading-relaxed text-[#242421]/80">
              This interactive prototype validates and formats your inquiry into a CRM-ready structure locally in your browser. No external email or live trade dispatch was sent.
            </p>
            <div className="border-t border-[#E7E0D5] pt-4 mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#242421]/75">
              <div>
                <span className="block text-[#AAA69E] uppercase tracking-wider">Organization</span>
                <span className="font-medium text-[#242421]">{submittedRecord.company}</span>
              </div>
              <div>
                <span className="block text-[#AAA69E] uppercase tracking-wider">Destination Market</span>
                <span className="font-medium text-[#242421]">{submittedRecord.country}</span>
              </div>
              {submittedRecord.product && (
                <div>
                  <span className="block text-[#AAA69E] uppercase tracking-wider">Surface Specified</span>
                  <span className="font-medium text-[#242421]">{submittedRecord.product}</span>
                </div>
              )}
              {submittedRecord.quantity && (
                <div>
                  <span className="block text-[#AAA69E] uppercase tracking-wider">Estimated Area / Qty</span>
                  <span className="font-medium text-[#242421] tabular-nums">{submittedRecord.quantity}</span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmittedRecord(null);
                setFullName('');
                setEmail('');
                setCompany('');
                setPhone('');
                setQuantity('');
                setProjectDetails('');
              }}
              className="mt-2 inline-flex items-center text-xs uppercase tracking-[0.14em] font-medium text-[#242421] underline underline-offset-4 hover:text-[#A58B68] transition-colors cursor-pointer"
            >
              Prepare another simulated inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full bg-white border border-[#E7E0D5] px-3.5 py-2.5 text-sm text-[#242421] placeholder:text-[#AAA69E] focus:outline-none focus:border-[#A58B68] transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#242421]/80 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Elena Rossi"
            className={inputBase}
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#242421]/80 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="studio@example.com"
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#242421]/80 mb-1.5">
            Company / Practice *
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Atelier Architecture"
            className={inputBase}
          />
          {errors.company && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.company}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#242421]/80 mb-1.5">
            Country / Market *
          </label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={inputBase}
          >
            {COUNTRY_MARKETS.map((m) => (
              <option key={m.code} value={m.name}>
                {m.name}
              </option>
            ))}
            <option value="Other International Market">Other International Market</option>
          </select>
          {errors.country && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.country}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#242421]/80 mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+39 02 0000 0000"
            className={inputBase}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
            </p>
          )}
        </div>

        {showProductFields && (
          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#242421]/80 mb-1.5">
              Product / Collection {inquiryType !== 'General Inquiry' ? '*' : ''}
            </label>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className={inputBase}
            >
              <option value="">Select a surface or collection...</option>
              {PRODUCTS.map((p) => (
                <option key={p.id} value={`${p.name} (${p.collectionName})`}>
                  {p.name} — {p.collectionName}
                </option>
              ))}
              <option value="Multiple Architectural Surfaces">Multiple Architectural Surfaces</option>
            </select>
            {errors.product && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.product}
              </p>
            )}
          </div>
        )}
      </div>

      {showProductFields && (
        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#242421]/80 mb-1.5">
            Estimated Quantity / Area (m² or sample boards)
          </label>
          <input
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 240 m² + 2 sample boards"
            className={inputBase}
          />
        </div>
      )}

      <div>
        <label className="block text-xs uppercase tracking-[0.12em] text-[#242421]/80 mb-1.5">
          Project Details & Technical Notes *
        </label>
        <textarea
          rows={3}
          value={projectDetails}
          onChange={(e) => setProjectDetails(e.target.value)}
          placeholder="Specify application (floor, wall, terrace), finish preference, and timeline..."
          className={inputBase}
        />
        {errors.projectDetails && (
          <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.projectDetails}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-[#242421]/60">
          Prototype simulation: data stays locally in your session.
        </p>
        <button
          type="submit"
          className="px-6 py-3 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#A58B68] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Submit {inquiryType}
        </button>
      </div>
    </form>
  );
}
