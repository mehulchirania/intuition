import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { competitiveResults, headliners } from "@/lib/content";

const byName = (n: string) => competitiveResults.find((r) => r.name === n)!;
const top = (n: string) => headliners.find((h) => h.name === n)!;

const featured = byName("Arham Shah");
const total = competitiveResults.length + headliners.length;

const more = [
  { big: byName("Atharv Bhagwat").score, cap: byName("Atharv Bhagwat").exam, name: "Atharv Bhagwat", photo: byName("Atharv Bhagwat").photo, pos: "object-[50%_32%]" },
  { big: byName("Om Shewale").score, cap: byName("Om Shewale").exam, name: "Om Shewale", photo: byName("Om Shewale").photo, pos: "object-top" },
  { big: top("Rishona Hegde").result.replace(" / ", "/"), cap: "IBDP", name: "Rishona Hegde", photo: top("Rishona Hegde").photo, pos: "object-top" },
];

export function ResultsStrip() {
  return (
    <section className="border-b border-line bg-cream py-20 md:py-28" aria-labelledby="results-heading">
      <div className="container-x">
        <Reveal>
          <p className="font-hand text-2xl text-blue">Real students, real scores</p>
          <h2 id="results-heading" className="mt-1 font-display text-3xl font-medium tracking-[-0.02em] md:text-5xl">
            The <em>proof</em> is in the marks.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <Link
              href="/results"
              className="group grid h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-white sm:grid-cols-2"
            >
              <div className="relative aspect-square bg-paper sm:aspect-auto sm:min-h-96">
                <Image
                  src={featured.photo}
                  alt={`Portrait of ${featured.name}`}
                  fill
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 92vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <p className="font-display text-7xl font-medium leading-none tracking-[-0.03em] md:text-8xl">
                  <span className="mark">{featured.score}</span>
                </p>
                <p className="mt-3 text-[17px] text-muted">{featured.exam}</p>
                <p className="mt-5 font-display text-2xl font-medium">{featured.name}</p>
                <p className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-blue">
                  Read what {featured.name.split(" ")[0]} says
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          </Reveal>

          <ul className="grid gap-5 lg:col-span-2">
            {more.map((it, i) => (
              <li key={it.name}>
                <Reveal delay={(i + 1) * 80} className="h-full">
                  <Link href="/results" className="flex h-full items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-4 transition-colors hover:border-ink/30">
                    <Image
                      src={it.photo}
                      alt={`Portrait of ${it.name}`}
                      width={160}
                      height={160}
                      sizes="80px"
                      className={`size-20 shrink-0 rounded-2xl object-cover ${it.pos}`}
                    />
                    <div className="min-w-0">
                      <p className="font-display text-4xl font-medium leading-none tracking-[-0.03em]">{it.big}</p>
                      <p className="mt-1.5 text-[15px] leading-snug text-muted">{it.cap}</p>
                      <p className="mt-1 font-semibold leading-tight">{it.name}</p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Button href="/results" variant="primary" className="w-full sm:w-auto">
            See all {total} results
            <ArrowRight className="size-4" />
          </Button>
          <p className="font-hand text-2xl text-ink/70">JEE, NEET, IGCSE, IBDP and more, with reviews.</p>
        </Reveal>
      </div>
    </section>
  );
}
