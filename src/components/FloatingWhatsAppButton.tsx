"use client";

import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppButtonProps {
  onClick: () => void;
}

export function FloatingWhatsAppButton({
  onClick,
}: FloatingWhatsAppButtonProps) {
  return (
    <div className="fixed right-4 bottom-4 z-30 md:hidden">
      <button
        type="button"
        onClick={onClick}
        aria-label="Order a cake on WhatsApp"
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#2E6F4E] px-4 py-3 text-xs font-semibold text-[#FFFDF9] shadow-[0_10px_25px_rgba(36,89,62,0.35)] transition-transform active:scale-95"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Order on WhatsApp</span>
      </button>
    </div>
  );
}
