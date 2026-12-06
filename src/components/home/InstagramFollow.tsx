import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { site } from "@/lib/content";

/**
 * Follow-us band. The tiles are our own classroom photos (from the catalog), not
 * pulled from Instagram: a live feed needs an Instagram API token. Every tile
 * links to the profile.
 */
const tiles = [
  { src: "/images/classroom/positive.jpg", alt: "Shubham sir laughing with a student over a worksheet", pos: "object-[50%_45%]" },
  { src: "/images/classroom/small-batch.jpg", alt: "Two students working through their books at the table", pos: "object-center" },
  { src: "/images/classroom/assessments.jpg", alt: "A student focused on a bi-weekly test", pos: "object-[50%_25%]" },
  { src: "/images/classroom/practice-hours.jpg", alt: "Students at an extra practice session", pos: "object-[50%_65%]" },
  { src: "/images/classroom/personal-attention.jpg", alt: "Shubham sir helping a student one to one", pos: "object-center" },
];

export function InstagramFollow() {
  return (
    <section className="bg-paper py-20 md:py-28" aria-labelledby="insta-heading">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-xl">
            <p className="font-hand text-2xl text-blue">Life at inTuition</p>
            <h2
              id="insta-heading"
              className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em] text-balance"
            >
              Follow us on <em>Instagram</em>.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">
              A peek inside our classrooms. Follow {site.instagramHandle} to keep up with what&apos;s happening at inTuition.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-paper transition-colors hover:bg-navy"
            >
              <InstagramIcon className="size-5" /> Follow {site.instagramHandle}
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {tiles.map((t, i) => (
            <Reveal key={t.src} delay={i * 60} className={i === 0 ? "col-span-2 md:col-span-1" : i === 4 ? "hidden md:block" : ""}>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.alt}. Opens inTuition on Instagram`}
                className={`group relative block overflow-hidden ${i === 0 ? "aspect-[4/3] md:aspect-square" : "aspect-square"} rounded-[var(--radius-card)] bg-cream`}
              >
                <Image
                  src={t.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 24rem, 50vw"
                  className={`${t.pos} object-cover transition-transform duration-500 group-hover:scale-[1.04]`}
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 text-white opacity-0 transition-[opacity,background-color] duration-300 group-hover:bg-ink/35 group-hover:opacity-100">
                  <InstagramIcon className="size-8" />
                </span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={tiles.length * 60}>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex aspect-square flex-col justify-between rounded-[var(--radius-card)] bg-ink bg-grid-dark p-5 text-paper transition-colors hover:bg-navy md:p-7"
            >
              <InstagramIcon className="size-8 text-amber md:size-10" />
              <span>
                <span className="block font-hand text-xl text-amber md:text-2xl">See more on</span>
                <span className="mt-1 flex items-center gap-1 font-display text-xl font-medium leading-tight md:hidden">
                  Instagram
                  <ArrowUpRight className="size-5 shrink-0" aria-hidden />
                </span>
                <span className="block text-sm text-paper/70 md:hidden">{site.instagramHandle}</span>
                <span className="mt-1 hidden items-center gap-1 font-display text-3xl font-medium leading-tight md:flex">
                  {site.instagramHandle}
                  <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
