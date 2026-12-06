import type { Metadata } from "next";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { FacultyGrid } from "@/components/faculty/FacultyGrid";
import { CtaBand } from "@/components/faculty/CtaBand";
import { combinedExperienceYears, faculty, founder } from "@/lib/content";

export const metadata: Metadata = {
  title: "Faculty",
  description: `Meet the ${faculty.length} subject specialists at inTuition in Mumbai: ${combinedExperienceYears}+ combined years of teaching, with teachers from IIT Kharagpur, VIT and Mumbai University, and ex-Allen and ex-Akash faculty.`,
  alternates: { canonical: "/faculty" },
};

export default function FacultyPage() {
  const jeeNeet = faculty.filter((f) => f.jeeNeet);
  return (
    <>
      <PageHero
        note="The people behind the lightbulb"
        title={
          <>
            Expert teachers who make concepts <em className="italic text-amber">click</em>
          </>
        }
        intro={`${faculty.length} subject specialists with ${combinedExperienceYears}+ years of teaching between them. Our faculty come from IIT Kharagpur, VIT and Mumbai University, and include ex-Allen and ex-Akash teachers.`}
      >
        <WhatsAppButton hero message="Hi, I saw your faculty page and would like to know more about your teachers." />
      </PageHero>

      <SectionTabs
        tabs={[
          { id: "founder", label: "Founder" },
          { id: "team", label: "All teachers" },
          { id: "jee-neet", label: "JEE & NEET" },
        ]}
      />

      {/* Founder */}
      <section id="founder" className="bg-paper bg-grid py-20 md:py-28">
        <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[var(--radius-card)] border border-line bg-cream">
              <Image
                src={founder.photo}
                alt={`Portrait of ${founder.name}, founder of inTuition`}
                fill
                sizes="(min-width: 768px) 32rem, 92vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>
          <Reveal delay={80} className="md:col-span-7">
            <p className="font-hand text-2xl leading-none text-blue">Founder and Maths teacher</p>
            <h2 className="mt-2 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.025em]">
              {founder.name}
            </h2>
            <p className="mt-3 text-lg text-muted">
              {founder.alsoKnownFor}. {founder.qualification}.
            </p>
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="text-[15px] text-muted">Teaching</dt>
                <dd className="font-display text-4xl font-medium leading-tight">{founder.subject}</dd>
              </div>
              <div>
                <dt className="text-[15px] text-muted">Experience</dt>
                <dd className="font-display text-4xl font-medium leading-tight">{founder.experienceYears} years</dd>
              </div>
            </dl>
            <blockquote className="mt-8 border-l-4 border-amber pl-5 font-display text-[clamp(1.35rem,2.6vw,1.85rem)] italic leading-snug text-balance">
              &ldquo;We don&rsquo;t just teach subjects; we nurture <span className="mark not-italic">curious minds</span> and foster a love for discovery that lasts a lifetime.&rdquo;
            </blockquote>
            <p className="mt-3 text-[15px] text-muted">{founder.name}</p>
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-5 text-[15px] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink/5"
            >
              <LinkedInIcon className="size-4 text-[#0a66c2]" /> Shubham on LinkedIn
            </a>
          </Reveal>
        </div>
      </section>

      {/* Directory */}
      <section id="team" className="bg-cream bg-grid py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            note="Pick a subject"
            title={
              <>
                Every teacher, <em className="italic">in one place</em>
              </>
            }
            intro="Tap a subject to see who teaches it. Message us on WhatsApp from any card."
          />
          <div className="mt-10">
            <FacultyGrid people={faculty} featured={{ slug: "shubham-shyam", label: "Shubham sir" }} />
          </div>
        </div>
      </section>

      {/* JEE / NEET */}
      <section id="jee-neet" className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <Reveal className="rounded-[var(--radius-card)] bg-navy p-6 text-paper md:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <p className="font-hand text-2xl text-amber">Fresh this year</p>
                <h2 className="mt-2 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-balance">
                  Fresh courses of JEE &amp; NEET
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-paper/75 text-pretty">
                  Expert faculty join forces to ensure comprehensive preparation.
                </p>
                <Link
                  href="/programs#jee"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-amber underline decoration-amber/50 underline-offset-4 hover:decoration-amber"
                >
                  See the JEE and NEET programs
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-6">
                {jeeNeet.map((p) => (
                  <li key={p.slug} className="flex items-center gap-3">
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-full bg-cream ring-2 ring-amber">
                      <Image
                        src={p.photo}
                        alt={`Portrait of ${p.name}`}
                        fill
                        sizes="4rem"
                        className="object-cover object-top"
                      />
                    </span>
                    <span className="leading-tight">
                      <span className="block font-display text-lg">{p.name}</span>
                      <span className="text-[15px] text-paper/70">{p.subject}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        note="Come and meet us"
        title={
          <>
            Ask us which teacher fits <em className="italic text-amber">your child</em>
          </>
        }
        intro="Tell us the class, board and subject on WhatsApp. We will suggest the right teacher and share batch timings and fees."
        message="Hi, I saw your faculty page. Could you tell me which teacher would suit my child?"
      />
    </>
  );
}
