"use client";

import clsx from "clsx";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { telLink, whatsappLink } from "@/lib/content";
import { useHeroWhatsAppVisible } from "./useHeroWhatsApp";

/**
 * Mobile-only bottom bar with Call + WhatsApp (thumb reach). It slides in once the
 * page's own hero WhatsApp button has scrolled away. On desktop the sticky header
 * carries the WhatsApp button instead.
 */
export function ContactDock() {
  const heroVisible = useHeroWhatsAppVisible();
  return (
    <div
      aria-hidden={heroVisible || undefined}
      inert={heroVisible || undefined}
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-paper/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 md:hidden",
        heroVisible && "translate-y-full",
      )}
    >
      <a href={telLink} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/15 text-[15px] font-semibold text-ink">
        <Phone className="size-[18px]" /> Call
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp text-[15px] font-semibold text-ink"
      >
        <WhatsAppIcon className="size-[18px]" /> WhatsApp
      </a>
    </div>
  );
}
