/**
 * WhatsApp link and message builders for Build My Site.
 * Reads the target number strictly from NEXT_PUBLIC_WHATSAPP_NUMBER,
 * falling back to 917880731177 when unset.
 */

const FALLBACK_WHATSAPP_NUMBER = "917880731177";

export function getWhatsAppNumber(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_WHATSAPP_NUMBER;
  const digitsOnly = raw.replace(/\D/g, "");
  return digitsOnly || FALLBACK_WHATSAPP_NUMBER;
}

/**
 * Builds a wa.me deep link with an optional prefilled message.
 */
export function buildWhatsAppLink(message?: string): string {
  const number = getWhatsAppNumber();
  const baseUrl = `https://wa.me/${number}`;

  if (!message || !message.trim()) {
    return baseUrl;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

export interface ProjectEnquiryPayload {
  name: string;
  businessType: string;
  packageName: string;
  message?: string;
}

/**
 * Formats the structured WhatsApp enquiry message using real line breaks
 * before URI-encoding via buildWhatsAppLink.
 */
export function buildProjectEnquiryMessage({
  name,
  businessType,
  packageName,
  message,
}: ProjectEnquiryPayload): string {
  const cleanMessage = message?.trim() || "N/A";

  return [
    "Hi Build My Site! I'd like to start a project.",
    `Name: ${name.trim()}`,
    `Business: ${businessType.trim()}`,
    `Package: ${packageName}`,
    `Message: ${cleanMessage}`,
  ].join("\n");
}
