import { Clock, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { siteConfig } from "@/config/site";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const whatsappChatUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#E7DBD0]/80 bg-[#F4ECE2]/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] border border-[#E7DBD0] bg-[#FFFDF9] p-7 shadow-[0_14px_38px_rgba(59,35,24,0.05)] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Info */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8D584F] uppercase">
                GET IN TOUCH
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3B2318] sm:text-4xl"
              >
                Ready to Plan Your Cake?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#694C3D]">
                All orders and enquiries are handled personally on WhatsApp so
                we can check date availability, discuss flavours, and confirm
                pricing with you directly.
              </p>

              {/* Baker, Location, Phones, Hours & Email */}
              <div className="mt-6 space-y-3 text-sm text-[#5C4033]">
                {siteConfig.contactPerson && (
                  <div className="flex items-start gap-3">
                    <User
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8D584F]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.contactPerson}</span>
                  </div>
                )}

                {siteConfig.location ? (
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8D584F]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.location}</span>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 text-[#7A5C4B]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8D584F]"
                      aria-hidden="true"
                    />
                    <span>
                      Home-based bakery — exact pickup location and delivery
                      serviceability are shared upon WhatsApp enquiry.
                    </span>
                  </div>
                )}

                {siteConfig.phoneNumbers.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8D584F]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {siteConfig.phoneNumbers.map((phone, idx) => (
                        <span key={phone} className="inline-flex items-center gap-3">
                          <a
                            href={`tel:+91${phone}`}
                            className="font-medium underline decoration-[#D4BEB2] underline-offset-4 hover:text-[#3B2318]"
                          >
                            {phone}
                          </a>
                          {idx < siteConfig.phoneNumbers.length - 1 && (
                            <span aria-hidden="true" className="text-[#CBBFB4]">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {siteConfig.businessHours && (
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8D584F]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.businessHours}</span>
                  </div>
                )}

                {siteConfig.email && (
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8D584F]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="underline decoration-[#D4BEB2] underline-offset-4 hover:text-[#3B2318]"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right CTA buttons */}
            <div className="flex flex-col gap-3.5 lg:col-span-5 lg:items-end">
              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#2E6F4E] px-7 py-4 text-sm font-medium text-[#FFFDF9] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#24593E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F4E] lg:max-w-xs"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Chat on WhatsApp
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#3B2318] bg-[#FFFDF9] px-7 py-4 text-sm font-medium text-[#3B2318] transition-all hover:-translate-y-0.5 hover:bg-[#3B2318] hover:text-[#FFFDF9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318] lg:max-w-xs"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                Visit {siteConfig.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
