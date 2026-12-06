import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { ProgramSection } from "@/components/programs/ProgramSection";
import { SubjectMatrix } from "@/components/programs/SubjectMatrix";
import { ClassFinder } from "@/components/contact/ClassFinder";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { programs, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Tuition for Classes 8 to 12 across CBSE, IGCSE, IBDP and AS/A Level, plus JEE, NEET and Foundation courses in Mumbai. Maximum 6 students per batch.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  const courses = {
    "@context": "https://schema.org",
    "@graph": programs.map((pr) => ({
      "@type": "Course",
      name: pr.title,
      description: pr.summary,
      url: `${site.url}/programs#${pr.slug}`,
      provider: { "@type": "EducationalOrganization", name: site.fullName, url: site.url },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courses).replace(/</g, "\u003c") }}
      />
      <PageHero
        note="Find your fit"
        title={
          <>
            The right batch for <em className="italic">every</em> class.
          </>
        }
        intro="Classes 8 to 12 across CBSE, IGCSE, IBDP and AS/A Level, plus JEE and NEET courses. Never more than 6 students in a batch."
      >
        {programs.map((p) => (
          <a
            key={p.slug}
            href={`#${p.slug}`}
            className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-[15px] font-semibold text-paper transition-colors hover:border-white hover:bg-white/10"
          >
            {p.title}
          </a>
        ))}
      </PageHero>

      <SectionTabs
        tabs={[
          ...programs.map((p) => ({ id: p.slug, label: p.title })),
          { id: "subjects", label: "Subjects" },
          { id: "find", label: "Find your batch" },
        ]}
      />

      {programs.map((p, i) => (
        <ProgramSection key={p.slug} program={p} index={i} />
      ))}

      <section id="subjects" className="bg-paper bg-grid py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              note="At a glance"
              title={<>Subjects across <span className="mark">programs</span></>}
              intro="Classes 8 to 12. Exact combinations depend on the class and board, so ask us about your child's."
            />
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <SubjectMatrix />
          </Reveal>
        </div>
      </section>

      <section id="find" className="bg-cream py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              note="Still deciding?"
              title={<>Tell us the class, we&apos;ll <em className="italic">suggest</em> the batch.</>}
            />
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <ClassFinder />
          </Reveal>
          <Reveal className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <p className="text-lg text-ink">Fees and timings depend on class and subjects. Ask us on WhatsApp.</p>
            <WhatsAppButton message="Hi Shubham sir, could you share fees and timings?" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
