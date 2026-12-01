import { MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { InstagramIcon } from "@/components/InstagramIcon";
import { siteConfig } from "@/config/site";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Cakes", href: "#cakes" },
  { label: "Categories", href: "#categories" },
  { label: "Flavour Menu", href: "#menu" },
  { label: "Custom Cakes", href: "#custom-cakes" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <footer className="border-t border-[#E7DBD0] bg-[#FAF6F0] text-[#5C4033]">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 md:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#home" aria-label={`${siteConfig.name} Home`}>
              <BrandLogo variant="footer" />
            </a>
            <p className="mt-4 font-serif text-lg italic text-[#8D584F]">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#694C3D]">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-[#3B2318] uppercase">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#3B2318] focus-visible:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-[#3B2318] uppercase">
              Connect &amp; Order
            </h2>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#2E6F4E] transition-colors hover:text-[#24593E]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Order on WhatsApp
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#3B2318] transition-colors hover:text-[#8D584F]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                {siteConfig.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E7DBD0] pt-6 text-xs text-[#6B4F40] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
          </p>
          <p>Orders &amp; availability confirmed personally via WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
