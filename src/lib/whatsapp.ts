import { siteConfig } from "@/config/site";
import type {
  CustomCakeFormValues,
  ProductOrderFormValues,
} from "@/types/bakery";

/**
 * Formats an optional field cleanly for WhatsApp messages.
 */
function formatOptionalLine(label: string, value: string): string | null {
  const trimmed = value.trim();
  return trimmed ? `${label}: ${trimmed}` : null;
}

/**
 * Builds an official WhatsApp click-to-chat URL with UTF-8 URL encoding.
 */
export function buildWhatsAppUrl(
  message: string,
  whatsappNumber: string = siteConfig.whatsappNumber
): string {
  const sanitizedDigits = whatsappNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${sanitizedDigits}?text=${encodedMessage}`;
}

/**
 * Constructs a general WhatsApp enquiry message for hero, header, and contact CTAs.
 */
export function buildGeneralEnquiryMessage(): string {
  return [
    `Hello! I would like to enquire about ordering a cake from ${siteConfig.name}.`,
    "",
    "Occasion: [Please share your occasion]",
    "Preferred Flavour / Cake: [Let us know what you have in mind]",
    "Approximate Weight: [e.g., 500 g / 1 kg]",
    "Required Date: [DD/MM/YYYY]",
    "",
    "Please share availability and pricing. Thank you!",
  ].join("\n");
}

/**
 * Constructs a prefilled WhatsApp message for the Custom Cake section CTA.
 */
export function buildQuickCustomCakeMessage(): string {
  return [
    `Hello! I have a custom cake idea I would love to discuss with ${siteConfig.name}.`,
    "",
    "Occasion: [Birthday / Anniversary / Celebration]",
    "Preferred Flavour: [Your choice]",
    "Approximate Weight: [e.g., 1 kg / 1.5 kg / 2-tier]",
    "Required Date: [DD/MM/YYYY]",
    "Design Idea: [Theme, colours, or inspiration]",
    "",
    "Please share availability and an estimate. Thank you!",
  ].join("\n");
}

/**
 * Constructs a structured WhatsApp enquiry message from the Product Order Modal.
 */
export function buildProductOrderMessage(
  values: ProductOrderFormValues
): string {
  const lines = [
    `Hello! I would like to place a cake enquiry with ${siteConfig.name}.`,
    "",
    `Name: ${values.customerName.trim()}`,
    `Cake: ${values.selectedCake.trim()}`,
    formatOptionalLine("Flavour", values.flavour),
    formatOptionalLine("Weight", values.weight),
    formatOptionalLine("Quantity", values.quantity),
    formatOptionalLine("Occasion", values.occasion),
    formatOptionalLine("Date", values.requiredDate),
    `Order Type: ${values.orderType}`,
    formatOptionalLine(
      "Additional Instructions",
      values.additionalInstructions
    ),
    "",
    "Please share the availability and final price.",
    "",
    "Thank you!",
  ].filter((line): line is string => line !== null);

  return lines.join("\n");
}

/**
 * Constructs a structured WhatsApp enquiry message from the Custom Cake Enquiry Form.
 */
export function buildCustomCakeOrderMessage(
  values: CustomCakeFormValues
): string {
  const lines = [
    `Hello! I would like to submit a custom cake enquiry with ${siteConfig.name}.`,
    "",
    `Name: ${values.customerName.trim()}`,
    formatOptionalLine("Occasion", values.occasion),
    formatOptionalLine("Preferred Flavour", values.preferredFlavour),
    formatOptionalLine("Approximate Weight", values.approximateWeight),
    formatOptionalLine("Preferred Date", values.preferredDate),
    `Design Description: ${values.designDescription.trim()}`,
    formatOptionalLine("Reference Image URL", values.referenceImageUrl),
    formatOptionalLine("Additional Requirements", values.additionalRequirements),
    "",
    "Please share availability, custom design feasibility, and pricing.",
    "",
    "Thank you!",
  ].filter((line): line is string => line !== null);

  return lines.join("\n");
}

/**
 * Formats an optional starting price using the configured currency.
 */
export function formatStartingPrice(price?: number): string | null {
  if (typeof price !== "number" || Number.isNaN(price) || price <= 0) {
    return null;
  }
  return `Starting from ${siteConfig.currency.symbol}${price.toLocaleString("en-IN")}`;
}
