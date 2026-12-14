import { ContactFormErrors, ContactFormValues } from '@/types/archery';

interface ValidationMessages {
  nameRequired: string;
  contactRequired: string;
  messageRequired: string;
}

export function validateContactForm(
  values: ContactFormValues,
  messages: ValidationMessages
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = messages.nameRequired;
  }

  const trimmedContact = values.contact.trim();
  const isTelegram = /^@[a-zA-Z0-9_]{3,}$/.test(trimmedContact);
  const isPhone = /^[+\d][\d\s()-]{6,}$/.test(trimmedContact);

  if (!isTelegram && !isPhone) {
    errors.contact = messages.contactRequired;
  }

  if (values.message.trim().length < 5) {
    errors.message = messages.messageRequired;
  }

  return errors;
}
