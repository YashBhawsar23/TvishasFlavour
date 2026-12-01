"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  buildCustomCakeOrderMessage,
  buildQuickCustomCakeMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import type { CustomCakeFormValues } from "@/types/bakery";

const INITIAL_CUSTOM_FORM: CustomCakeFormValues = {
  customerName: "",
  occasion: "",
  preferredFlavour: "",
  approximateWeight: "1 kg",
  preferredDate: "",
  designDescription: "",
  referenceImageUrl: "",
  additionalRequirements: "",
};

export function CustomCakeSection() {
  const [formValues, setFormValues] =
    useState<CustomCakeFormValues>(INITIAL_CUSTOM_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const quickWhatsAppUrl = buildWhatsAppUrl(buildQuickCustomCakeMessage());
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateInputRef.current) {
      dateInputRef.current.min = new Date().toISOString().split("T")[0];
    }
  }, []);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!formValues.customerName.trim()) {
      nextErrors.customerName = "Please enter your name.";
    }
    if (!formValues.preferredDate.trim()) {
      nextErrors.preferredDate = "Please choose your preferred celebration date.";
    }
    if (!formValues.designDescription.trim()) {
      nextErrors.designDescription =
        "Please share a short description of your cake idea or theme.";
    }
    if (formValues.referenceImageUrl.trim()) {
      try {
        const parsed = new URL(formValues.referenceImageUrl.trim());
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          nextErrors.referenceImageUrl =
            "Please enter a valid web link starting with http:// or https://.";
        }
      } catch {
        nextErrors.referenceImageUrl =
          "Please enter a valid link (e.g., an Instagram or Pinterest URL).";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const message = buildCustomCakeOrderMessage(formValues);
    const whatsappUrl = buildWhatsAppUrl(message);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmittedMessage(
      `WhatsApp has been opened with your custom cake idea. ${siteConfig.name} will confirm availability, feasibility, and final pricing on WhatsApp.`
    );
  };

  return (
    <section
      id="custom-cakes"
      aria-labelledby="custom-cakes-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="overflow-hidden rounded-[2.25rem] border border-[#E7DBD0] bg-[#FFFDF9] shadow-[0_18px_45px_rgba(59,35,24,0.05)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left editorial callout */}
          <div className="flex flex-col justify-between bg-[#F7EAE8]/65 p-7 sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#E6C9C3] bg-[#FFFDF9] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#8D584F] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                BESPOKE CREATIONS
              </p>

              <h2
                id="custom-cakes-heading"
                className="mt-5 font-serif text-3xl leading-tight font-semibold text-[#3B2318] sm:text-4xl"
              >
                Have Something Special in Mind?
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#5C4033]">
                Tell us your idea, and let&apos;s turn it into a cake worth
                remembering.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#5C4033]">
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8766E]"
                  />
                  <span>
                    Personalised colour palettes, themes, and handwritten cake
                    messages
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8766E]"
                  />
                  <span>
                    Choice of sponge flavours, fillings, and single or tiered
                    weights
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8766E]"
                  />
                  <span>
                    Share a reference link here or send inspiration photos
                    directly in our WhatsApp chat
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 border-t border-[#E6CFC9] pt-6">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E6F4E] px-6 py-3.5 text-sm font-medium text-[#FFFDF9] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#24593E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F4E] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Create Your Custom Cake
              </a>
              <p className="mt-2.5 text-xs text-[#7A5C4B]">
                Prefer a quick chat? Opens WhatsApp with a prefilled custom cake
                enquiry.
              </p>
            </div>
          </div>

          {/* Right custom cake enquiry form */}
          <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <h3 className="font-serif text-2xl font-semibold text-[#3B2318]">
              Custom Cake Enquiry Form
            </h3>
            <p className="mt-1 text-sm text-[#694C3D]">
              Fill in your celebration details below to open WhatsApp with your
              formatted enquiry.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div>
                <label
                  htmlFor="custom-customer-name"
                  className="block text-xs font-semibold text-[#3B2318]"
                >
                  Your Name <span className="text-[#B8766E]">*</span>
                </label>
                <input
                  id="custom-customer-name"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.customerName)}
                  aria-describedby={
                    errors.customerName
                      ? "custom-customer-name-error"
                      : undefined
                  }
                  value={formValues.customerName}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      customerName: e.target.value,
                    }))
                  }
                  placeholder="e.g., Rohan Mehta"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#8E7465] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
                />
                {errors.customerName && (
                  <p
                    id="custom-customer-name-error"
                    role="alert"
                    className="mt-1 text-xs text-[#9E3F35]"
                  >
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="custom-occasion"
                  className="block text-xs font-semibold text-[#3B2318]"
                >
                  Occasion (Optional)
                </label>
                <input
                  id="custom-occasion"
                  type="text"
                  value={formValues.occasion}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      occasion: e.target.value,
                    }))
                  }
                  placeholder="e.g., 1st Birthday, Engagement"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#A38A7B] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-flavour"
                  className="block text-xs font-semibold text-[#3B2318]"
                >
                  Preferred Flavour (Optional)
                </label>
                <input
                  id="custom-flavour"
                  type="text"
                  value={formValues.preferredFlavour}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      preferredFlavour: e.target.value,
                    }))
                  }
                  placeholder="e.g., Belgian Chocolate, Vanilla Berry"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#A38A7B] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-weight"
                  className="block text-xs font-semibold text-[#3B2318]"
                >
                  Approximate Cake Weight
                </label>
                <select
                  id="custom-weight"
                  value={formValues.approximateWeight}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      approximateWeight: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
                >
                  <option value="500 g">500 g</option>
                  <option value="1 kg">1 kg</option>
                  <option value="1.5 kg">1.5 kg</option>
                  <option value="2 kg">2 kg</option>
                  <option value="2.5 kg+ / Multi-Tier">
                    2.5 kg+ / Multi-Tier
                  </option>
                  <option value="Need Baker's Suggestion">
                    Need Baker&apos;s Suggestion
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-preferred-date"
                  className="block text-xs font-semibold text-[#3B2318]"
                >
                  Preferred Date <span className="text-[#B8766E]">*</span>
                </label>
                <input
                  ref={dateInputRef}
                  id="custom-preferred-date"
                  type="date"
                  required
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={
                    errors.preferredDate
                      ? "custom-preferred-date-error"
                      : undefined
                  }
                  value={formValues.preferredDate}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      preferredDate: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
                />
                {errors.preferredDate && (
                  <p
                    id="custom-preferred-date-error"
                    role="alert"
                    className="mt-1 text-xs text-[#9E3F35]"
                  >
                    {errors.preferredDate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="custom-reference-url"
                  className="block text-xs font-semibold text-[#3B2318]"
                >
                  Reference Image URL (Optional)
                </label>
                <input
                  id="custom-reference-url"
                  type="url"
                  value={formValues.referenceImageUrl}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      referenceImageUrl: e.target.value,
                    }))
                  }
                  placeholder="https://instagram.com/p/..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#A38A7B] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
                />
                {errors.referenceImageUrl && (
                  <p className="mt-1 text-xs text-[#9E3F35]">
                    {errors.referenceImageUrl}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="custom-design-description"
                  className="block text-xs font-semibold text-[#3B2318]"
                >
                  Design Description <span className="text-[#B8766E]">*</span>
                </label>
                <textarea
                  id="custom-design-description"
                  rows={3}
                  required
                  aria-invalid={Boolean(errors.designDescription)}
                  aria-describedby={
                    errors.designDescription
                      ? "custom-design-description-error"
                      : undefined
                  }
                  value={formValues.designDescription}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      designDescription: e.target.value,
                    }))
                  }
                  placeholder="Describe your theme, colours, floral or topper preferences, and text on the cake..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#8E7465] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
                />
                {errors.designDescription && (
                  <p
                    id="custom-design-description-error"
                    role="alert"
                    className="mt-1 text-xs text-[#9E3F35]"
                  >
                    {errors.designDescription}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="custom-additional-requirements"
                  className="block text-xs font-semibold text-[#3B2318]"
                >
                  Additional Requirements (Optional)
                </label>
                <input
                  id="custom-additional-requirements"
                  type="text"
                  value={formValues.additionalRequirements}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      additionalRequirements: e.target.value,
                    }))
                  }
                  placeholder="Pickup or delivery preference, message on the cake, or topper notes..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#A38A7B] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>

              {submittedMessage && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#BBD5C6] bg-[#EDF6F0] px-4 py-3 text-xs leading-relaxed text-[#24593E] sm:col-span-2"
                >
                  {submittedMessage}
                </div>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#806354]">
                  Availability and final pricing are confirmed via WhatsApp.
                </p>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3B2318] px-6 py-3 text-sm font-medium text-[#FFFDF9] shadow-xs transition-colors hover:bg-[#523223] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send Custom Enquiry on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
