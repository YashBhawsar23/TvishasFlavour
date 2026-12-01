"use client";

import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/config/site";

interface NavbarProps {
  onOpenOrderModal: () => void;
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Cakes", href: "#cakes" },
  { label: "Flavour Menu", href: "#menu" },
  { label: "Custom Cakes", href: "#custom-cakes" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenOrderModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleWhatsAppClick = () => {
    setMobileMenuOpen(false);
    onOpenOrderModal();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DBD0]/80 bg-[#FAF6F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          aria-label={`${siteConfig.name} Home`}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B2318]"
        >
          <BrandLogo />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C4033] transition-colors hover:text-[#3B2318] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B2318]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleWhatsAppClick}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#2E6F4E] px-3.5 py-2 text-xs font-medium text-[#FFFDF9] shadow-xs transition-all hover:bg-[#24593E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F4E] sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              Order on WhatsApp
            </span>
            <span className="sm:hidden">Order</span>
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DFD2C5] bg-[#FFFDF9] text-[#3B2318] transition-colors hover:bg-[#F3ECE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2318] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#E7DBD0] bg-[#FFFDF9] px-4 py-4 shadow-sm lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#3B2318] transition-colors hover:bg-[#F3ECE2]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2E6F4E] px-5 py-3 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#24593E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order on WhatsApp
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
