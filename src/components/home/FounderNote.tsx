import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { founder } from "@/lib/content";
import { LinkedInIcon } from "@/components/ui/SocialIcons";

export function FounderNote() {
  const rest = founder.quote.slice(0, founder.quote.lastIndexOf("At inTuition,")).trim();
  return (
    <section className="relative overflow-hidden bg-ink bg-grid-dark py-20 text-paper md:py-28" aria-labelledby="founder-heading">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src={founder.photo}
              alt={`Portrait of ${founder.name}, founder of inTuition`}
              fill
              sizes="(min-width: 1024px) 34vw, 24rem"
              className="object-cover object-top"
            />
          </div>
          <p className="mt-4 font-display text-2xl font-medium">{founder.name}</p>
          <p className="text-paper/70">B.Tech Mechanical, VIT · {founder.experienceYears} years teaching · {founder.alsoKnownFor}</p>
          <a
            href={founder.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-paper/85 underline decoration-amber decoration-2 underline-offset-4 hover:text-white"
          >
            <LinkedInIcon className="size-4" /> Connect on LinkedIn
          </a>
        </Reveal>

        <Reveal delay={100}>
          <p className="font-hand text-2xl text-amber">A note from the founder</p>
          <span aria-hidden className="block font-display text-8xl leading-[0.6] text-amber md:text-9xl">&ldquo;</span>
          <h2 id="founder-heading" className="font-display text-[clamp(1.75rem,4vw,2.9rem)] font-medium italic leading-[1.12] tracking-[-0.02em] text-balance">
            {founder.quoteShort}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75 text-pretty">{rest}</p>
        </Reveal>
      </div>
    </section>
  );
}
