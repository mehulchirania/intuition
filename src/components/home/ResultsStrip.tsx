import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { competitiveResults, headliners } from "@/lib/content";

const byName = (n: string) => competitiveResults.find((r) => r.name === n)!;
const top = (n: string) => headliners.find((h) => h.name === n)!;

const items = [
  { big: "99.57", cap: "Percentile, JEE Mains", name: "Arham Shah", photo: byName("Arham Shah").photo },
  { big: "99.31", cap: "Percentile, JEE Mains", name: "Atharv Bhagwat", photo: byName("Atharv Bhagwat").photo },
  { big: "525", cap: "Marks, NEET 2024", name: "Om Shewale", photo: byName("Om Shewale").photo },
  { big: "49/50", cap: "Checkpoint", name: "Shaurya Dey", photo: top("Shaurya Dey").photo },
  { big: "6/7", cap: "IBDP", name: "Rishona Hegde", photo: top("Rishona Hegde").photo },
];

export function ResultsStrip() {
  return (
    <section className="border-b border-line bg-cream py-14 md:py-20" aria-labelledby="results-heading">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="font-hand text-2xl text-blue">Real students, real scores</p>
            <h2 id="results-heading" className="mt-1 font-display text-3xl font-medium tracking-[-0.02em] md:text-4xl">
              The <em>proof</em> is in the marks.
            </h2>
          </Reveal>
          <Link href="/results" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4 hover:text-blue">
            See all results <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5 lg:gap-x-0">
          {items.map((it, i) => (
            <li key={it.name} className={`${i === 4 ? "col-span-2 lg:col-span-1" : ""} ${i > 0 ? "lg:border-l lg:border-ink/15" : ""}`}>
              <Reveal delay={i * 70} className="h-full lg:px-6 lg:pl-6">
                <p className="font-display text-5xl font-medium leading-none tracking-[-0.03em] text-ink md:text-6xl">
                  <span className="mark">{it.big}</span>
                </p>
                <p className="mt-3 text-[15px] leading-snug text-muted">{it.cap}</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <Image src={it.photo} alt={`Portrait of ${it.name}`} width={80} height={80} sizes="40px" className="size-10 rounded-full object-cover object-top" />
                  <span className="font-semibold leading-tight">{it.name}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
