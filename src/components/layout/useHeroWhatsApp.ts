"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * True while a page's own primary WhatsApp button (marked `data-hero-wa`) is on
 * screen. The header button and the mobile bar hide meanwhile, so a visitor
 * never sees the same WhatsApp action twice at once.
 */
export function useHeroWhatsAppVisible() {
  const pathname = usePathname();
  // Start hidden so the bar doesn't flash in before the hero is measured.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-hero-wa]"));
    // No hero button on this page: watch <main> only to get one async callback that reports "not visible".
    const noHero = els.length === 0;
    const targets = noHero ? [document.getElementById("main") ?? document.body] : els;
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        if (noHero) {
          setVisible(false);
          io.disconnect();
          return;
        }
        entries.forEach((e) => seen.set(e.target, e.isIntersecting));
        setVisible([...seen.values()].some(Boolean));
      },
      { rootMargin: "-72px 0px 0px 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return visible;
}
