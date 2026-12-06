import Image from "next/image";
import clsx from "clsx";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { competitiveResults, faculty, pillars, programs } from "@/lib/content";

type Program = (typeof programs)[number];

const who: Record<string, string> = {
  boards: "Students in Classes 8 to 12 following CBSE, IGCSE, IBDP or AS/A Level.",
  jee: "Students preparing for JEE Mains.",
  neet: "Students preparing for NEET.",
  foundation: "Students who want strong fundamentals before the competitive years.",
};

const how: Record<string, string[]> = {
  boards: [
    `Batches of at most ${pillars[0].stat.replace("Max ", "")} students`,
    "Bi-weekly assessments to track progress",
    "Extended practice hours for extra reinforcement",
    "Personal attention for every student",
  ],
  jee: [
    "Batches of at most 6 students",
    "Bi-weekly assessments to track progress",
    "Extended practice hours for extra reinforcement",
    "Personal attention, with doubts cleared one by one",
  ],
  neet: [
    "Batches of at most 6 students",
    "Regular MCQ practice to track progress and work on weak areas",
    "Bi-weekly assessments",
    "Extended practice hours for extra reinforcement",
  ],
  foundation: [
    "Batches of at most 6 students",
    "Concepts understood rather than memorised",
    "Bi-weekly assessments to track progress",
    "Personal attention for every student",
  ],
};

export function ProgramSection({ program, index }: { program: Program; index: number }) {
  const dark = index % 2 === 1;
  const isJee = program.slug === "jee";
  const isNeet = program.slug === "neet";

  const people = isJee || isNeet
    ? faculty.filter((f) => f.jeeNeet && (isJee ? f.subject !== "Biology" : f.subject !== "JEE Maths"))
    : [];
  const results = isJee || isNeet
    ? competitiveResults.filter((r) => r.exam.includes(isJee ? "JEE" : "NEET"))
    : [];

  const message = `Hi, I'd like details about the ${program.title}${program.slug === "boards" ? "" : " course"}.`;
  const chip = dark ? "border-white/20 text-paper" : "border-ink/20 bg-white text-ink";

  return (
    <section
      id={program.slug}
      className={clsx("py-20 md:py-28", dark ? "bg-ink bg-grid-dark text-paper" : index === 0 ? "bg-paper bg-grid" : "bg-cream bg-grid")}
    >
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className={clsx(dark && "lg:order-2")}>
          <p className={clsx("font-hand text-2xl leading-none", dark ? "text-amber" : "text-blue")}>{program.kicker}</p>
          <h2 className="mt-2 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.02em]">
            {program.title}
          </h2>
          <p className={clsx("mt-4 text-lg leading-relaxed", dark ? "text-paper/75" : "text-muted")}>{program.summary}</p>

          <p className="mt-8 font-display text-xl font-medium">Who it&apos;s for</p>
          <p className={clsx("mt-1", dark ? "text-paper/75" : "text-muted")}>{who[program.slug]}</p>

          <p className="mt-6 font-display text-xl font-medium">Boards and exams</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {program.boards.map((b) => (
              <li key={b} className={clsx("rounded-full border px-4 py-1.5 text-[15px] font-semibold", chip)}>{b}</li>
            ))}
          </ul>

          <p className="mt-6 font-display text-xl font-medium">Subjects</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {program.subjects.map((s) => (
              <li key={s} className={clsx("rounded-full border px-4 py-1.5 text-[15px]", chip)}>{s}</li>
            ))}
          </ul>

          <div className="mt-8">
            <WhatsAppButton message={message} label={`Ask about ${program.title}`} />
          </div>
        </Reveal>

        <Reveal delay={100} className={clsx(dark && "lg:order-1")}>
          <div className={clsx("rounded-[var(--radius-card)] border p-6 sm:p-8", dark ? "border-white/15 bg-white/5" : "border-line bg-white")}>
            <p className={clsx("font-hand text-2xl leading-none", dark ? "text-amber" : "text-amber-deep")}>How it&apos;s taught</p>
            <ul className="mt-4 space-y-3">
              {how[program.slug].map((line) => (
                <li key={line} className="flex gap-3">
                  <Check className={clsx("mt-0.5 size-5 shrink-0", dark ? "text-amber" : "text-amber-deep")} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            {people.length > 0 && (
              <>
                <p className={clsx("mt-8 font-hand text-2xl leading-none", dark ? "text-amber" : "text-amber-deep")}>Who teaches it</p>
                <ul className="mt-3 space-y-3">
                  {people.map((f) => (
                    <li key={f.slug} className="flex items-center gap-3">
                      <Image src={f.photo} alt={`Portrait of ${f.name}`} width={96} height={96} sizes="48px" className="size-12 rounded-full object-cover object-top" />
                      <span className="leading-snug">
                        <span className="block font-semibold">{f.name}</span>
                        <span className={clsx("block text-sm", dark ? "text-paper/65" : "text-muted")}>
                          {[f.subject, f.institution === "IIT Kharagpur" ? "IIT Kharagpur" : null, ...(f.highlights ?? [])].filter(Boolean).join(" · ")}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {results.length > 0 && (
              <>
                <p className={clsx("mt-8 font-hand text-2xl leading-none", dark ? "text-amber" : "text-amber-deep")}>Students say</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {results.map((r) => (
                    <li key={r.name} className={clsx("flex items-center gap-2 rounded-full border py-1 pl-1 pr-4 text-sm", chip)}>
                      <Image src={r.photo} alt={`Portrait of ${r.name}`} width={64} height={64} sizes="32px" className="size-8 rounded-full object-cover object-top" />
                      <span>
                        <span className="font-semibold">{r.name}</span>
                        {" · "}
                        {r.score === "NEET" ? r.exam : `${r.score} ${r.exam}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
