import type { EnquiryFormErrors, EnquiryFormValues } from '@/types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d\s()-]{7,20}$/;

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the student or parent full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter an email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone or WhatsApp number with country code.';
  } else if (!PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (7 to 20 digits).';
  }

  if (!values.originCountry) {
    errors.originCountry = 'Please select your country of residence.';
  }

  if (!values.preferredDestination) {
    errors.preferredDestination = 'Please select a preferred study destination.';
  }

  if (!values.studyLevel) {
    errors.studyLevel = 'Please select an intended study level.';
  }

  if (!values.targetIntake.trim()) {
    errors.targetIntake = 'Please select your target intake.';
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please share a brief note about your academic background or questions (at least 15 characters).';
  }

  return errors;
}
