"use client";

import { Info, MessageCircle, Sparkles } from "lucide-react";
import {
  bakeryDetails,
  cakePriceGroups,
  customizationPolicy,
  formatCakePrice,
  type CakePriceGroup,
} from "@/data/menu";

interface FlavourMenuSectionProps {
  onSelectFlavour: (flavourName: string, group: CakePriceGroup) => void;
}

export function FlavourMenuSection({
  onSelectFlavour,
}: FlavourMenuSectionProps) {
  const namedGroups = cakePriceGroups.filter((group) => group.title !== null);
  const additionalGroups = cakePriceGroups.filter(
    (group) => group.title === null
  );

  return (
    <section
      id="menu"
      aria-labelledby="flavour-menu-heading"
      className="border-t border-[#E7DBD0]/80 bg-[#FAF6F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8D584F] uppercase">
              FLAVOURS &amp; APPROXIMATE PRICING · {bakeryDetails.menuDate}
            </p>
            <h2
              id="flavour-menu-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3B2318] sm:text-4xl"
            >
              Our Cake Flavour Menu
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#694C3D]">
              Choose from classic favourites, festive Indian fusion recipes, and
              signature chocolate &amp; berry blends. Tap any flavour below to
              enquire or place an order on WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C4033]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6D8C7] bg-[#F1F7F1] px-3.5 py-1.5 text-[#275A3B]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#275A3B]"
              />
              100% Eggless &amp; Vegetarian
            </span>
            <span className="rounded-full border border-[#E7DBD0] bg-[#FFFDF9] px-3.5 py-1.5 text-[#7A5C4B]">
              Approx. rates for 1 lb &amp; 2 lb cakes
            </span>
          </div>
        </div>

        {/* Named Signature Tiers: Regular, Special, Tvisha's Special */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {namedGroups.map((group) => (
            <MenuTierCard
              key={group.id}
              group={group}
              onSelectFlavour={onSelectFlavour}
            />
          ))}
        </div>

        {/* Additional Flavour & Price Selections */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {additionalGroups.map((group) => (
            <MenuTierCard
              key={group.id}
              group={group}
              compact
              onSelectFlavour={onSelectFlavour}
            />
          ))}
        </div>

        {/* Customization Policy Notice */}
        <div className="mt-8 rounded-3xl border border-[#E6CFC9] bg-[#F7EAE8]/65 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFFDF9] text-[#8D584F] shadow-2xs">
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#3B2318]">
                  Customisation &amp; Design Note
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#5C4033]">
                  {customizationPolicy.message}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {customizationPolicy.applicableTo.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#E6C9C3] bg-[#FFFDF9] px-2.5 py-0.5 text-[11px] font-medium text-[#694C3D]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="#custom-cakes"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#3B2318] px-5 py-2.5 text-xs font-medium text-[#FFFDF9] transition-colors hover:bg-[#523223]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Request Custom Design
            </a>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-[#806354]">
          Prices listed above are approximate base rates ({bakeryDetails.menuDate}{" "}
          menu). Final price is confirmed directly by {bakeryDetails.name} on
          WhatsApp.
        </p>
      </div>
    </section>
  );
}

interface MenuTierCardProps {
  group: CakePriceGroup;
  compact?: boolean;
  onSelectFlavour: (flavourName: string, group: CakePriceGroup) => void;
}

function MenuTierCard({
  group,
  compact = false,
  onSelectFlavour,
}: MenuTierCardProps) {
  const onePoundLabel = formatCakePrice(group.onePound);
  const twoPoundLabel = formatCakePrice(group.twoPound);

  return (
    <div className="flex flex-col rounded-3xl border border-[#E7DBD0] bg-[#FFFDF9] p-5 shadow-[0_6px_24px_rgba(59,35,24,0.04)] sm:p-6">
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE5DA] pb-4">
        <div>
          {group.title ? (
            <h3 className="font-serif text-2xl font-semibold text-[#3B2318]">
              {group.title}
            </h3>
          ) : (
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8D584F] uppercase">
              Special Flavour Selection
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-[#E7DBD0] bg-[#FAF6F0] px-3 py-1 font-medium text-[#3B2318]">
            1 Pound: <strong className="font-semibold">{onePoundLabel}</strong>
          </span>
          <span className="rounded-full border border-[#E7DBD0] bg-[#F7EAE8]/70 px-3 py-1 font-medium text-[#3B2318]">
            2 Pound: <strong className="font-semibold">{twoPoundLabel}</strong>
          </span>
        </div>
      </div>

      {/* Flavour List */}
      <ul
        className={`mt-4 grid gap-2 ${
          compact && group.products.length <= 2
            ? "grid-cols-1"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"
        }`}
      >
        {group.products.map((flavour) => (
          <li key={flavour.id}>
            <button
              type="button"
              onClick={() => onSelectFlavour(flavour.name, group)}
              className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-transparent bg-[#FAF6F0]/75 px-3.5 py-2.5 text-left transition-all hover:border-[#DEC9BE] hover:bg-[#F7EAE8]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318]"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-[#3B2318]">
                <span>{flavour.name}</span>
                {flavour.isNew && (
                  <span className="rounded-full bg-[#B8766E] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#FFFDF9] uppercase">
                    New
                  </span>
                )}
              </span>

              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#2E6F4E] opacity-80 transition-opacity group-hover:opacity-100">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Enquire
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
