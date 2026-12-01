import Image from "next/image";
import type {
  ImageAspectRatio,
  ImageFitMode,
  ImageFocalPosition,
} from "@/types/bakery";

interface CakeImageProps {
  src: string;
  alt: string;
  sizes: string;
  aspectRatio?: ImageAspectRatio;
  fit?: ImageFitMode;
  position?: ImageFocalPosition;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

const ASPECT_CLASSES: Record<ImageAspectRatio, string> = {
  "4/5": "aspect-[4/5]",
  "9/10": "aspect-[9/10]",
  "1/1": "aspect-square",
  "4/3": "aspect-[4/3]",
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
};

const FIT_CLASSES: Record<ImageFitMode, string> = {
  contain: "object-contain",
  cover: "object-cover",
};

const POSITION_CLASSES: Record<ImageFocalPosition, string> = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
  "hero-upper": "object-[50%_42%]",
};

/**
 * Reusable responsive cake image container.
 * Enforces deterministic aspect ratios (preventing CLS), warm bakery backdrop
 * harmony, and configurable object-fit / focal position per placement.
 */
export function CakeImage({
  src,
  alt,
  sizes,
  aspectRatio = "4/5",
  fit = "contain",
  position = "center",
  priority = false,
  className = "",
  imageClassName = "",
}: CakeImageProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#EFE6DA]/80 ${ASPECT_CLASSES[aspectRatio]} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`${FIT_CLASSES[fit]} ${POSITION_CLASSES[position]} transition-transform duration-500 ${imageClassName}`}
      />
    </div>
  );
}
