import type { ReactNode } from "react";

const angles = [18, 40, 62, 84, 106, 128, 150];

/** Photo in a circle, wrapped in a ring and a simple laurel made of leaves. Pure SVG. */
export function Laurel({ children }: { children: ReactNode }) {
  const leaves = [-1, 1].flatMap((s) =>
    angles.map((a, i) => {
      const r = (a * Math.PI) / 180;
      const x = 100 + s * 86 * Math.sin(r);
      const y = 100 + 86 * Math.cos(r);
      const rot = (Math.atan2(s * Math.cos(r), Math.sin(r)) * 180) / Math.PI + s * -28;
      return { key: `${s}-${a}`, x, y, rot, fill: i % 2 === 0 ? "var(--color-navy)" : "var(--color-amber)" };
    }),
  );
  return (
    <div className="relative mx-auto aspect-square w-48">
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 size-full">
        <circle cx="100" cy="100" r="70" fill="none" stroke="var(--color-amber)" strokeWidth="3" />
        {leaves.map((l) => (
          <ellipse key={l.key} cx="0" cy="0" rx="5" ry="12" fill={l.fill} transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`} />
        ))}
      </svg>
      <div className="absolute inset-[17%] overflow-hidden rounded-full bg-cream">{children}</div>
    </div>
  );
}
