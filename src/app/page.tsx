import { BakeryStorefront } from "@/components/BakeryStorefront";
import { isPlaceholderWhatsAppNumber, siteConfig } from "@/config/site";

export default function HomePage() {
  // Only emit Bakery structured data when verified location details are provided.
  const hasRealBusinessDetails =
    Boolean(siteConfig.location) && !isPlaceholderWhatsAppNumber();

  const structuredData = hasRealBusinessDetails
    ? {
        "@context": "https://schema.org",
        "@type": "Bakery",
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.websiteUrl,
        sameAs: [siteConfig.instagramUrl],
        telephone: `+${siteConfig.whatsappNumber}`,
        address: siteConfig.location,
        ...(siteConfig.businessHours
          ? { openingHours: siteConfig.businessHours }
          : {}),
      }
    : null;

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      )}
      <BakeryStorefront />
    </>
  );
}
