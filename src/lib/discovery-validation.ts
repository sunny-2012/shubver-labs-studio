export const DISCOVERY_MESSAGE_MAX = 2000;
export const DISCOVERY_DETAIL_MAX = 120;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isPhone(value: string): boolean {
  if (!/^\+?[0-9 ()-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function validateDiscoveryDetails(details: Record<string, string>): string | null {
  const { fullName, businessName, email, phone, whatsapp = "" } = details;
  if (![fullName, businessName, email, phone].every((value) => value?.trim())) {
    return "Please complete the required fields.";
  }
  if ([fullName, businessName, email, phone, whatsapp].some(
    (value) => (value ?? "").trim().length > DISCOVERY_DETAIL_MAX,
  )) {
    return "Please shorten your contact details.";
  }
  if (!EMAIL.test(email.trim())) return "Please enter a valid email address.";
  if (!isPhone(phone.trim())) return "Please enter a valid phone number.";
  if (whatsapp.trim() && !isPhone(whatsapp.trim())) {
    return "Please enter a valid WhatsApp number or leave it blank.";
  }
  return null;
}
