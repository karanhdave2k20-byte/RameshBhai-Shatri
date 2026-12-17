import type { AppointmentPayload, Locale } from "@/types";
import { UI_COPY } from "@/data/translations";

export type AppointmentFieldErrors = Partial<Record<keyof AppointmentPayload, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeMobileDigits(raw: string): string {
  return raw.replace(/[\s\-().+]/g, "");
}

export function isValidMobileNumber(raw: string): boolean {
  const trimmed = raw.trim();
  if (!/^[0-9+\-\s().]{10,20}$/.test(trimmed)) {
    return false;
  }
  const digits = normalizeMobileDigits(trimmed);
  if (digits.length < 10 || digits.length > 15) {
    return false;
  }
  // Reject obvious dummy repeated digits like 0000000000 or 1111111111
  if (/^(\d)\1{9,}$/.test(digits)) {
    return false;
  }
  return true;
}

export function validateAppointment(
  data: Partial<AppointmentPayload>,
  locale: Locale
): AppointmentFieldErrors {
  const v = UI_COPY.booking.validation;
  const errors: AppointmentFieldErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = v.fullNameRequired[locale];
  }

  if (!data.mobileNumber || !data.mobileNumber.trim()) {
    errors.mobileNumber = v.mobileRequired[locale];
  } else if (!isValidMobileNumber(data.mobileNumber)) {
    errors.mobileNumber = v.mobileInvalid[locale];
  }

  if (data.email && data.email.trim().length > 0 && !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = v.emailInvalid[locale];
  }

  const todayStr = new Date().toISOString().split("T")[0];

  if (!data.dateOfBirth || !data.dateOfBirth.trim()) {
    errors.dateOfBirth = v.dobRequired[locale];
  } else if (data.dateOfBirth > todayStr) {
    errors.dateOfBirth = v.dobFuture[locale];
  }

  if (!data.birthTime || data.birthTime.trim().length < 2) {
    errors.birthTime = v.birthTimeRequired[locale];
  }

  if (!data.birthPlace || data.birthPlace.trim().length < 2) {
    errors.birthPlace = v.birthPlaceRequired[locale];
  }

  if (!data.consultationService || !data.consultationService.trim()) {
    errors.consultationService = v.serviceRequired[locale];
  }

  if (!data.preferredDate || !data.preferredDate.trim()) {
    errors.preferredDate = v.preferredDateRequired[locale];
  } else if (data.preferredDate < todayStr) {
    errors.preferredDate = v.preferredDatePast[locale];
  }

  if (!data.preferredTime || !data.preferredTime.trim()) {
    errors.preferredTime = v.preferredTimeRequired[locale];
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = v.messageRequired[locale];
  }

  return errors;
}

export interface ContactPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  subject: string;
  message: string;
  locale: Locale;
}

export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

export function validateContact(
  data: Partial<ContactPayload>,
  locale: Locale
): ContactFieldErrors {
  const v = UI_COPY.booking.validation;
  const errors: ContactFieldErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = v.fullNameRequired[locale];
  }
  if (!data.mobileNumber || !data.mobileNumber.trim()) {
    errors.mobileNumber = v.mobileRequired[locale];
  } else if (!isValidMobileNumber(data.mobileNumber)) {
    errors.mobileNumber = v.mobileInvalid[locale];
  }
  if (data.email && data.email.trim().length > 0 && !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = v.emailInvalid[locale];
  }
  if (!data.subject || data.subject.trim().length < 3) {
    errors.subject =
      locale === "gu"
        ? "કૃપા કરીને વિષય લખો."
        : locale === "hi"
        ? "कृपया विषय दर्ज करें।"
        : "Please enter a subject.";
  }
  if (!data.message || data.message.trim().length < 10) {
    errors.message = v.messageRequired[locale];
  }

  return errors;
}
