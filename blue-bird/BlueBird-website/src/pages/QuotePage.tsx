import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ImagePlus,
  Mail,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { SERVICES } from '../data/services';
import { ALL_PERTH_SUBURBS } from '../data/serviceAreas';
import { PropertyType, QuoteEnquiry, UploadedPhoto } from '../types';
import {
  addEnquiry,
  generateEnquiryReference,
  isValidAustralianPhone,
  isValidEmail,
  isValidWaPostcode,
} from '../utils/storage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const STEP_LABELS = [
  'Customer Details',
  'Property Details',
  'Services',
  'Property Photos',
  'Preferred Schedule',
  'Review & Submit',
];

const TIME_PREFERENCES = [
  'Morning (7:30 AM – 11:30 AM)',
  'Midday (11:00 AM – 2:30 PM)',
  'Afternoon (1:30 PM – 5:00 PM)',
  'Early Commercial (6:00 AM – 8:30 AM)',
  'Flexible Weekday',
];

const STOREY_OPTIONS = ['1 Storey', '2 Storeys', '3+ Storeys / Commercial'];

export function QuotePage() {
  useDocumentTitle(
    'Request a Free Quote | Bluebird Windows & Maintenance Perth',
    'Request an itemised window cleaning or exterior maintenance quote across Perth, WA. Upload property photos and select your preferred dates.',
  );

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');
  const validInitialServices =
    initialService && SERVICES.some((s) => s.slug === initialService) ? [initialService] : [];

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Step 1: Customer
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Step 2: Property
  const [address, setAddress] = useState('');
  const [suburb, setSuburb] = useState('');
  const [postcode, setPostcode] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType>('residential');
  const [storeys, setStoreys] = useState('1 Storey');

  // Step 3: Services
  const [selectedServices, setSelectedServices] = useState<string[]>(validInitialServices);

  // Step 4: Photos
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);

  // Step 5: Schedule
  const [preferredDate, setPreferredDate] = useState('');
  const [alternativeDate, setAlternativeDate] = useState('');
  const [timePreference, setTimePreference] = useState(TIME_PREFERENCES[0]);
  const [notes, setNotes] = useState('');

  // Step 6: Review, Consent & Spam protection
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [captchaInput, setCaptchaInput] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submittedEnquiry, setSubmittedEnquiry] = useState<QuoteEnquiry | null>(null);

  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const handleSuburbChange = (value: string) => {
    setSuburb(value);
    const matched = ALL_PERTH_SUBURBS.find(
      (item) => item.name.toLowerCase() === value.trim().toLowerCase(),
    );
    if (matched) {
      setPostcode(matched.postcode);
    }
  };

  const toggleService = (slug: string) => {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList) return;

    const newPhotos: UploadedPhoto[] = [];
    const nextErrors: Record<string, string> = {};

    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        nextErrors.photos = 'Only image files (JPG, PNG, WEBP) can be attached.';
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        nextErrors.photos = 'Each photo must be under 10 MB.';
        return;
      }
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      newPhotos.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        sizeLabel: `${sizeMb} MB`,
        previewUrl: URL.createObjectURL(file),
      });
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...nextErrors }));
    } else {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.photos;
        return copy;
      });
    }

    setPhotos((prev) => [...prev, ...newPhotos].slice(0, 8));
    e.target.value = '';
  };

  const removePhoto = (photoId: string) => {
    setPhotos((prev) => prev.filter((item) => item.id !== photoId));
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (fullName.trim().length < 2) {
        nextErrors.fullName = 'Please enter your full name.';
      }
      if (!isValidEmail(email)) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      if (!isValidAustralianPhone(phone)) {
        nextErrors.phone = 'Please enter a valid Australian phone number (e.g. 0437 995 249).';
      }
    }

    if (targetStep === 2) {
      if (address.trim().length < 4) {
        nextErrors.address = 'Please enter the property street address.';
      }
      if (suburb.trim().length < 2) {
        nextErrors.suburb = 'Please enter your Perth suburb.';
      }
      if (!isValidWaPostcode(postcode)) {
        nextErrors.postcode = 'Please enter a valid 4-digit WA postcode (starting with 6).';
      }
    }

    if (targetStep === 3) {
      if (selectedServices.length === 0) {
        nextErrors.services = 'Please select at least one service to quote.';
      }
    }

    if (targetStep === 5) {
      if (!preferredDate) {
        nextErrors.preferredDate = 'Please choose a preferred date.';
      }
    }

    if (targetStep === 6) {
      if (honeypot.trim() !== '') {
        nextErrors.form = 'Spam verification failed.';
      }
      if (captchaInput.trim() !== '7') {
        nextErrors.captcha = 'Please answer the verification check (4 + 3 = 7).';
      }
      if (!privacyConsent) {
        nextErrors.privacyConsent =
          'Please confirm you agree to the Privacy Policy and Terms & Conditions.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 6));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep(6)) return;

    const matchedRegion = ALL_PERTH_SUBURBS.find(
      (item) => item.name.toLowerCase() === suburb.trim().toLowerCase(),
    )?.region;

    const newEnquiry: QuoteEnquiry = {
      id: `enq-${Date.now()}`,
      reference: generateEnquiryReference(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
      property: {
        address: address.trim(),
        suburb: suburb.trim(),
        postcode: postcode.trim(),
        propertyType,
        storeys,
      },
      services: selectedServices,
      photos,
      schedule: {
        preferredDate,
        alternativeDate,
        timePreference,
        notes: notes.trim(),
      },
      ownerWorkflow: {
        geographicZone: matchedRegion || 'Perth Metropolitan Area',
      },
    };

    addEnquiry(newEnquiry);
    setSubmittedEnquiry(newEnquiry);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedEnquiry) {
    const serviceTitles = submittedEnquiry.services
      .map((slug) => SERVICES.find((s) => s.slug === slug)?.title || slug)
      .join(', ');

    return (
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#C5D8DF] bg-white p-6 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#EAF6EF] text-[#175938]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
                Quotation Request Received
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-[#142B3B] sm:text-3xl">
                Thank You, {submittedEnquiry.customer.fullName}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#64717A]">
                Your enquiry has been logged for owner review. Please note that appointments are{' '}
                <strong className="text-[#142B3B]">never automatically confirmed</strong> — the
                owner will review your property details and photos, prepare a quotation, and confirm
                the final appointment window after quote acceptance.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 rounded-lg border border-[#C5D8DF]/80 bg-[#F7F8F6] p-5 sm:grid-cols-3">
            <div>
              <div className="text-xs text-[#64717A]">Enquiry Reference</div>
              <div className="mt-1 font-mono text-base font-semibold tabular-nums text-[#142B3B]">
                {submittedEnquiry.reference}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#64717A]">Property Location</div>
              <div className="mt-1 text-sm font-semibold text-[#142B3B]">
                {submittedEnquiry.property.suburb}, WA {submittedEnquiry.property.postcode}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#64717A]">Current Status</div>
              <div className="mt-1 text-sm font-semibold text-[#142B3B]">
                Pending Owner Review
              </div>
            </div>
          </div>

          {/* Simulated Automation Previews (clearly separated from live production integrations) */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-semibold text-[#142B3B]">
                Automation Notification Preview
              </h2>
              <span className="text-xs font-medium text-[#64717A]">
                Simulated Prototype Preview (Requires live email/CMS credentials)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-4 text-xs leading-relaxed text-[#64717A]">
                <div className="flex items-center gap-2 font-semibold text-[#142B3B]">
                  <Mail className="h-3.5 w-3.5 text-[#6F9FB5]" aria-hidden="true" />
                  <span>Customer Acknowledgement Email</span>
                </div>
                <p className="mt-2">
                  <strong>To:</strong> {submittedEnquiry.customer.email}
                </p>
                <p>
                  <strong>Subject:</strong> Bluebird Enquiry Received ({submittedEnquiry.reference})
                </p>
                <p className="mt-2">
                  Hi {submittedEnquiry.customer.fullName}, we have received your quotation request
                  for {serviceTitles} at {submittedEnquiry.property.address},{' '}
                  {submittedEnquiry.property.suburb}. We will review your details and send your
                  quotation shortly.
                </p>
              </div>

              <div className="rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-4 text-xs leading-relaxed text-[#64717A]">
                <div className="flex items-center gap-2 font-semibold text-[#142B3B]">
                  <Mail className="h-3.5 w-3.5 text-[#6F9FB5]" aria-hidden="true" />
                  <span>Owner Alert Notification</span>
                </div>
                <p className="mt-2">
                  <strong>To:</strong> {SITE_CONFIG.email}
                </p>
                <p>
                  <strong>Subject:</strong> New Quote Enquiry · {submittedEnquiry.property.suburb}{' '}
                  ({submittedEnquiry.reference})
                </p>
                <p className="mt-2">
                  {submittedEnquiry.customer.fullName} ({submittedEnquiry.customer.phone}) requested{' '}
                  {serviceTitles}. Photos attached: {submittedEnquiry.photos.length}. Preferred date:{' '}
                  {submittedEnquiry.schedule.preferredDate}.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E6ECEF] pt-6">
            <Link
              to="/owner-portal"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3D52]"
            >
              <span>Review in Owner Booking Portal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-11 items-center rounded-lg border border-[#C5D8DF] bg-white px-5 py-2.5 text-sm font-semibold text-[#142B3B] hover:border-[#142B3B]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
          6-Step Quotation Request
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
          Request a Free Property Quotation
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#64717A] sm:text-base">
          Share your property details and optional photos. Every request is personally reviewed by
          the owner before preparing your quotation and scheduling your visit.
        </p>
      </div>

      {/* Stepper Progress */}
      <div className="mt-8 rounded-xl border border-[#C5D8DF]/80 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between text-xs font-medium text-[#64717A]">
          <span className="font-semibold text-[#142B3B]">
            Step {step} of 6 · {STEP_LABELS[step - 1]}
          </span>
          <span className="tabular-nums">{Math.round((step / 6) * 100)}%</span>
        </div>
        <div className="mt-3 grid grid-cols-6 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const completed = stepNum < step;
            const current = stepNum === step;
            return (
              <button
                key={label}
                type="button"
                disabled={stepNum > step}
                onClick={() => {
                  if (stepNum < step) {
                    setErrors({});
                    setStep(stepNum);
                  }
                }}
                title={label}
                aria-label={`Step ${stepNum}: ${label}`}
                className={`h-2 rounded-full transition-colors ${
                  current
                    ? 'bg-[#142B3B]'
                    : completed
                      ? 'bg-[#6F9FB5] cursor-pointer'
                      : 'bg-[#E3EAEE] cursor-default'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 rounded-xl border border-[#C5D8DF]/80 bg-white p-6 sm:p-8"
      >
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company-website">Leave blank</label>
          <input
            id="company-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Step 1: Customer Details */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#142B3B]">
                1. Customer Details
              </h2>
              <p className="mt-1 text-sm text-[#64717A]">
                Who should we prepare and send the quotation to?
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-[#142B3B]">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sarah Mitchell"
                  className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#142B3B]">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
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
                  <label htmlFor="phone" className="block text-sm font-medium text-[#142B3B]">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0412 345 678"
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
            </div>
          </div>
        )}

        {/* Step 2: Property Details */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#142B3B]">
                2. Property Details
              </h2>
              <p className="mt-1 text-sm text-[#64717A]">
                Suburb and storey details help us estimate access requirements and group Perth
                routes.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-[#142B3B]">
                  Street Address *
                </label>
                <input
                  id="address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. 24 Stirling Highway"
                  className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.address}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="suburb" className="block text-sm font-medium text-[#142B3B]">
                    Suburb *
                  </label>
                  <input
                    id="suburb"
                    type="text"
                    list="perth-suburbs-list"
                    value={suburb}
                    onChange={(e) => handleSuburbChange(e.target.value)}
                    placeholder="e.g. Cottesloe"
                    className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                  />
                  <datalist id="perth-suburbs-list">
                    {ALL_PERTH_SUBURBS.map((item) => (
                      <option key={item.name} value={item.name} />
                    ))}
                  </datalist>
                  {errors.suburb && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.suburb}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="postcode" className="block text-sm font-medium text-[#142B3B]">
                    WA Postcode *
                  </label>
                  <input
                    id="postcode"
                    type="text"
                    maxLength={4}
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="6011"
                    className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 font-mono text-sm tabular-nums text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                  />
                  {errors.postcode && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.postcode}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-sm font-medium text-[#142B3B]">Property Type</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(['residential', 'commercial'] as PropertyType[]).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPropertyType(type)}
                        className={`min-h-11 rounded-lg border px-4 text-sm font-semibold capitalize transition-colors ${
                          propertyType === type
                            ? 'border-[#142B3B] bg-[#142B3B] text-white'
                            : 'border-[#C5D8DF] bg-[#F7F8F6] text-[#64717A] hover:text-[#142B3B]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="storeys" className="block text-sm font-medium text-[#142B3B]">
                    Storeys / Access
                  </label>
                  <select
                    id="storeys"
                    value={storeys}
                    onChange={(e) => setStoreys(e.target.value)}
                    className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                  >
                    {STOREY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Services */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#142B3B]">
                3. Select Services Required
              </h2>
              <p className="mt-1 text-sm text-[#64717A]">
                Choose one or multiple services to include in your quotation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => {
                const checked = selectedServices.includes(service.slug);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.slug)}
                    aria-pressed={checked}
                    className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                      checked
                        ? 'border-[#142B3B] bg-[#F7F8F6]'
                        : 'border-[#C5D8DF]/80 bg-white hover:border-[#6F9FB5]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        checked
                          ? 'border-[#142B3B] bg-[#142B3B] text-white'
                          : 'border-[#C5D8DF] bg-white'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </span>
                    <div>
                      <div className="font-display text-sm font-semibold text-[#142B3B]">
                        {service.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#64717A]">
                        {service.shortDescription}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {errors.services && (
              <p className="flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{errors.services}</span>
              </p>
            )}
          </div>
        )}

        {/* Step 4: Property Photos */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#142B3B]">
                4. Property Photos (Optional)
              </h2>
              <p className="mt-1 text-sm text-[#64717A]">
                Upload up to 8 clear photos of your windows, facade, driveway, or roof areas to
                help us quote accurately without an initial site visit.
              </p>
            </div>

            <label
              htmlFor="photo-upload"
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#C5D8DF] bg-[#F7F8F6] px-6 py-10 text-center transition-colors hover:border-[#6F9FB5]"
            >
              <ImagePlus className="h-8 w-8 text-[#6F9FB5]" aria-hidden="true" />
              <span className="mt-3 text-sm font-semibold text-[#142B3B]">
                Click to select property photos
              </span>
              <span className="mt-1 text-xs text-[#64717A]">
                JPG, PNG or WEBP · Up to 8 images (max 10 MB each)
              </span>
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>

            {errors.photos && (
              <p className="flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{errors.photos}</span>
              </p>
            )}

            {photos.length > 0 && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="overflow-hidden rounded-lg border border-[#C5D8DF] bg-[#F7F8F6]"
                  >
                    <img
                      src={photo.previewUrl}
                      alt={photo.name}
                      className="aspect-square w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-2 px-2.5 py-2">
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium text-[#142B3B]">
                          {photo.name}
                        </div>
                        <div className="text-[11px] text-[#64717A]">{photo.sizeLabel}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        aria-label={`Remove ${photo.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#64717A] hover:bg-white hover:text-[#9E2A2B]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 5: Preferred Schedule */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#142B3B]">
                5. Preferred Schedule
              </h2>
              <p className="mt-1 text-sm text-[#64717A]">
                Share your ideal dates. Final appointment times are confirmed by the owner after you
                accept the quotation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="preferredDate" className="block text-sm font-medium text-[#142B3B]">
                  Preferred Date *
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  min={todayIso}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                />
                {errors.preferredDate && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.preferredDate}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="alternativeDate"
                  className="block text-sm font-medium text-[#142B3B]"
                >
                  Alternative Preferred Date
                </label>
                <input
                  id="alternativeDate"
                  type="date"
                  min={todayIso}
                  value={alternativeDate}
                  onChange={(e) => setAlternativeDate(e.target.value)}
                  className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="timePreference" className="block text-sm font-medium text-[#142B3B]">
                Preferred Time Window
              </label>
              <select
                id="timePreference"
                value={timePreference}
                onChange={(e) => setTimePreference(e.target.value)}
                className="mt-1.5 w-full min-h-11 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] px-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
              >
                {TIME_PREFERENCES.map((windowOpt) => (
                  <option key={windowOpt} value={windowOpt}>
                    {windowOpt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-[#142B3B]">
                Additional Notes (Gate access, pets, parking, specific concerns)
              </label>
              <textarea
                id="notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about side-gate access, interior vs exterior glass, hard water marks, or strata requirements..."
                className="mt-1.5 w-full rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-3.5 text-sm text-[#142B3B] focus:border-[#142B3B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Step 6: Review & Submit */}
        {step === 6 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#142B3B]">
                6. Review &amp; Submit Request
              </h2>
              <p className="mt-1 text-sm text-[#64717A]">
                Confirm your details below before submitting your quotation enquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#C5D8DF]/80 bg-[#F7F8F6] p-5 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold text-[#6F9FB5]">Customer</div>
                <div className="mt-1 text-sm font-semibold text-[#142B3B]">{fullName}</div>
                <div className="text-xs text-[#64717A]">{email}</div>
                <div className="text-xs tabular-nums text-[#64717A]">{phone}</div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#6F9FB5]">Property</div>
                <div className="mt-1 text-sm font-semibold text-[#142B3B]">{address}</div>
                <div className="text-xs text-[#64717A]">
                  {suburb}, WA {postcode} · <span className="capitalize">{propertyType}</span> (
                  {storeys})
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#6F9FB5]">Selected Services</div>
                <ul className="mt-1 space-y-1 text-xs text-[#142B3B]">
                  {selectedServices.map((slug) => (
                    <li key={slug}>· {SERVICES.find((s) => s.slug === slug)?.title}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#6F9FB5]">Preferred Schedule</div>
                <div className="mt-1 text-xs text-[#142B3B]">
                  Primary: <span className="font-mono">{preferredDate}</span>
                </div>
                {alternativeDate && (
                  <div className="text-xs text-[#64717A]">
                    Alternative: <span className="font-mono">{alternativeDate}</span>
                  </div>
                )}
                <div className="text-xs text-[#64717A]">{timePreference}</div>
              </div>
            </div>

            {photos.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-[#64717A]">
                  Attached Photos ({photos.length})
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {photos.map((photo) => (
                    <img
                      key={photo.id}
                      src={photo.previewUrl}
                      alt={photo.name}
                      className="h-16 w-16 rounded-md border border-[#C5D8DF] object-cover"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Human verification challenge */}
            <div className="rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-4">
              <label htmlFor="captcha" className="block text-sm font-medium text-[#142B3B]">
                Spam Verification: What is 4 + 3? *
              </label>
              <input
                id="captcha"
                type="text"
                inputMode="numeric"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                placeholder="Enter number"
                className="mt-2 w-40 min-h-10 rounded-lg border border-[#C5D8DF] bg-white px-3 text-sm text-[#142B3B] focus:border-[#142B3B] focus:outline-none"
              />
              {errors.captcha && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{errors.captcha}</span>
                </p>
              )}
            </div>

            {/* Privacy consent */}
            <div>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#C5D8DF] text-[#142B3B] focus:ring-[#142B3B]"
                />
                <span className="text-xs leading-relaxed text-[#64717A]">
                  I agree to the{' '}
                  <Link to="/privacy-policy" className="font-semibold text-[#142B3B] underline">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link
                    to="/terms-and-conditions"
                    className="font-semibold text-[#142B3B] underline"
                  >
                    Terms &amp; Conditions
                  </Link>
                  , and understand that appointments are confirmed only after quotation acceptance
                  and owner scheduling approval.
                </span>
              </label>
              {errors.privacyConsent && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{errors.privacyConsent}</span>
                </p>
              )}
            </div>

            <div className="flex items-start gap-2.5 rounded-lg bg-[#F7F8F6] px-4 py-3 text-xs text-[#64717A]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6F9FB5]" aria-hidden="true" />
              <span>
                No payment is collected now. Submitting sends your details directly to the Bluebird
                owner review queue.
              </span>
            </div>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E6ECEF] pt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#C5D8DF] bg-white px-5 py-2.5 text-sm font-semibold text-[#142B3B] hover:border-[#142B3B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          {step < 6 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142B3B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3D52]"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142B3B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3D52]"
            >
              <span>Submit Quotation Request</span>
              <Check className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
