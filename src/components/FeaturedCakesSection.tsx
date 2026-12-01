"use client";

import { useMemo } from "react";
import { ProductCard } from "@/components/ProductCard";
import { cakeCategories } from "@/data/categories";
import { products } from "@/data/products";
import type { CategoryId, Product } from "@/types/bakery";

interface FeaturedCakesSectionProps {
  selectedCategory: CategoryId | "all";
  onSelectCategory: (category: CategoryId | "all") => void;
  onOrderProduct: (product: Product) => void;
}

export function FeaturedCakesSection({
  selectedCategory,
  onSelectCategory,
  onOrderProduct,
}: FeaturedCakesSectionProps) {
  const categoryMap = useMemo(() => {
    return new Map(cakeCategories.map((cat) => [cat.id, cat.name]));
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") {
      return products.filter((product) => product.featured);
    }
    return products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="cakes"
      aria-labelledby="featured-cakes-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8D584F] uppercase">
            OUR SIGNATURE MENU
          </p>
          <h2
            id="featured-cakes-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3B2318] sm:text-4xl"
          >
            Featured Cakes &amp; Sweet Creations
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#694C3D]">
            Explore our favourite 100% eggless celebration cakes. Choose your
            favourite design, pick a flavour, and send your enquiry directly on
            WhatsApp.
          </p>
        </div>

        <p className="rounded-2xl border border-[#E7DBD0] bg-[#FFFDF9] px-4 py-2.5 text-xs text-[#6B4F40]">
          100% eggless · Baked fresh to order · Pricing confirmed on WhatsApp
        </p>
      </div>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter cakes by category"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => onSelectCategory("all")}
          className={`min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318] sm:text-sm ${
            selectedCategory === "all"
              ? "bg-[#3B2318] text-[#FFFDF9] shadow-xs"
              : "border border-[#E7DBD0] bg-[#FFFDF9] text-[#5C4033] hover:bg-[#F3ECE2]"
          }`}
        >
          Featured All
        </button>

        {cakeCategories.map((category) => {
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(category.id)}
              className={`min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318] sm:text-sm ${
                active
                  ? "bg-[#3B2318] text-[#FFFDF9] shadow-xs"
                  : "border border-[#E7DBD0] bg-[#FFFDF9] text-[#5C4033] hover:bg-[#F3ECE2]"
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryLabel={categoryMap.get(product.category)}
              onOrderClick={onOrderProduct}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-[#E7DBD0] bg-[#FFFDF9] p-10 text-center">
          <p className="font-serif text-2xl font-medium text-[#3B2318]">
            No cakes listed in this category yet.
          </p>
          <p className="mt-2 text-sm text-[#694C3D]">
            Have something specific in mind? Request a custom creation below or
            view all featured cakes.
          </p>
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className="mt-5 cursor-pointer rounded-full bg-[#3B2318] px-6 py-2.5 text-sm font-medium text-[#FFFDF9]"
          >
            Show All Featured Cakes
          </button>
        </div>
      )}
    </section>
  );
}
