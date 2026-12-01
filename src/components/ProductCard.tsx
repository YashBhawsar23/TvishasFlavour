import { MessageCircle } from "lucide-react";
import { CakeImage } from "@/components/CakeImage";
import { formatStartingPrice } from "@/lib/whatsapp";
import type { Product } from "@/types/bakery";

interface ProductCardProps {
  product: Product;
  categoryLabel?: string;
  onOrderClick: (product: Product) => void;
}

export function ProductCard({
  product,
  categoryLabel,
  onOrderClick,
}: ProductCardProps) {
  const priceText = formatStartingPrice(product.startingPrice);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#E7DBD0] bg-[#FFFDF9] shadow-[0_8px_28px_rgba(59,35,24,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(59,35,24,0.08)]">
      {/* 4:5 portrait container matching studio cake photography with zero clipping */}
      <div className="relative">
        <CakeImage
          src={product.image}
          alt={product.imageAlt}
          aspectRatio={product.imagePresentation?.aspectRatio ?? "4/5"}
          fit={product.imagePresentation?.fit ?? "contain"}
          position={product.imagePresentation?.position ?? "center"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          imageClassName="group-hover:scale-[1.02]"
        />

        <div className="pointer-events-none absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
          {categoryLabel && (
            <span className="rounded-full border border-[#E7DBD0]/70 bg-[#FFFDF9]/92 px-3 py-1 text-[11px] font-medium text-[#3B2318] shadow-2xs backdrop-blur-xs">
              {categoryLabel}
            </span>
          )}
          {!product.available && (
            <span className="rounded-full bg-[#3B2318]/88 px-3 py-1 text-[11px] font-medium text-[#FFFDF9]">
              Currently Unavailable
            </span>
          )}
        </div>
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-xl leading-snug font-semibold text-[#3B2318] sm:text-2xl">
          {product.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#5C4033]">
          {product.description}
        </p>

        {/* Flavours & Sizes */}
        <div className="mt-4 space-y-3 border-t border-[#EFE5DA] pt-4 text-xs">
          {product.flavours.length > 0 && (
            <div>
              <span className="font-semibold tracking-wider text-[#6B4F40] uppercase">
                Flavours
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {product.flavours.map((flavour) => (
                  <span
                    key={flavour}
                    className="rounded-full bg-[#F7EAE8]/80 px-2.5 py-1 text-[11px] font-medium text-[#4A3024]"
                  >
                    {flavour}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.sizes.length > 0 && (
            <div>
              <span className="font-semibold tracking-wider text-[#6B4F40] uppercase">
                Available Sizes
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className="rounded-full border border-[#E7DBD0] bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-medium text-[#4A3024]"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Price & CTA */}
        <div className="mt-auto flex flex-col gap-3 border-t border-[#EFE5DA] pt-4">
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
            {priceText ? (
              <span className="font-semibold text-[#3B2318]">{priceText}</span>
            ) : (
              <>
                <span className="font-medium text-[#6B4F40]">
                  Base flavours from ₹350 (1 lb)
                </span>
                <a
                  href="#menu"
                  className="font-semibold text-[#8D584F] underline decoration-[#D4BEB2] underline-offset-4 hover:text-[#3B2318]"
                >
                  Flavour Menu
                </a>
              </>
            )}
            {product.isPlaceholder && (
              <span className="rounded-md bg-[#F3ECE2] px-2 py-0.5 text-[10px] font-medium text-[#6B4F40]">
                Sample Item
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOrderClick(product)}
            disabled={!product.available}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2E6F4E] px-5 py-3 text-sm font-medium text-[#FFFDF9] shadow-xs transition-all hover:bg-[#24593E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F4E] disabled:cursor-not-allowed disabled:bg-[#CBBFB4] disabled:text-[#FFFDF9]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {product.available ? "Order on WhatsApp" : "Currently Unavailable"}
          </button>
        </div>
      </div>
    </article>
  );
}
