import { SITE_CONFIG } from '../config';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function PrivacyPolicyPage() {
  useDocumentTitle(
    'Privacy Policy | Bluebird Windows & Maintenance Perth',
    'Privacy Policy explaining how Bluebird Windows & Maintenance collects and handles quotation enquiries and property photos in Western Australia.',
  );

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="rounded-xl border border-[#C5D8DF]/80 bg-white p-6 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">Legal Information</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#142B3B]">Privacy Policy</h1>
          <p className="mt-2 text-xs text-[#64717A]">
            {SITE_CONFIG.businessName} · {SITE_CONFIG.location}
          </p>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-[#64717A]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a quotation request or contact enquiry, we collect your name, email
              address, phone number, property street address, suburb, postcode, requested services,
              preferred dates, and any property photographs you choose to upload.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              Your details and uploaded photos are used solely to review your property access and
              surface requirements, prepare an itemised quotation, coordinate geographic scheduling
              across Perth suburbs, and send booking confirmations or appointment reminders.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              3. Property Photographs
            </h2>
            <p className="mt-2">
              Uploaded property photographs are reviewed solely for quotation and job preparation.
              We do not publish customer property photographs without your explicit permission.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              4. Storage &amp; Third-Party Disclosure
            </h2>
            <p className="mt-2">
              We do not sell or rent personal contact details to third parties. Where connected in
              production, enquiry records and calendar events are stored strictly with our
              operational scheduling and email providers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              5. Access &amp; Contact
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your enquiry details at any
              time by contacting {SITE_CONFIG.email} or calling {SITE_CONFIG.phoneDisplay}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
