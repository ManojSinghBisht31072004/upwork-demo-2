import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  Phone,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { BookingStatus, QuoteEnquiry } from '../types';
import { SERVICES } from '../data/services';
import {
  loadEnquiries,
  resetSampleEnquiries,
  STATUS_META,
  updateEnquiryById,
} from '../utils/storage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const STATUS_TABS: { id: 'all' | BookingStatus; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'quote_sent', label: 'Quote Sent' },
  { id: 'quote_accepted', label: 'Accepted' },
  { id: 'awaiting_approval', label: 'Awaiting Approval' },
  { id: 'confirmed', label: 'Confirmed' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

export function OwnerPortalPage() {
  useDocumentTitle(
    'Owner Booking & Enquiry Portal | Bluebird Windows & Maintenance',
    'Owner-controlled quotation review and geographic booking approval workspace for Bluebird Windows & Maintenance Perth.',
  );

  const [enquiries, setEnquiries] = useState<QuoteEnquiry[]>(() => loadEnquiries());
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const initial = loadEnquiries();
    return initial[0]?.id ?? null;
  });
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  // Action inputs for active enquiry
  const [quoteAmountInput, setQuoteAmountInput] = useState('');
  const [quoteNotesInput, setQuoteNotesInput] = useState('');
  const [confirmedDateInput, setConfirmedDateInput] = useState('');
  const [confirmedTimeInput, setConfirmedTimeInput] = useState('08:00 AM – 10:30 AM');
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      statusFilter === 'all'
        ? enquiries
        : enquiries.filter((item) => item.status === statusFilter),
    [enquiries, statusFilter],
  );

  const activeEnquiry = useMemo(
    () => enquiries.find((item) => item.id === selectedId) ?? filtered[0] ?? null,
    [enquiries, selectedId, filtered],
  );

  const selectItem = (item: QuoteEnquiry) => {
    setSelectedId(item.id);
    setQuoteAmountInput(
      item.ownerWorkflow.quotedAmountAud ? String(item.ownerWorkflow.quotedAmountAud) : '',
    );
    setQuoteNotesInput(item.ownerWorkflow.quoteNotes ?? '');
    setConfirmedDateInput(item.ownerWorkflow.confirmedDate ?? item.schedule.preferredDate);
    setConfirmedTimeInput(item.ownerWorkflow.confirmedTimeWindow ?? '08:00 AM – 10:30 AM');
    setFeedbackNotice(null);
    setMobileDetailOpen(true);
  };

  const handleSendQuote = (item: QuoteEnquiry) => {
    const amount = Number(quoteAmountInput);
    if (!amount || amount <= 0) {
      setFeedbackNotice('Enter a valid quotation amount in AUD before sending.');
      return;
    }
    const updated = updateEnquiryById(item.id, (existing) => ({
      ...existing,
      status: 'quote_sent',
      ownerWorkflow: {
        ...existing.ownerWorkflow,
        quotedAmountAud: amount,
        quoteNotes: quoteNotesInput.trim() || existing.ownerWorkflow.quoteNotes,
      },
    }));
    setEnquiries(updated);
    setFeedbackNotice(
      `Quotation ($${amount} AUD) prepared for ${item.reference}. Status moved to Quotation Sent (Simulated prototype email).`,
    );
  };

  const handleMarkCustomerAccepted = (item: QuoteEnquiry) => {
    const updated = updateEnquiryById(item.id, (existing) => ({
      ...existing,
      status: 'awaiting_approval',
      ownerWorkflow: {
        ...existing.ownerWorkflow,
        customerAcceptedAt: new Date().toISOString(),
      },
    }));
    setEnquiries(updated);
    setFeedbackNotice(
      `Customer acceptance recorded for ${item.reference}. Ready for owner final date & route approval.`,
    );
  };

  const handleApproveBooking = (item: QuoteEnquiry) => {
    const finalDate = confirmedDateInput || item.schedule.preferredDate;
    if (!finalDate) {
      setFeedbackNotice('Please select a final appointment date.');
      return;
    }
    const updated = updateEnquiryById(item.id, (existing) => ({
      ...existing,
      status: 'confirmed',
      ownerWorkflow: {
        ...existing.ownerWorkflow,
        confirmedDate: finalDate,
        confirmedTimeWindow: confirmedTimeInput,
        ownerApprovedAt: new Date().toISOString(),
        calendarSyncedSimulated: true,
      },
    }));
    setEnquiries(updated);
    setFeedbackNotice(
      `Booking confirmed for ${finalDate} (${confirmedTimeInput}). Simulated Google Calendar event & confirmation email generated.`,
    );
  };

  const handleTransitionStatus = (item: QuoteEnquiry, nextStatus: BookingStatus) => {
    const updated = updateEnquiryById(item.id, (existing) => ({
      ...existing,
      status: nextStatus,
    }));
    setEnquiries(updated);
    setFeedbackNotice(`Status updated to ${STATUS_META[nextStatus].label}.`);
  };

  const handleResetDemo = () => {
    const reset = resetSampleEnquiries();
    setEnquiries(reset);
    setSelectedId(reset[0]?.id ?? null);
    setFeedbackNotice('Prototype sample enquiries restored.');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Header & Business Rule Banner */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#C5D8DF]/80 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">
            Owner-Controlled Booking Workflow (Prototype Mode)
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
            Enquiries &amp; Booking Schedule
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#64717A]">
            Designed for mobile iPhone &amp; desktop review. Customers cannot self-confirm — you
            review photos, issue quotes, and lock in final Perth suburb routes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#C5D8DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#64717A] hover:border-[#142B3B] hover:text-[#142B3B]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Sample Data</span>
          </button>
          <Link
            to="/quote"
            className="inline-flex min-h-10 items-center rounded-lg bg-[#142B3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3D52]"
          >
            + New Test Quote
          </Link>
        </div>
      </div>

      {/* Horizontal Status Filter Tabs */}
      <div className="mt-6 flex gap-1.5 overflow-x-auto pb-2">
        {STATUS_TABS.map((tab) => {
          const count =
            tab.id === 'all'
              ? enquiries.length
              : enquiries.filter((item) => item.status === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setStatusFilter(tab.id);
                setMobileDetailOpen(false);
              }}
              className={`min-h-10 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === tab.id
                  ? 'border-[#142B3B] bg-[#142B3B] text-white'
                  : 'border-[#C5D8DF]/80 bg-white text-[#64717A] hover:text-[#142B3B]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="ml-1.5 font-mono tabular-nums opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Master-Detail Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Enquiry List */}
        <div
          className={`space-y-3 lg:col-span-5 ${mobileDetailOpen ? 'hidden lg:block' : 'block'}`}
        >
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#C5D8DF]/80 bg-white p-8 text-center text-sm text-[#64717A]">
              No enquiries currently in this workflow stage.
            </div>
          ) : (
            filtered.map((item) => {
              const isSelected = activeEnquiry?.id === item.id;
              const meta = STATUS_META[item.status];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectItem(item)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#142B3B] bg-white shadow-[0_2px_12px_rgba(20,43,59,0.06)]'
                      : 'border-[#C5D8DF]/80 bg-white hover:border-[#6F9FB5]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#64717A]">
                        <span className="font-mono font-medium tabular-nums text-[#142B3B]">
                          {item.reference}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.property.suburb}</span>
                      </div>
                      <div className="mt-1 font-display text-base font-semibold text-[#142B3B]">
                        {item.customer.fullName}
                      </div>
                    </div>

                    <span
                      className={`rounded-md border px-2 py-1 text-[11px] font-semibold whitespace-nowrap ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64717A]">
                    <span>
                      {item.services.length} service{item.services.length > 1 ? 's' : ''} ·{' '}
                      <span className="capitalize">{item.property.propertyType}</span>
                    </span>
                    <span className="font-mono tabular-nums">
                      Pref: {item.schedule.preferredDate}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Active Enquiry Detail & Owner Actions */}
        <div
          className={`lg:col-span-7 ${mobileDetailOpen ? 'block' : 'hidden lg:block'}`}
        >
          {activeEnquiry ? (
            <div className="rounded-xl border border-[#C5D8DF]/80 bg-white p-5 sm:p-7 space-y-6">
              <button
                type="button"
                onClick={() => setMobileDetailOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B3B] lg:hidden"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Enquiries List</span>
              </button>

              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6ECEF] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64717A]">
                    <span className="font-mono font-semibold tabular-nums text-[#142B3B]">
                      {activeEnquiry.reference}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {activeEnquiry.isSampleData ? 'Sample Prototype Record' : 'Submitted Enquiry'}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#142B3B]">
                    {activeEnquiry.customer.fullName}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64717A]">
                    <a
                      href={`tel:${activeEnquiry.customer.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#142B3B] hover:text-[#6F9FB5]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#6F9FB5]" aria-hidden="true" />
                      <span className="tabular-nums">{activeEnquiry.customer.phone}</span>
                    </a>
                    <span>{activeEnquiry.customer.email}</span>
                  </div>
                </div>

                <span
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                    STATUS_META[activeEnquiry.status].badgeClass
                  }`}
                >
                  {STATUS_META[activeEnquiry.status].label}
                </span>
              </div>

              {feedbackNotice && (
                <div className="flex items-start gap-2.5 rounded-lg border border-[#6F9FB5]/50 bg-[#F7F8F6] p-3.5 text-xs font-medium text-[#142B3B]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6F9FB5]" aria-hidden="true" />
                  <span>{feedbackNotice}</span>
                </div>
              )}

              {/* Property & Services Summary */}
              <div className="grid grid-cols-1 gap-4 rounded-lg border border-[#E6ECEF] bg-[#F7F8F6] p-4 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold text-[#6F9FB5]">Property &amp; Route Zone</div>
                  <div className="mt-1 text-sm font-semibold text-[#142B3B]">
                    {activeEnquiry.property.address}
                  </div>
                  <div className="text-xs text-[#64717A]">
                    {activeEnquiry.property.suburb}, WA {activeEnquiry.property.postcode} ·{' '}
                    {activeEnquiry.property.storeys}
                  </div>
                  {activeEnquiry.ownerWorkflow.geographicZone && (
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#142B3B]">
                      <MapPin className="h-3.5 w-3.5 text-[#6F9FB5]" aria-hidden="true" />
                      <span>Zone: {activeEnquiry.ownerWorkflow.geographicZone}</span>
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-xs font-semibold text-[#6F9FB5]">Requested Services</div>
                  <ul className="mt-1 space-y-1 text-xs text-[#142B3B]">
                    {activeEnquiry.services.map((slug) => (
                      <li key={slug}>
                        · {SERVICES.find((s) => s.slug === slug)?.title || slug}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 text-xs text-[#64717A]">
                    Preferred: <span className="font-mono">{activeEnquiry.schedule.preferredDate}</span>{' '}
                    ({activeEnquiry.schedule.timePreference})
                  </div>
                </div>
              </div>

              {activeEnquiry.schedule.notes && (
                <div className="text-sm text-[#64717A]">
                  <span className="font-semibold text-[#142B3B]">Customer Notes: </span>
                  {activeEnquiry.schedule.notes}
                </div>
              )}

              {/* Uploaded Photos */}
              {activeEnquiry.photos.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-[#64717A]">
                    Property Photos ({activeEnquiry.photos.length})
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {activeEnquiry.photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="overflow-hidden rounded-lg border border-[#C5D8DF]"
                      >
                        <img
                          src={photo.previewUrl}
                          alt={photo.name}
                          className="aspect-square w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Owner Action Panel */}
              <div className="space-y-4 border-t border-[#E6ECEF] pt-5">
                <h3 className="font-display text-base font-bold text-[#142B3B]">
                  Owner Workflow Actions
                </h3>

                {/* Step A: Prepare Quotation */}
                {(activeEnquiry.status === 'pending' || activeEnquiry.status === 'quote_sent') && (
                  <div className="space-y-3 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-aud"
                          className="block text-xs font-semibold text-[#142B3B]"
                        >
                          Quoted Amount (AUD)
                        </label>
                        <input
                          id="quote-aud"
                          type="number"
                          min={0}
                          value={quoteAmountInput}
                          onChange={(e) => setQuoteAmountInput(e.target.value)}
                          placeholder="e.g. 480"
                          className="mt-1 w-full min-h-10 rounded-lg border border-[#C5D8DF] bg-white px-3 font-mono text-sm tabular-nums text-[#142B3B]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="quote-notes"
                          className="block text-xs font-semibold text-[#142B3B]"
                        >
                          Quotation Scope Notes
                        </label>
                        <input
                          id="quote-notes"
                          type="text"
                          value={quoteNotesInput}
                          onChange={(e) => setQuoteNotesInput(e.target.value)}
                          placeholder="Includes interior/exterior & frames"
                          className="mt-1 w-full min-h-10 rounded-lg border border-[#C5D8DF] bg-white px-3 text-sm text-[#142B3B]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => handleSendQuote(activeEnquiry)}
                        className="min-h-10 rounded-lg bg-[#142B3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3D52]"
                      >
                        {activeEnquiry.status === 'pending'
                          ? 'Prepare & Send Quotation'
                          : 'Update Sent Quotation'}
                      </button>

                      {activeEnquiry.status === 'quote_sent' && (
                        <button
                          type="button"
                          onClick={() => handleMarkCustomerAccepted(activeEnquiry)}
                          className="min-h-10 rounded-lg border border-[#142B3B] bg-white px-4 py-2 text-xs font-semibold text-[#142B3B] hover:bg-[#142B3B] hover:text-white"
                        >
                          Record Customer Quote Acceptance
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Step B: Approve & Assign Geographic Schedule */}
                {(activeEnquiry.status === 'quote_accepted' ||
                  activeEnquiry.status === 'awaiting_approval') && (
                  <div className="space-y-3 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#142B3B]">
                      <ShieldAlert className="h-4 w-4 text-[#6F9FB5]" aria-hidden="true" />
                      <span>
                        Customer accepted quote (${activeEnquiry.ownerWorkflow.quotedAmountAud ?? '—'} AUD). Assign final date &amp; arrival window:
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="final-date"
                          className="block text-xs font-semibold text-[#142B3B]"
                        >
                          Confirmed Appointment Date
                        </label>
                        <input
                          id="final-date"
                          type="date"
                          value={confirmedDateInput}
                          onChange={(e) => setConfirmedDateInput(e.target.value)}
                          className="mt-1 w-full min-h-10 rounded-lg border border-[#C5D8DF] bg-white px-3 text-sm text-[#142B3B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="final-time"
                          className="block text-xs font-semibold text-[#142B3B]"
                        >
                          Confirmed Arrival Window
                        </label>
                        <select
                          id="final-time"
                          value={confirmedTimeInput}
                          onChange={(e) => setConfirmedTimeInput(e.target.value)}
                          className="mt-1 w-full min-h-10 rounded-lg border border-[#C5D8DF] bg-white px-3 text-sm text-[#142B3B]"
                        >
                          <option value="07:00 AM – 09:30 AM">07:00 AM – 09:30 AM</option>
                          <option value="08:00 AM – 10:30 AM">08:00 AM – 10:30 AM</option>
                          <option value="10:30 AM – 01:00 PM">10:30 AM – 01:00 PM</option>
                          <option value="01:30 PM – 04:00 PM">01:30 PM – 04:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleApproveBooking(activeEnquiry)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E3D52]"
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Approve &amp; Confirm Booking</span>
                    </button>
                  </div>
                )}

                {/* Step C: Confirmed / Completed Controls */}
                {activeEnquiry.status === 'confirmed' && (
                  <div className="space-y-3 rounded-lg border border-[#B6DFC8] bg-[#EAF6EF]/60 p-4">
                    <div className="text-xs font-semibold text-[#175938]">
                      Confirmed Appointment: {activeEnquiry.ownerWorkflow.confirmedDate} ·{' '}
                      {activeEnquiry.ownerWorkflow.confirmedTimeWindow}
                    </div>
                    <p className="text-xs text-[#64717A]">
                      Simulated Google Calendar sync status: Ready (connect live Google Calendar
                      credentials in production).
                    </p>
                    <button
                      type="button"
                      onClick={() => handleTransitionStatus(activeEnquiry, 'completed')}
                      className="min-h-10 rounded-lg bg-[#142B3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3D52]"
                    >
                      Mark Job Completed
                    </button>
                  </div>
                )}

                {/* Cancel Option for open enquiries */}
                {activeEnquiry.status !== 'completed' && activeEnquiry.status !== 'cancelled' && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleTransitionStatus(activeEnquiry, 'cancelled')}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#EAC4C4] px-3.5 py-2 text-xs font-semibold text-[#7A2727] hover:bg-[#FCEEEE]"
                    >
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Cancel Request</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#C5D8DF]/80 bg-white p-10 text-center text-sm text-[#64717A]">
              Select an enquiry from the list to inspect details and manage approval.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
