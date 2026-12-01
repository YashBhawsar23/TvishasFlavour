import { Award, CakeSlice, Heart, Palette, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whyChooseItems } from "@/data/bakery";
import type { WhyChooseItem } from "@/types/bakery";

const iconMap: Record<WhyChooseItem["icon"], typeof Heart> = {
  cake: CakeSlice,
  sparkles: Sparkles,
  heart: Heart,
  palette: Palette,
  award: Award,
};

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="border-y border-[#E7DBD0]/80 bg-[#F4ECE2]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8D584F] uppercase">
            THE HOME BAKERY PROMISE
          </p>
          <h2
            id="why-choose-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3B2318] sm:text-4xl"
          >
            Why Choose {siteConfig.name}?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#694C3D]">
            Every cake leaves our kitchen with personal attention—crafted for
            taste, warmth, and memorable presentation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {whyChooseItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.id}
                className="flex flex-col rounded-3xl border border-[#E7DBD0] bg-[#FFFDF9] p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7EAE8] text-[#8D584F]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#3B2318]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#694C3D]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
