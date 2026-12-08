import { EnquiryFormData } from '@/src/types';

export interface ValidationErrors {
  studentName?: string;
  email?: string;
  phone?: string;
  program?: string;
  preferredDate?: string;
  message?: string;
}

export function validateEnquiryForm(
  data: EnquiryFormData,
  options: { requireDate?: boolean } = {}
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.studentName.trim() || data.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (!data.program.trim()) {
    errors.program = 'Please select an examination or guidance program.';
  }

  if (options.requireDate && !data.preferredDate?.trim()) {
    errors.preferredDate = 'Please select a preferred counselling date.';
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your academic goals (at least 10 characters).';
  }

  return errors;
}
