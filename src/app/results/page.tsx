import type { Metadata } from "next";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { Star } from "lucide-react";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { HeadlinerCard } from "@/components/results/HeadlinerCard";
import { ResultCard } from "@/components/results/ResultCard";
import { CtaBand } from "@/components/faculty/CtaBand";
import { competitiveResults, headliners, parentTestimonials, schools, studentTestimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Results & reviews",
  description:
    "JEE Mains percentiles of 99.57 and 99.31, NEET 525, board-exam headliners and honest reviews from inTuition parents and students in Mumbai.",
  alternates: { canonical: "/results" },
};

function Stars() {
  return (
    <div aria-hidden className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-6 fill-amber text-amber" />
      ))}
    </div>
  );
}

/** Wraps a phrase in a highlighter mark when it appears in the quote. */
function withMark(text: string, phrase: string): ReactNode {
  const i = text.indexOf(phrase);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="mark font-semibold">{phrase}</span>
      {text.slice(i + phrase.length)}
    </>
  );
}

const heroStats = [competitiveResults[0], competitiveResults[1], competitiveResults[4]];

export default function ResultsPage() {
  return (
    <>
      <PageHero
        note="Proof, not promises"
        title={
          <>
            Results our students <em className="italic text-amber">earned</em>
          </>
        }
        intro="Percentiles, grades and marks from students who learned in small batches, with the words of the parents and students themselves."
      >
        <ul className="flex flex-wrap gap-x-10 gap-y-5">
          {heroStats.map((s) => (
            <li key={s.name} className="border-l-2 border-amber pl-4">
              <p className="font-display text-5xl font-medium leading-none tracking-[-0.03em] md:text-6xl">{s.score}</p>
              <p className="mt-2 text-[15px] text-paper/75">{s.exam}</p>
            </li>
          ))}
        </ul>
      </PageHero>

      <SectionTabs
        tabs={[
          { id: "toppers", label: "Toppers" },
          { id: "jee-neet", label: "JEE & NEET" },
          { id: "parents", label: "Parents" },
          { id: "students", label: "Students" },
        ]}
      />

      {/* Headliners */}
      <section id="toppers" className="bg-paper bg-grid py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            note="Congratulations!"
            title={
              <>
                Our headliners for <em className="italic">last session</em>
              </>
            }
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {headliners.map((h, i) => (
              <HeadlinerCard key={h.name} h={h} delay={i * 70} />
            ))}
          </div>
        </div>
      </section>

      {/* JEE & NEET */}
      <section id="jee-neet" className="bg-cream bg-grid py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            note="Aiming for the big exams"
            title={
              <>
                JEE &amp; NEET, in <em className="italic">their words</em>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {competitiveResults.map((r, i) => (
              <ResultCard key={r.name} r={r} delay={(i % 2) * 80} />
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm text-muted">
            Students benefited from exclusive, private coaching from our teachers.
          </p>
        </div>
      </section>

      {/* Parents */}
      <section id="parents" className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <Stars />
            <SectionHeader
              className="mt-4"
              note="Straight from home"
              title={
                <>
                  What <em className="italic">parents</em> say
                </>
              }
            />
          </Reveal>
          <div className="mt-12 columns-1 gap-5 md:columns-2 lg:columns-3">
            {parentTestimonials.map((t) => (
              <figure
                key={t.name}
                className="mb-5 break-inside-avoid rounded-[var(--radius-card)] border border-line bg-white p-6"
              >
                <blockquote className="text-[17px] leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-4 border-t border-line pt-4">
                  <span className="block font-display text-lg font-medium">{t.name}</span>
                  <span className="text-[15px] text-muted">{t.relation}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Students */}
      <section id="students" className="bg-cream bg-grid py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            note="From the back bench"
            title={
              <>
                What <em className="italic">students</em> say
              </>
            }
          />
          <div className="mt-12 columns-1 gap-5 md:columns-2 lg:columns-3">
            {studentTestimonials.map((t) => (
              <figure
                key={t.name}
                className="mb-5 break-inside-avoid rounded-[var(--radius-card)] border border-line bg-paper p-6"
              >
                <blockquote className="text-[17px] leading-relaxed">
                  {t.name === "Sumesh Rao" ? withMark(t.quote, "a C to an A") : t.quote}
                </blockquote>
                <figcaption className="mt-4">
                  <span className="block font-hand text-2xl leading-none">{t.name}</span>
                  <span className="text-[15px] text-muted">{t.relation}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Schools */}
      <section className="bg-paper py-14">
        <div className="container-x text-center">
          <p className="font-hand text-2xl text-blue">Where our students study</p>
          <p className="mt-2 font-display text-xl leading-snug text-balance md:text-2xl">
            Students from {schools.slice(0, -1).join(", ")} and {schools[schools.length - 1]}
          </p>
        </div>
      </section>

      <CtaBand
        note="Your child could be next"
        title={
          <>
            Want results like these? <em className="italic text-amber">Say hello</em>
          </>
        }
        intro="Message us on WhatsApp with your child's class and board. We will tell you about batches, timings and fees."
        message="Hi, I saw the results on your website and would like to know more about classes for my child."
      />
    </>
  );
}
