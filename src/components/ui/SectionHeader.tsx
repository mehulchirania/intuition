import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * Eyebrow + display title + optional intro. The eyebrow is a handwritten margin
 * note (Caveat), like a teacher's annotation, not an uppercase tracked label.
 */
export function SectionHeader({
  note,
  title,
  intro,
  align = "left",
  dark = false,
  className,
}: {
  note?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {note && (
        <p className={clsx("font-hand text-2xl leading-none", dark ? "text-amber" : "text-blue")}>{note}</p>
      )}
      <h2
        className={clsx(
          "mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em] text-balance",
          dark ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={clsx("mt-4 text-lg leading-relaxed text-pretty", dark ? "text-paper/70" : "text-muted")}>{intro}</p>
      )}
    </div>
  );
}
