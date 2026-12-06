import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content";
import { SixSeats } from "./SixSeats";

const points = [
  { stat: `Max ${site.maxBatchSize}`, text: "students in a batch, so every doubt gets cleared" },
  { stat: "Every 2 weeks", text: "a test, so you always know where your child stands" },
  { stat: "Extra hours", text: "of practice for anyone who wants more help" },
  { stat: "Personal", text: "attention, tuned to how each child learns" },
];

/** Home teaser for the About page: the six-seat idea in one glance. */
export function HowWeTeach() {
  return (
    <section className="bg-paper bg-grid py-20 md:py-28" aria-labelledby="how-heading">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 rounded-[var(--radius-card)] bg-ink bg-grid-dark p-6 md:p-9 lg:order-1">
          <div className="mx-auto max-w-md">
            <SixSeats />
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="font-hand text-2xl text-blue">How we teach</p>
            <h2 id="how-heading" className="mt-2 font-display text-[clamp(2.2rem,5vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.025em] text-balance">
              The <em>six-seat</em> classroom.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">
              Never more than {site.maxBatchSize} students in a batch. That one rule shapes everything else we do.
            </p>
          </Reveal>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {points.map((p, i) => (
              <Reveal as="li" key={p.stat} delay={i * 60} className="flex items-baseline gap-4 py-4">
                <span className="w-32 shrink-0 font-display text-xl font-medium text-amber-deep">{p.stat}</span>
                <span className="text-[17px] leading-snug text-ink">{p.text}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={240}>
            <Link
              href="/about"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-paper transition-colors hover:bg-navy"
            >
              Our approach and founder <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
