import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { pillars, site } from "@/lib/content";
import { SixSeats } from "./SixSeats";

const p = (title: string) => pillars.find((x) => x.title === title)!;

export function Classroom() {
  const size = p("Limited class size");
  const personal = p("Personalized attention");
  const rest = [
    { pillar: p("Bi-weekly assessments"), pos: "object-[50%_22%]", ratio: "aspect-[4/3]" },
    { pillar: p("Extended practice hours"), pos: "object-[50%_62%]", ratio: "aspect-[4/3]" },
    { pillar: p("Positive reinforcement"), pos: "object-[50%_50%]", ratio: "aspect-[4/3]" },
  ];

  return (
    <section className="bg-paper bg-grid py-20 md:py-28" aria-labelledby="classroom-heading">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="font-hand text-2xl text-blue">How we teach</p>
          <h2 id="classroom-heading" className="mt-2 font-display text-[clamp(2.2rem,5vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.025em] text-balance">
            The <em>six-seat</em> classroom.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">
            Never more than {site.maxBatchSize} students in a batch. That one rule shapes everything else we do.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="rounded-[var(--radius-card)] bg-ink bg-grid-dark p-6 text-paper md:p-9 lg:col-span-7">
            <div className="max-w-md mx-auto lg:mx-0 lg:max-w-none">
              <SixSeats />
            </div>
            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-display text-5xl font-medium leading-none text-amber">{size.stat}</p>
              <h3 className="font-display text-2xl font-medium">{size.title}</h3>
            </div>
            <p className="mt-3 max-w-xl leading-relaxed text-paper/75">{size.body}</p>
          </Reveal>

          <Reveal delay={100} className="group relative min-h-[22rem] overflow-hidden rounded-[var(--radius-card)] lg:col-span-5">
            <Image
              src={personal.image}
              alt="Shubham sir sitting beside a student, guiding him through a problem"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[60%_35%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/95 via-ink/80 to-transparent p-6 pt-20 text-paper">
              <p className="font-hand text-2xl text-amber">{personal.stat}</p>
              <h3 className="font-display text-2xl font-medium">{personal.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-paper/85">{personal.body}</p>
            </div>
          </Reveal>
        </div>

        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {rest.map(({ pillar, pos, ratio }, i) => (
            <li key={pillar.title}>
              <Reveal delay={i * 90}>
                <div className={`relative overflow-hidden rounded-[var(--radius-card)] ${ratio}`}>
                  <Image
                    src={pillar.image}
                    alt={`${pillar.title}: students at work in the inTuition classroom`}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className={`object-cover ${pos}`}
                  />
                </div>
                <p className="mt-4 font-hand text-2xl leading-none text-amber-deep">{pillar.stat}</p>
                <h3 className="mt-1 font-display text-2xl font-medium">{pillar.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{pillar.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
