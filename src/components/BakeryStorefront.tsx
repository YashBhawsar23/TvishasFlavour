"use client";

import { useState } from "react";
import { AboutSection } from "@/components/AboutSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { ContactSection } from "@/components/ContactSection";
import { CustomCakeSection } from "@/components/CustomCakeSection";
import { FeaturedCakesSection } from "@/components/FeaturedCakesSection";
import { FlavourMenuSection } from "@/components/FlavourMenuSection";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { InstagramGallerySection } from "@/components/InstagramGallerySection";
import { Navbar } from "@/components/Navbar";
import { ProductOrderModal } from "@/components/ProductOrderModal";
import { ReviewsSection } from "@/components/ReviewsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import type { CategoryId, Product } from "@/types/bakery";

export function BakeryStorefront() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">(
    "all"
  );
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedFlavour, setSelectedFlavour] = useState<string | null>(null);

  const handleOpenGeneralOrder = () => {
    setSelectedProduct(null);
    setSelectedFlavour(null);
    setOrderModalOpen(true);
  };

  const handleOrderProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedFlavour(null);
    setOrderModalOpen(true);
  };

  const handleSelectMenuFlavour = (flavourName: string) => {
    setSelectedProduct(null);
    setSelectedFlavour(flavourName);
    setOrderModalOpen(true);
  };

  const handleCloseModal = () => {
    setOrderModalOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#3B2318]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#3B2318] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FFFDF9]"
      >
        Skip to main content
      </a>

      <Navbar onOpenOrderModal={handleOpenGeneralOrder} />

      <main id="main-content" className="flex-1">
        <HeroSection onOpenOrderModal={handleOpenGeneralOrder} />

        <FeaturedCakesSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOrderProduct={handleOrderProduct}
        />

        <CategoriesSection onSelectCategory={setSelectedCategory} />

        <FlavourMenuSection onSelectFlavour={handleSelectMenuFlavour} />

        <CustomCakeSection />

        <WhyChooseSection />

        <ReviewsSection />

        <InstagramGallerySection />

        <AboutSection />

        <ContactSection />
      </main>

      <Footer />

      <FloatingWhatsAppButton onClick={handleOpenGeneralOrder} />

      {orderModalOpen && (
        <ProductOrderModal
          key={`${selectedProduct?.id ?? "general"}-${selectedFlavour ?? "default"}`}
          isOpen={orderModalOpen}
          initialProduct={selectedProduct}
          initialFlavour={selectedFlavour}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
