"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export type SectionTab = { id: string; label: string };

/**
 * Sticky in-page tabs for long pages. Sits under the fixed header, highlights the
 * section in view, and scrolls horizontally on phones. Links are plain anchors,
 * so it works without JavaScript too.
 */
export function SectionTabs({ tabs, label = "On this page" }: { tabs: SectionTab[]; label?: string }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const barRef = useRef<HTMLDivElement>(null);

  // Anchored jumps must clear the header (5rem) and this bar.
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollPaddingTop;
    root.style.scrollPaddingTop = "9rem";
    return () => {
      root.style.scrollPaddingTop = prev;
    };
  }, []);

  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tabs]);

  // Keep the active tab visible inside the horizontal scroller.
  useEffect(() => {
    const bar = barRef.current;
    const el = bar?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!bar || !el) return;
    const left = el.offsetLeft - bar.clientWidth / 2 + el.clientWidth / 2;
    bar.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={label} className="sticky top-[5rem] z-30 border-b border-line bg-paper/95 backdrop-blur">
      <div
        ref={barRef}
        className="container-x flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((t) => {
          const on = t.id === active;
          return (
            <a
              key={t.id}
              href={`#${t.id}`}
              data-tab={t.id}
              aria-current={on ? "true" : undefined}
              onClick={() => setActive(t.id)}
              className={clsx(
                "inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-[15px] font-semibold whitespace-nowrap transition-colors",
                on ? "bg-ink text-paper" : "text-ink/70 hover:bg-ink/5 hover:text-ink",
              )}
            >
              {t.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
