import { BookingStatus, QuoteEnquiry } from '../types';
import { SAMPLE_ENQUIRIES } from '../data/sampleEnquiries';

const STORAGE_KEY = 'bluebird_enquiries_v1';

export function loadEnquiries(): QuoteEnquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_ENQUIRIES));
      return SAMPLE_ENQUIRIES;
    }
    const parsed = JSON.parse(raw) as QuoteEnquiry[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_ENQUIRIES;
  } catch {
    return SAMPLE_ENQUIRIES;
  }
}

export function saveEnquiries(enquiries: QuoteEnquiry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetSampleEnquiries(): QuoteEnquiry[] {
  saveEnquiries(SAMPLE_ENQUIRIES);
  return SAMPLE_ENQUIRIES;
}

export function generateEnquiryReference(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `BB-${year}-${suffix}`;
}

export function addEnquiry(newEnquiry: QuoteEnquiry): QuoteEnquiry[] {
  const current = loadEnquiries();
  const updated = [newEnquiry, ...current];
  saveEnquiries(updated);
  return updated;
}

export function updateEnquiryById(
  id: string,
  updater: (existing: QuoteEnquiry) => QuoteEnquiry,
): QuoteEnquiry[] {
  const current = loadEnquiries();
  const updated = current.map((item) => (item.id === id ? updater(item) : item));
  saveEnquiries(updated);
  return updated;
}

export const STATUS_META: Record<
  BookingStatus,
  { label: string; badgeClass: string; description: string }
> = {
  pending: {
    label: 'Pending Enquiry',
    badgeClass: 'text-[#142B3B] bg-[#C5D8DF]/50 border-[#C5D8DF]',
    description: 'Awaiting owner review of property details and uploaded photos.',
  },
  quote_sent: {
    label: 'Quotation Sent',
    badgeClass: 'text-[#1E4F6B] bg-[#6F9FB5]/15 border-[#6F9FB5]/40',
    description: 'Quotation sent to customer; awaiting customer acceptance.',
  },
  quote_accepted: {
    label: 'Quotation Accepted',
    badgeClass: 'text-[#142B3B] bg-[#6F9FB5]/25 border-[#6F9FB5]',
    description: 'Customer accepted quote & terms; ready for geographic scheduling.',
  },
  awaiting_approval: {
    label: 'Booking Awaiting Approval',
    badgeClass: 'text-[#7A4F01] bg-[#FEF6E6] border-[#F0D49B]',
    description: 'Pending final owner date & time confirmation by suburb route.',
  },
  confirmed: {
    label: 'Booking Confirmed',
    badgeClass: 'text-[#175938] bg-[#EAF6EF] border-[#B6DFC8]',
    description: 'Owner-approved date & arrival window locked in.',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'text-[#394A54] bg-[#EAEEF0] border-[#D0D8DC]',
    description: 'Job completed.',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'text-[#7A2727] bg-[#FCEEEE] border-[#EAC4C4]',
    description: 'Request cancelled or postponed.',
  },
};

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidAustralianPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()]/g, '');
  return /^(\+?61|0)[2-9]\d{8}$/.test(digits);
}

export function isValidWaPostcode(postcode: string): boolean {
  return /^6\d{3}$/.test(postcode.trim());
}
