import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  /** Sizing preset for header vs footer placement */
  variant?: "header" | "footer";
}

export function BrandLogo({ variant = "header" }: BrandLogoProps) {
  const isFooter = variant === "footer";

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <span
        className={`relative shrink-0 ${
          isFooter
            ? "h-16 w-[68px]"
            : "h-10 w-[42px] sm:h-12 sm:w-[50px]"
        }`}
      >
        <Image
          src="/images/tvishas-flavour-logo.png"
          alt={`${siteConfig.name} logo`}
          fill
          priority={!isFooter}
          sizes={isFooter ? "68px" : "50px"}
          className="object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-serif font-semibold tracking-tight text-[#3B2318] ${
            isFooter ? "text-2xl" : "text-base sm:text-xl md:text-2xl"
          }`}
        >
          {siteConfig.name}
        </span>
        <span
          className={`mt-0.5 font-medium tracking-[0.18em] text-[#6B4F40] uppercase ${
            isFooter ? "block text-[10px]" : "hidden text-[10px] sm:block"
          }`}
        >
          Homemade Cakes
        </span>
      </span>
    </span>
  );
}
