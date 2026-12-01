import { Check } from "lucide-react";
import { CakeImage } from "@/components/CakeImage";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/data/bakery";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Image Column */}
        <div className="lg:col-span-5">
          <CakeImage
            src={aboutContent.image}
            alt={aboutContent.imageAlt}
            aspectRatio="9/10"
            fit="contain"
            position="center"
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="rounded-[2rem] border border-[#E7DBD0] shadow-[0_18px_45px_rgba(59,35,24,0.08)]"
          />
        </div>

        {/* Story Column */}
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8D584F] uppercase">
            {aboutContent.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-[#3B2318] sm:text-4xl"
          >
            {aboutContent.headline}
          </h2>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5C4033]">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {aboutContent.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center gap-2.5 rounded-2xl border border-[#E7DBD0] bg-[#FFFDF9] px-3.5 py-3 text-xs font-medium text-[#3B2318]"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F7EAE8] text-[#8D584F]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 font-serif text-lg italic text-[#8D584F]">
            — {siteConfig.name} · &ldquo;{siteConfig.tagline}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
