import { ArrowRight, MessageCircle } from "lucide-react";
import { CakeImage } from "@/components/CakeImage";
import { siteConfig } from "@/config/site";

interface HeroSectionProps {
  onOpenOrderModal: () => void;
}

export function HeroSection({ onOpenOrderModal }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E7DBD0]/70 bg-[#FAF6F0]"
    >
      {/* Subtle decorative warm blush aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#EBC8C3]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-[#EADBC8]/35 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left copy */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#E7D4CC] bg-[#FFFDF9] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#6B4F40] uppercase shadow-2xs">
              WELCOME TO TVISHA&apos;S FLAVOUR
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6D8C7] bg-[#F1F7F1] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#24593E]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#24593E]"
              />
              100% Eggless Cakes
            </span>
          </div>

          <h1 className="mt-5 font-serif text-3xl leading-[1.1] font-semibold tracking-tight text-[#3B2318] sm:text-5xl lg:text-[3.4rem]">
            Every Celebration Deserves a Little More Flavour.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4033] sm:mt-5 sm:text-lg">
            Freshly baked 100% eggless cakes, thoughtfully handcrafted for
            birthdays, celebrations, and all the little moments worth
            remembering.
          </p>

          <p className="mt-4 font-serif text-lg italic text-[#8D584F] sm:text-xl">
            &ldquo;{siteConfig.tagline}&rdquo;
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#cakes"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#3B2318] px-7 py-3 text-sm font-medium text-[#FFFDF9] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#523223] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318]"
            >
              Explore Our Cakes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenOrderModal}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#2E6F4E] bg-[#FFFDF9] px-7 py-3 text-sm font-medium text-[#2E6F4E] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-[#2E6F4E] hover:text-[#FFFDF9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F4E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </button>
          </div>
        </div>

        {/* Right hero editorial photo */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <CakeImage
              src="/images/hero-tvishas-flavour.jpg"
              alt="Tvisha's Flavour baker finishing a two-tier pink and ivory floral cake with gold pearls in a warm homemade kitchen studio"
              aspectRatio="16/9"
              fit="contain"
              position="center"
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="rounded-[2rem] border border-[#E7DBD0] shadow-[0_20px_50px_rgba(59,35,24,0.09)]"
              imageClassName="duration-700 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
