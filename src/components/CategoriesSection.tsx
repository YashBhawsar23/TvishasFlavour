import { ArrowRight } from "lucide-react";
import { CakeImage } from "@/components/CakeImage";
import { cakeCategories } from "@/data/categories";
import type { CategoryId } from "@/types/bakery";

interface CategoriesSectionProps {
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoriesSection({
  onSelectCategory,
}: CategoriesSectionProps) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-y border-[#E7DBD0]/80 bg-[#F4ECE2]/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8D584F] uppercase">
            EXPLORE BY OCCASION &amp; STYLE
          </p>
          <h2
            id="categories-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3B2318] sm:text-4xl"
          >
            Cakes Crafted for Every Chapter
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C4033]">
            Select a category to browse 100% eggless cakes tailored for
            birthdays, anniversaries, chocolate cravings, and bespoke designs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {cakeCategories.map((category) => (
            <a
              key={category.id}
              href="#cakes"
              onClick={() => onSelectCategory(category.id)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E7DBD0] bg-[#FFFDF9] shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#D7B9B1] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318]"
            >
              <CakeImage
                src={category.image}
                alt={category.imageAlt}
                aspectRatio={category.imagePresentation?.aspectRatio ?? "4/5"}
                fit={category.imagePresentation?.fit ?? "contain"}
                position={category.imagePresentation?.position ?? "center"}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                imageClassName="group-hover:scale-[1.03]"
              />

              <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                <h3 className="font-serif text-lg leading-snug font-semibold text-[#3B2318] sm:text-xl">
                  {category.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5C4033]">
                  {category.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-[#8D584F] transition-colors group-hover:text-[#3B2318]">
                  View cakes
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
