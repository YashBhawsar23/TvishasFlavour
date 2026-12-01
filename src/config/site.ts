export interface SiteConfig {
  /** Brand display name */
  name: string;
  /** Official brand tagline */
  tagline: string;
  /** Short brand summary for SEO and footer */
  description: string;
  /** Baker / contact person name */
  contactPerson: string;
  /** Contact phone numbers listed on the menu flyer & Instagram */
  phoneNumbers: string[];
  /**
   * WhatsApp business phone number in international format using DIGITS ONLY
   * (including country code, no +, spaces, or dashes).
   * Primary WhatsApp number for Tvisha's Flavour: +91 9893731957 -> "919893731957"
   */
  whatsappNumber: string;
  /** Public Instagram profile URL */
  instagramUrl: string;
  /** Display handle shown next to Instagram links */
  instagramHandle: string;
  /** Optional business email (leave null until ready to publish) */
  email: string | null;
  /** Bakery address / service area */
  location: string | null;
  /**
   * Optional business / order enquiry hours.
   * Leave null if you do not want business hours displayed yet.
   */
  businessHours: string | null;
  /** Currency configuration */
  currency: {
    code: "INR";
    symbol: "₹";
  };
  /** Canonical website URL used for SEO metadata, sitemap, and Open Graph */
  websiteUrl: string;
}

const rawWhatsAppNumber = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919893731957"
).replace(/\D/g, "");

export const siteConfig: SiteConfig = {
  name: "Tvisha's Flavour",
  tagline: "Baked with Love, Made for Your Moments.",
  description:
    "100% eggless homemade cakes, fusion flavours, and custom celebration cakes by Mrs. Kiran Bhagwat Bhawsar in Gouridham Colony, Khargone.",
  contactPerson: "Mrs. Kiran Bhagwat Bhawsar",
  phoneNumbers: ["9893731957", "7694087878"],
  whatsappNumber: rawWhatsAppNumber || "919893731957",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
    "https://www.instagram.com/tvishasflavour/",
  instagramHandle: "@tvishasflavour",
  email: null, // Example: "hello@tvishasflavour.com"
  location: "Gouridham Colony, Khargone",
  businessHours: null, // Example: "Tuesday – Sunday, 10:00 AM – 7:00 PM"
  currency: {
    code: "INR",
    symbol: "₹",
  },
  websiteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://tvishasflavour.com",
};

/**
 * Helper to check whether the WhatsApp number is still the placeholder value.
 */
export function isPlaceholderWhatsAppNumber(
  number = siteConfig.whatsappNumber
): boolean {
  return !number || /^910{10}$/.test(number);
}
