"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";

export type HeroSlide = {
  src: string;
  alt: string;
  /** CSS object-position, chosen per photo so faces stay in frame. */
  position: string;
  caption: string;
};

const INTERVAL_MS = 6000;
const SWIPE_PX = 50;

/**
 * Home hero: copy on solid ink, the classroom photo shown at full colour as a
 * printed photo with a handwritten caption on its border. Thumbnails below
 * work as the controls. Auto-advances slowly; pauses on hover/focus, stops for
 * good after any manual change, never moves under reduced motion.
 */
export function HeroCarousel({ slides, children }: { slides: HeroSlide[]; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true); // assume reduced until we know, so nothing moves early
  const [stopped, setStopped] = useState(false);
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

  return (
    <section className="relative overflow-hidden bg-ink bg-grid-dark text-paper">
      <div className="container-x relative grid items-center gap-10 pb-16 pt-28 md:pb-20 md:pt-36 lg:grid-cols-12 lg:gap-12 lg:pb-24">
        <div className="lg:col-span-5">{children}</div>

        <div
          className="relative lg:col-span-7"
          aria-roledescription="carousel"
          aria-label="Photos from inside inTuition"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
          }}
        >
          {/* the bulb's glow, lighting the photo from behind */}
          <div aria-hidden className="animate-glow pointer-events-none absolute -inset-10 rounded-full bg-amber/20 blur-3xl" />

          <figure className="relative rounded-md bg-paper p-2.5 pb-0 shadow-2xl shadow-black/40 sm:p-3 sm:pb-0 lg:rotate-[-1.5deg]">
            <div
              className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-sm bg-ink"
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
              {slides.map((s, i) => (
                <Image
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1280px) 46rem, (min-width: 1024px) 56vw, 100vw"
                  priority={i === 0}
                  aria-hidden={i !== index}
                  style={{ objectPosition: s.position }}
                  className={clsx(
                    "object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none",
                    i === index ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
            <figcaption className="flex min-h-12 items-center px-1 font-hand text-2xl leading-none text-ink sm:min-h-14 sm:text-3xl" aria-live={stopped ? "polite" : "off"}>
              {slides[index].caption}
            </figcaption>
          </figure>

          <div className="relative mt-5 grid grid-cols-5 gap-2 sm:mt-6 sm:gap-3 lg:ml-auto lg:max-w-md">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show photo ${i + 1} of ${count}: ${s.caption}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                className={clsx(
                  "relative aspect-[4/3] min-h-11 overflow-hidden rounded-md ring-2 ring-offset-2 ring-offset-ink transition",
                  i === index ? "ring-amber" : "ring-transparent opacity-60 hover:opacity-100",
                )}
              >
                <Image src={s.src} alt="" fill sizes="96px" style={{ objectPosition: s.position }} className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
