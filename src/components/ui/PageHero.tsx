import type { ReactNode } from "react";

/** Dark hero band for inner pages. */
export function PageHero({ note, title, intro, children }: { note?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink bg-grid-dark pb-16 pt-32 text-paper md:pb-20 md:pt-40">
      <div aria-hidden className="animate-glow pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-amber/25 blur-3xl" />
      <div className="container-x relative">
        {note && <p className="font-hand text-2xl text-amber">{note}</p>}
        <h1 className="mt-2 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.025em] text-balance">
          {title}
        </h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/70 text-pretty">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
