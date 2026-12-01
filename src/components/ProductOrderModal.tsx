"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  cakePriceGroups,
  findMenuGroupByFlavour,
  formatCakePrice,
} from "@/data/menu";
import { products } from "@/data/products";
import {
  buildProductOrderMessage,
  buildWhatsAppUrl,
  formatStartingPrice,
} from "@/lib/whatsapp";
import type { OrderType, Product, ProductOrderFormValues } from "@/types/bakery";

interface ProductOrderModalProps {
  isOpen: boolean;
  initialProduct: Product | null;
  initialFlavour?: string | null;
  onClose: () => void;
}

const DEFAULT_WEIGHTS = [
  "1 Pound (Approx. 450–500 g)",
  "2 Pound (Approx. 900 g–1 kg)",
  "1.5 kg",
  "2 kg",
  "Custom Weight",
];

function getInitialFormState(
  product: Product | null,
  initialFlavour?: string | null
): ProductOrderFormValues {
  const chosenCake = product
    ? product.name
    : initialFlavour
      ? "Custom Celebration Cake"
      : products[0]?.name ?? "Signature Cake";

  const chosenFlavour =
    initialFlavour ??
    product?.flavours[0] ??
    cakePriceGroups[0]?.products[0]?.name ??
    "Vanilla";

  const chosenWeight = initialFlavour
    ? "1 Pound (Approx. 450–500 g)"
    : product?.sizes[0] ?? DEFAULT_WEIGHTS[0];

  return {
    customerName: "",
    selectedCake: chosenCake,
    flavour: chosenFlavour,
    weight: chosenWeight,
    quantity: "1",
    occasion: "",
    requiredDate: "",
    orderType: "Pickup",
    additionalInstructions: "",
  };
}

