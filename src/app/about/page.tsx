import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { WhatsAppButton } from "@/components/ui/Button";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { FounderNote } from "@/components/home/FounderNote";
import { Classroom } from "@/components/home/Classroom";
import { Faq } from "@/components/home/Faq";
import { CtaBand } from "@/components/faculty/CtaBand";
import { classes, programs, subjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Shubham Shyam, founder of inTuition, and see how we teach: batches of at most 6, bi-weekly assessments, extra practice hours and personal attention.",
  alternates: { canonical: "/about" },
};

const boards = programs.find((p) => p.slug === "boards")!.boards;

export default function AboutPage() {
  return (
    <>
      <PageHero
        note="About inTuition"
        title={
          <>
            Small rooms, <em className="italic text-amber">big</em> lightbulb moments.
          </>
        }
        intro="inTuition was started by Shubham Shyam to give children a place where tough subjects feel fun, doubts are welcome and every student is seen."
      >
        <WhatsAppButton hero message="Hi Shubham sir, I read about inTuition on your website and would like to know more." />
      </PageHero>

      <SectionTabs
        tabs={[
          { id: "founder", label: "Our founder" },
          { id: "approach", label: "How we teach" },
          { id: "who", label: "Who we teach" },
          { id: "faq", label: "FAQs" },
        ]}
      />

      <div id="founder">
        <FounderNote />
      </div>
      <div id="approach">
        <Classroom />
      </div>

      <section id="who" className="bg-cream py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeader note="Who we teach" title={<>Classes 8 to 12, <em className="italic">every</em> major board.</>} />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { title: "Classes", items: classes.map((c) => c.replace("Class ", "")) },
              { title: "Boards and exams", items: [...boards, "JEE", "NEET", "Foundation"] },
              { title: "Subjects", items: subjects.map((s) => s.name) },
            ].map((g, i) => (
              <Reveal key={g.title} delay={i * 70} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
                <h3 className="font-display text-2xl font-medium">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="rounded-full border border-line bg-paper px-3 py-1.5 text-[15px] font-medium">
                      {g.title === "Classes" ? `Class ${it}` : it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div id="faq">
        <Faq />
      </div>

      <CtaBand
        note="Come and meet us"
        title={<>See if it <em className="italic text-amber">clicks</em> for your child.</>}
        intro="Tell us the class, board and subject on WhatsApp. We'll suggest the right batch and share timings and fees."
        message="Hi Shubham sir, I'd like to know which batch would suit my child."
      />
    </>
  );
}
