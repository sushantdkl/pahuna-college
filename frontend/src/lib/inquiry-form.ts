export type InquiryFormValues = {
  fullName: string;
  phone: string;
  email: string;
  preferredContactMethod: string;
  travelDate: string;
  travelersCount: string;
  consentToContact: boolean;
};

export type InquiryFieldErrors = Partial<
  Record<"fullName" | "phone" | "email" | "travelDate" | "travelersCount" | "consentToContact", string>
>;

// same order as on screen, so focus goes to the first problem
export const inquiryErrorOrder: Array<keyof InquiryFieldErrors> = [
  "fullName",
  "phone",
  "email",
  "travelDate",
  "travelersCount",
  "consentToContact",
];

export function todayIso(now = new Date()) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// Nepali mobile (with or without +977), Nepali landline, or any number written with a country code
export function isPhoneNumber(value: string) {
  const digits = value.replace(/[\s()-]/g, "");
  return /^(\+?977)?9[678]\d{8}$/.test(digits) || /^0\d{8,9}$/.test(digits) || /^\+[1-9]\d{7,14}$/.test(digits);
}

export function validateInquiry(form: InquiryFormValues, today = todayIso()): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};
  const phone = form.phone.trim();
  const email = form.email.trim();
  const byEmail = form.preferredContactMethod === "EMAIL";
  const channel = form.preferredContactMethod === "WHATSAPP" ? "on WhatsApp" : "by phone";

  if (!form.fullName.trim()) errors.fullName = "Enter your name so we know who to reply to.";

  if (!phone && !byEmail) errors.phone = `Add a phone number so we can reach you ${channel}.`;
  else if (phone && !isPhoneNumber(phone))
    errors.phone = "Check this number. A Nepali mobile has 10 digits, for example 98XXXXXXXX. Add the country code for other numbers.";

  if (!email && byEmail) errors.email = "Add an email address, or choose Phone or WhatsApp instead.";
  else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Check this email. It should look like you@example.com.";

  if (form.travelDate && form.travelDate < today) errors.travelDate = "This date has passed. Choose today or a later date.";

  const travellers = Number(form.travelersCount);
  if (!Number.isInteger(travellers) || travellers < 1 || travellers > 50)
    errors.travelersCount = "Enter a number of travellers from 1 to 50.";

  if (!form.consentToContact) errors.consentToContact = "Tick this box so we are allowed to reply to you.";

  return errors;
}

export function submissionErrorMessage(error: unknown) {
  if (typeof navigator !== "undefined" && navigator.onLine === false)
    return "You are offline, so the inquiry was not sent. Your answers are kept. Connect to the internet and press Send Inquiry again.";
  if ((error as { status?: number } | null)?.status === 401) return "You have been logged out, so the inquiry was not sent. Your answers are kept. Log in and press Send Inquiry again.";
  return "We could not send your inquiry. Your answers are kept. Wait a moment and press Send Inquiry again, or call us from the Contact page.";
}

const draftKey = "pahuna.inquiryDraft.v1";

// sessionStorage, not localStorage: the draft holds a name and phone number, so it goes when the tab closes
export function readInquiryDraft(): { form: Record<string, string | boolean>; interests: string[] } | null {
  try {
    const draft = JSON.parse(window.sessionStorage.getItem(draftKey) || "null");
    return draft?.form ? { form: draft.form, interests: Array.isArray(draft.interests) ? draft.interests : [] } : null;
  } catch {
    return null;
  }
}

export function saveInquiryDraft(draft: { form: object; interests: string[] }) {
  try {
    window.sessionStorage.setItem(draftKey, JSON.stringify(draft));
  } catch {
    // storage can be blocked; the form still works without a draft
  }
}

export function clearInquiryDraft() {
  try {
    window.sessionStorage.removeItem(draftKey);
  } catch {
    // nothing to clear
  }
}
