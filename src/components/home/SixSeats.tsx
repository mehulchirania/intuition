"use client";

import { useEffect, useRef, useState } from "react";

/** Top-down table with six seats that light up one by one when scrolled into view. */
const seats = [
  { x: 95, y: 38 },
  { x: 185, y: 38 },
  { x: 275, y: 38 },
  { x: 95, y: 202 },
  { x: 185, y: 202 },
  { x: 275, y: 202 },
];

export function SixSeats() {
  const ref = useRef<SVGSVGElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 420 240"
      role="img"
      aria-label="A table with six seats around it and one teacher's seat at the end: a maximum of six students per batch"
      className="h-auto w-full"
    >
      <rect x="40" y="76" width="300" height="88" rx="14" className="fill-white/[0.06] stroke-white/25" strokeWidth="1.5" />
      <text x="190" y="126" textAnchor="middle" className="fill-paper/60 font-hand text-[22px]">
        one table, one focus
      </text>
      {seats.map((s, i) => (
        <g key={i}>
          <circle
            cx={s.x}
            cy={s.y}
            r="26"
            className={`motion-reduce:transition-none transition-[fill,stroke] duration-500 ${lit ? "fill-amber stroke-amber" : "fill-white/5 stroke-white/30"}`}
            strokeWidth="1.5"
            style={{ transitionDelay: lit ? `${i * 160}ms` : "0ms" }}
          />
          <text
            x={s.x}
            y={s.y + 7}
            textAnchor="middle"
            className={`font-display text-[22px] font-medium transition-[fill] duration-500 motion-reduce:transition-none ${lit ? "fill-ink" : "fill-paper/60"}`}
            style={{ transitionDelay: lit ? `${i * 160}ms` : "0ms" }}
          >
            {i + 1}
          </text>
        </g>
      ))}
      <circle cx="378" cy="120" r="26" className="fill-blue stroke-blue" strokeWidth="1.5" />
      <text x="378" y="125" textAnchor="middle" className="fill-white text-[13px] font-semibold">
        Sir
      </text>
    </svg>
  );
}
