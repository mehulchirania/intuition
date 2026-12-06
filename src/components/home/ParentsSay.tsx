import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { parentTestimonials } from "@/lib/content";

function Stars() {
  return (
    <div aria-hidden className="flex gap-0.5 text-amber">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-5 fill-amber" />
      ))}
    </div>
  );
}

export function ParentsSay() {
  const pick = (n: string) => parentTestimonials.find((t) => t.name === n)!;
  const featured = pick("Simran Mittal");
  const small = [pick("Mariya Kapasi"), pick("Neha Jain")];

  return (
    <section className="bg-paper py-20 md:py-28" aria-labelledby="parents-heading">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Reveal>
            <p className="font-hand text-2xl text-blue">In their words</p>
            <h2 id="parents-heading" className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em]">
              What <em>parents</em> say.
            </h2>
          </Reveal>
          <Link href="/results#parents" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-amber decoration-2 underline-offset-4 hover:text-blue">
            Read more from parents <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <figure className="flex h-full flex-col rounded-[var(--radius-card)] bg-ink bg-grid-dark p-7 text-paper md:p-10">
              <Stars />
              <blockquote className="mt-5 font-display text-xl font-normal leading-snug md:text-2xl">
                {featured.quote}
              </blockquote>
              <figcaption className="mt-6">
                <span className="font-semibold">{featured.name}</span>
                <span className="block text-paper/70">{featured.relation}</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-5">
            {small.map((t, i) => (
              <Reveal key={t.name} delay={(i + 1) * 90}>
                <figure className="h-full rounded-[var(--radius-card)] border border-line bg-white p-6">
                  <Stars />
                  <blockquote className="mt-3 leading-relaxed">{t.quote}</blockquote>
                  <figcaption className="mt-4 text-[15px]">
                    <span className="font-semibold">{t.name}</span>
                    <span className="block text-muted">{t.relation}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
