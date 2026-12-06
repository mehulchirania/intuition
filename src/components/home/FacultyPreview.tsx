import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { combinedExperienceYears, faculty } from "@/lib/content";

export function FacultyPreview() {
  return (
    <section className="bg-cream py-20 md:py-28" aria-labelledby="faculty-heading">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Reveal className="max-w-2xl">
            <p className="font-hand text-2xl text-blue">Meet the teachers</p>
            <h2 id="faculty-heading" className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em] text-balance">
              <span className="mark">{combinedExperienceYears}+ years</span> of teaching between them.
            </h2>
          </Reveal>
          <Link href="/faculty" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-amber decoration-2 underline-offset-4 hover:text-blue">
            Meet the faculty <ArrowRight className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5">
          {faculty.map((f, i) => (
            <li key={f.slug}>
              <Reveal delay={(i % 4) * 70}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-line">
                  <Image
                    src={f.photo}
                    alt={`Portrait of ${f.name}, ${f.subject} teacher`}
                    fill
                    sizes="(min-width: 768px) 22vw, 46vw"
                    className="object-cover object-top"
                  />
                </div>
                <p className="mt-3 font-display text-lg font-medium leading-tight">{f.name}</p>
                <p className="text-[15px] text-muted">
                  {f.subject} · {f.experience}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
