"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

export type HeroSlide = {
  src: string;
  alt: string;
  /** CSS object-position, chosen per photo so faces stay in frame. */
  position: string;
  caption?: string;
};

const INTERVAL_MS = 6000;
const SWIPE_PX = 50;

export function HeroCarousel({ slides, children }: { slides: HeroSlide[]; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true); // assume reduced until we know, so nothing moves early
  const [stopped, setStopped] = useState(false); // user navigated by hand
  const startX = useRef<number | null>(null);
  const count = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced || stopped) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, reduced, stopped, count]);

  const go = useCallback(
    (next: number) => {
      setStopped(true);
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const active = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Photos from inside inTuition"
      className="relative flex min-h-[88svh] touch-pan-y flex-col justify-end overflow-hidden bg-ink text-paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) >= SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
      }}
      onPointerCancel={() => {
        startX.current = null;
      }}
    >
      <div className="absolute inset-0" aria-live={stopped || paused ? "polite" : "off"}>
        {slides.map((s, i) => (
          <div
            key={s.src}
            aria-hidden={i !== index}
            className={clsx(
              "absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="100vw"
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              style={{ objectPosition: s.position }}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* readability: heavy at the bottom-left where the text sits */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/30" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" />

      <div className="container-x relative pb-28 pt-32 md:pb-32 md:pt-40">{children}</div>

      <div className="container-x absolute inset-x-0 bottom-5 flex items-center justify-between gap-4 md:bottom-8">
        <p className="font-hand text-xl text-paper/80 md:text-2xl" aria-hidden>
          {active.caption}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(index - 1)}
            className="hidden size-11 place-items-center rounded-full border border-white/30 sm:grid bg-ink/40 text-paper transition-colors hover:bg-ink/70"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <div className="flex items-center">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                className="grid size-11 place-items-center"
              >
                <span
                  className={clsx(
                    "block h-2 rounded-full transition-all",
                    i === index ? "w-6 bg-amber" : "w-2 bg-paper/50",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(index + 1)}
            className="hidden size-11 place-items-center rounded-full border border-white/30 sm:grid bg-ink/40 text-paper transition-colors hover:bg-ink/70"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
