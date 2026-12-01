import { ExternalLink } from "lucide-react";
import { CakeImage } from "@/components/CakeImage";
import { InstagramIcon } from "@/components/InstagramIcon";
import { siteConfig } from "@/config/site";
import { instagramGallery } from "@/data/bakery";

export function InstagramGallerySection() {
  return (
    <section
      aria-labelledby="instagram-gallery-heading"
      className="border-y border-[#E7DBD0]/80 bg-[#F4ECE2]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8D584F] uppercase">
              FRESH FROM OUR FEED
            </p>
            <h2
              id="instagram-gallery-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3B2318] sm:text-4xl"
            >
              Follow {siteConfig.name} on Instagram
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C4033]">
              See our latest custom celebration cakes, seasonal flavours, and
              behind-the-scenes baking moments shared on{" "}
              <span className="font-medium text-[#3B2318]">
                {siteConfig.instagramHandle}
              </span>
              .
            </p>
          </div>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#3B2318] bg-[#FFFDF9] px-6 py-3 text-sm font-medium text-[#3B2318] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-[#3B2318] hover:text-[#FFFDF9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318]"
          >
            <InstagramIcon className="h-4 w-4" />
            Follow {siteConfig.name} on Instagram
            <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {instagramGallery.map((item) => (
            <a
              key={item.id}
              href={item.postUrl ?? siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title} — view on ${siteConfig.name} Instagram`}
              className="group relative overflow-hidden rounded-2xl border border-[#E7DBD0] bg-[#EFE6DA]/80 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318]"
            >
              <CakeImage
                src={item.image}
                alt={item.imageAlt}
                aspectRatio={item.imagePresentation?.aspectRatio ?? "1/1"}
                fit={item.imagePresentation?.fit ?? "contain"}
                position={item.imagePresentation?.position ?? "center"}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                imageClassName="group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#3B2318]/80 via-[#3B2318]/15 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-xs leading-snug font-medium text-[#FFFDF9]">
                  {item.caption}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
