import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { classes, programs, subjects } from "@/lib/content";

export function Programs() {
  const [boards, ...rest] = programs;
  return (
    <section className="bg-cream py-20 md:py-28" aria-labelledby="programs-heading">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            note="What we teach"
            title={<span id="programs-heading">Four ways to <em>learn</em> with us.</span>}
            intro={`${classes[0]} to ${classes[4]}, in small batches.`}
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Reveal className="md:col-span-3">
            <Link
              href={`/programs#${boards.slug}`}
              className="group flex h-full min-h-64 flex-col justify-between rounded-[var(--radius-card)] bg-ink bg-grid-dark p-7 text-paper transition-colors hover:bg-navy md:p-10"
            >
              <div>
                <p className="font-hand text-2xl text-amber">{boards.kicker}</p>
                <h3 className="mt-1 font-display text-4xl font-medium tracking-[-0.02em] md:text-5xl">{boards.title}</h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-paper/75">{boards.summary}</p>
              </div>
              <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
                <ul className="flex flex-wrap gap-2">
                  {boards.boards.map((b) => (
                    <li key={b} className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm">{b}</li>
                  ))}
                </ul>
                <span className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-amber">
                  See school boards <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {rest.map((pr, i) => (
            <Reveal key={pr.slug} delay={(i + 1) * 80}>
              <Link
                href={`/programs#${pr.slug}`}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-paper p-6 transition-colors hover:border-ink"
              >
                <p className="font-hand text-xl leading-none text-amber-deep">{pr.kicker}</p>
                <h3 className="mt-1 font-display text-3xl font-medium tracking-[-0.02em]">{pr.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{pr.subjects.join(", ")}</p>
                <span className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink">
                  Learn more <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="max-w-3xl text-lg leading-relaxed">
            <span className="font-semibold">Subjects:</span> {subjects.map((s) => s.name).join(", ")}. <span className="font-semibold">Classes:</span> 8, 9, 10, 11 and 12.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
