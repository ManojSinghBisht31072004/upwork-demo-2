import { SITE_CONFIG } from '@/config';
import type { LeadFormPayload, LeadSubmissionResult } from '@/types';

export interface LeadValidationErrors {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  serviceRequired?: string;
  projectDetails?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s().-]{6,22}$/;

export function validateLeadForm(payload: LeadFormPayload): LeadValidationErrors {
  const errors: LeadValidationErrors = {};

  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!payload.companyName.trim() || payload.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or organization name.';
  }

  if (!EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = 'Please enter a valid business email address.';
  }

  if (!PHONE_PATTERN.test(payload.phone.trim())) {
    errors.phone = 'Please enter a valid contact phone number.';
  }

  if (!payload.serviceRequired.trim()) {
    errors.serviceRequired = 'Please select the primary service required.';
  }

  if (!payload.projectDetails.trim() || payload.projectDetails.trim().length < 20) {
    errors.projectDetails = 'Please share at least 20 characters summarizing your project scope or requirements.';
  }

  return errors;
}

/**
 * Lead capture submission handler ready for CRM or email webhook integration.
 *
 * Integration Point:
 * Set VITE_CONTACT_WEBHOOK_URL in .env to POST JSON payloads directly to
 * Formspree, HubSpot, Make, Zapier, or your custom backend endpoint.
 * When unset, runs cleanly in frontend demonstration mode and returns a
 * structured reference confirmation without pretending to transmit externally.
 */
export async function submitLeadInquiry(payload: LeadFormPayload): Promise<LeadSubmissionResult> {
  const referenceId = `NX-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const endpoint = SITE_CONFIG.contactWebhookUrl.trim();

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        referenceId,
        submittedAt: new Date().toISOString(),
        source: window.location.href,
        ...payload,
      }),
    });

    if (!response.ok) {
      throw new Error('We could not reach the inquiry endpoint. Please try again or contact us directly by email.');
    }

    return {
      success: true,
      referenceId,
      mode: 'webhook',
      message: 'Your inquiry has been transmitted to our commercial desk.',
    };
  }

  // Simulate realistic client-side processing latency in frontend demonstration mode
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  return {
    success: true,
    referenceId,
    mode: 'demo',
    message:
      'Demonstration mode: Your inquiry passed validation and is structured for CRM or email webhook integration via VITE_CONTACT_WEBHOOK_URL.',
  };
}