export function ProductOrderModal({
  isOpen,
  initialProduct,
  initialFlavour,
  onClose,
}: ProductOrderModalProps) {
  const [formValues, setFormValues] = useState<ProductOrderFormValues>(() =>
    getInitialFormState(initialProduct, initialFlavour)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateInputRef.current) {
      dateInputRef.current.min = new Date().toISOString().split("T")[0];
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeProduct =
    products.find((p) => p.name === formValues.selectedCake) ?? initialProduct;

  const matchedMenuGroup = findMenuGroupByFlavour(formValues.flavour);

  const weightOptions =
    activeProduct && activeProduct.sizes.length > 0 && !initialFlavour
      ? Array.from(new Set([...activeProduct.sizes, ...DEFAULT_WEIGHTS]))
      : DEFAULT_WEIGHTS;

  const priceLabel = formatStartingPrice(activeProduct?.startingPrice);

  const handleCakeChange = (cakeName: string) => {
    const matched = products.find((p) => p.name === cakeName);
    setFormValues((prev) => ({
      ...prev,
      selectedCake: cakeName,
      flavour: matched?.flavours[0] ?? prev.flavour,
      weight: matched?.sizes[0] ?? prev.weight,
    }));
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!formValues.customerName.trim()) {
      nextErrors.customerName = "Please enter your name.";
    }
    if (!formValues.selectedCake.trim()) {
      nextErrors.selectedCake = "Please select a cake.";
    }
    if (!formValues.requiredDate.trim()) {
      nextErrors.requiredDate = "Please select your required date.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const message = buildProductOrderMessage(formValues);
    const url = buildWhatsAppUrl(message);

    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedNotice(
      `WhatsApp has been opened with your enquiry details. ${siteConfig.name} will confirm availability and final pricing directly on WhatsApp.`
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#3B2318]/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
    >
      {/* Backdrop click target */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-[#E7DBD0] bg-[#FFFDF9] p-5 shadow-2xl sm:rounded-3xl sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#EFE5DA] pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8D584F] uppercase">
              WhatsApp Cake Enquiry
            </p>
            <h2
              id="order-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#3B2318] sm:text-3xl"
            >
              Order Enquiry Details
            </h2>
            {matchedMenuGroup ? (
              <p className="mt-1 text-xs font-medium text-[#7A5C4B]">
                Approx. base flavour price: 1 Pound{" "}
                {formatCakePrice(matchedMenuGroup.onePound)} · 2 Pound{" "}
                {formatCakePrice(matchedMenuGroup.twoPound)}
              </p>
            ) : (
              priceLabel && (
                <p className="mt-1 text-xs font-medium text-[#7A5C4B]">
                  {priceLabel}
                </p>
              )
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order enquiry form"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E7DBD0] bg-[#FAF6F0] text-[#3B2318] transition-colors hover:bg-[#F3ECE2]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="order-customer-name"
                className="block text-xs font-semibold text-[#3B2318]"
              >
                Your Name <span className="text-[#B8766E]">*</span>
              </label>
              <input
                id="order-customer-name"
                type="text"
                required
                aria-invalid={Boolean(errors.customerName)}
                aria-describedby={
                  errors.customerName ? "order-customer-name-error" : undefined
                }
                value={formValues.customerName}
                onChange={(e) =>
                  setFormValues((prev) => ({
                    ...prev,
                    customerName: e.target.value,
                  }))
                }
                placeholder="e.g., Ananya Sharma"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#8E7465] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
              />
              {errors.customerName && (
                <p
                  id="order-customer-name-error"
                  role="alert"
                  className="mt-1 text-xs text-[#9E3F35]"
                >
                  {errors.customerName}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="order-selected-cake"
                className="block text-xs font-semibold text-[#3B2318]"
              >
                Selected Cake Style <span className="text-[#B8766E]">*</span>
              </label>
              <select
                id="order-selected-cake"
                value={formValues.selectedCake}
                onChange={(e) => handleCakeChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
              >
                {products
                  .filter((p) => p.available)
                  .map((product) => (
                    <option key={product.id} value={product.name}>
                      {product.name}
                    </option>
                  ))}
                <option value="Custom Celebration Cake">
                  Custom Celebration Cake
                </option>
              </select>
              {errors.selectedCake && (
                <p className="mt-1 text-xs text-[#9E3F35]">
                  {errors.selectedCake}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="order-flavour"
                className="block text-xs font-semibold text-[#3B2318]"
              >
                Cake Flavour (Optional)
              </label>
              <select
                id="order-flavour"
                value={formValues.flavour}
                onChange={(e) =>
                  setFormValues((prev) => ({
                    ...prev,
                    flavour: e.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
              >
                {activeProduct && activeProduct.flavours.length > 0 && (
                  <optgroup label="Recommended for This Cake">
                    {activeProduct.flavours.map((flavour) => (
                      <option key={`rec-${flavour}`} value={flavour}>
                        {flavour}
                      </option>
                    ))}
                  </optgroup>
                )}

                {cakePriceGroups.map((group) => {
                  const tierLabel = group.title
                    ? `${group.title} (${formatCakePrice(group.onePound)} / ${formatCakePrice(group.twoPound)})`
                    : `Menu Selection (${formatCakePrice(group.onePound)} / ${formatCakePrice(group.twoPound)})`;
                  return (
                    <optgroup key={group.id} label={tierLabel}>
                      {group.products.map((item) => (
                        <option key={`${group.id}-${item.id}`} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
            </div>

            <div>
              <label
                htmlFor="order-weight"
                className="block text-xs font-semibold text-[#3B2318]"
              >
                Weight / Size (Optional)
              </label>
              <select
                id="order-weight"
                value={formValues.weight}
                onChange={(e) =>
                  setFormValues((prev) => ({
                    ...prev,
                    weight: e.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
              >
                {weightOptions.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="order-quantity"
                className="block text-xs font-semibold text-[#3B2318]"
              >
                Quantity (Optional)
              </label>
              <input
                id="order-quantity"
                type="number"
                min={1}
                max={50}
                value={formValues.quantity}
                onChange={(e) =>
                  setFormValues((prev) => ({
                    ...prev,
                    quantity: e.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="order-occasion"
                className="block text-xs font-semibold text-[#3B2318]"
              >
                Occasion (Optional)
              </label>
              <input
                id="order-occasion"
                type="text"
                value={formValues.occasion}
                onChange={(e) =>
                  setFormValues((prev) => ({
                    ...prev,
                    occasion: e.target.value,
                  }))
                }
                placeholder="e.g., Birthday, Anniversary"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#A38A7B] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="order-required-date"
                className="block text-xs font-semibold text-[#3B2318]"
              >
                Required Date <span className="text-[#B8766E]">*</span>
              </label>
              <input
                ref={dateInputRef}
                id="order-required-date"
                type="date"
                required
                aria-invalid={Boolean(errors.requiredDate)}
                aria-describedby={
                  errors.requiredDate ? "order-required-date-error" : undefined
                }
                value={formValues.requiredDate}
                onChange={(e) =>
                  setFormValues((prev) => ({
                    ...prev,
                    requiredDate: e.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
              />
              {errors.requiredDate && (
                <p
                  id="order-required-date-error"
                  role="alert"
                  className="mt-1 text-xs text-[#9E3F35]"
                >
                  {errors.requiredDate}
                </p>
              )}
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#3B2318]">
                Preferred Option
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {(["Pickup", "Delivery"] as OrderType[]).map((option) => {
                  const active = formValues.orderType === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setFormValues((prev) => ({
                          ...prev,
                          orderType: option,
                        }))
                      }
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#3B2318] bg-[#3B2318] text-[#FFFDF9]"
                          : "border-[#DFD2C5] bg-[#FAF6F0]/60 text-[#5C4033] hover:bg-[#F3ECE2]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="order-instructions"
                className="block text-xs font-semibold text-[#3B2318]"
              >
                Additional Instructions (Optional)
              </label>
              <textarea
                id="order-instructions"
                rows={3}
                value={formValues.additionalInstructions}
                onChange={(e) =>
                  setFormValues((prev) => ({
                    ...prev,
                    additionalInstructions: e.target.value,
                  }))
                }
                placeholder="Message on the cake, heart shape/doll/photo print requests, or delivery notes..."
                className="mt-1.5 w-full rounded-xl border border-[#DFD2C5] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#3B2318] placeholder:text-[#A38A7B] focus:border-[#3B2318] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>
          </div>

          <p className="rounded-2xl border border-[#EFE5DA] bg-[#FAF6F0] px-4 py-3 text-xs leading-relaxed text-[#694C3D]">
            Submitting sends your enquiry details to WhatsApp. Orders are not
            confirmed automatically—{siteConfig.name} will confirm availability
            and final pricing (including any customisation charges) on WhatsApp.
          </p>

          {submittedNotice && (
            <div
              role="status"
              className="rounded-2xl border border-[#BBD5C6] bg-[#EDF6F0] px-4 py-3 text-xs leading-relaxed text-[#24593E]"
            >
              {submittedNotice}
            </div>
          )}

          <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-[#DFD2C5] bg-[#FFFDF9] px-5 py-3 text-sm font-medium text-[#5C4033] transition-colors hover:bg-[#F3ECE2]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2E6F4E] px-6 py-3 text-sm font-medium text-[#FFFDF9] shadow-xs transition-colors hover:bg-[#24593E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send Enquiry on WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
