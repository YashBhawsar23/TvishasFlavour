import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  /** Use compact spacing in tight mobile slots */
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DFC7BE] bg-[#F7EAE8] text-[#3B2318] shadow-xs"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 17h14" />
          <path d="M6.5 17v-3.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2V17" />
          <path d="M8.5 11.5V9.2a1.7 1.7 0 0 1 1.7-1.7h3.6a1.7 1.7 0 0 1 1.7 1.7v2.3" />
          <path d="M12 4.5c.8 1 .8 2 0 2.8-.8-.8-.8-1.8 0-2.8Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-serif font-semibold tracking-tight text-[#3B2318] ${
            compact ? "text-lg" : "text-base sm:text-xl md:text-2xl"
          }`}
        >
          {siteConfig.name}
        </span>
        {!compact && (
          <span className="mt-0.5 hidden text-[10px] font-medium tracking-[0.18em] text-[#806354] uppercase sm:block">
            Home Bakery Studio
          </span>
        )}
      </span>
    </span>
  );
}
