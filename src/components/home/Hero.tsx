import Image from "next/image";
import { Button, WhatsAppButton } from "@/components/ui/Button";
import { founder } from "@/lib/content";

const chips = ["CBSE", "IGCSE", "IBDP", "AS/A Level", "JEE", "NEET"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink bg-grid-dark text-paper">
      <div aria-hidden className="animate-glow pointer-events-none absolute -right-20 top-10 size-[30rem] rounded-full bg-amber/25 blur-3xl" />
      <div className="container-x relative grid items-center gap-4 pb-0 pt-28 md:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-0">
        <div className="pb-4 lg:pb-24">
          <p className="font-hand text-2xl text-amber md:text-3xl">Classes 8 to 12 · JEE · NEET</p>
          <h1 className="mt-2 font-display text-[clamp(3rem,8vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-balance">
            Where concepts <em className="text-amber">click.</em>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/75 text-pretty md:text-xl">
            Tuition in Mumbai in batches of at most six, so every child is seen and every doubt gets cleared. CBSE, IGCSE, IBDP and AS/A Level.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton
              hero
              message="Hi Shubham sir, I found the inTuition website and would like to know about classes for my child."
              className="min-h-14 text-base"
            />
            <Button href="/programs" variant="outline-light" className="min-h-14 text-base">
              Explore programs
            </Button>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Boards and exams we teach">
            {chips.map((c) => (
              <li key={c} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-paper/85">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-2 w-full max-w-[22rem] sm:max-w-md lg:max-w-none lg:self-end">
          {/* the bulb: a soft glowing circle with filament rays */}
          <div aria-hidden className="absolute inset-x-[6%] bottom-0 top-[8%]">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgb(244_166_52/0.45),rgb(244_166_52/0.12)_60%,transparent_72%)]" />
            <div className="absolute inset-[9%] rounded-full border border-amber/40" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full text-amber/60" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round">
              <path d="M50 -2v-4M20 8l-3-3M80 8l3-3M4 34l-4-1M96 34l4-1" />
            </svg>
          </div>
          <Image
            src={founder.photoCutout}
            alt="Shubham Shyam, founder of inTuition, smiling with arms crossed"
            width={1024}
            height={1024}
            priority
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 22rem"
            className="relative mx-auto h-auto w-[92%] drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]"
          />

          <div className="absolute left-0 top-[14%] w-36 -rotate-3 rounded-md bg-[#fff3c4] px-3.5 py-3 text-ink shadow-lg shadow-black/25 sm:w-44 sm:px-4">
            <p className="font-display text-xl leading-tight sm:text-2xl">Max 6</p>
            <p className="text-sm leading-snug">students per batch</p>
          </div>
          <div className="absolute bottom-[22%] right-0 w-40 rotate-2 rounded-md bg-paper px-3.5 py-3 text-ink shadow-lg shadow-black/25 sm:w-48 sm:px-4">
            <p className="font-display text-xl leading-tight sm:text-2xl">99.57</p>
            <p className="text-sm leading-snug">percentile, JEE Mains</p>
          </div>

          <div className="absolute bottom-3 left-0 flex items-end gap-1 sm:bottom-6">
            <p className="font-hand text-xl leading-none text-paper sm:text-2xl">Shubham Shyam, founder</p>
            <svg aria-hidden viewBox="0 0 60 40" className="mb-1 h-8 w-12 text-amber sm:h-10 sm:w-14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6c14-2 30 4 38 24M42 30l-9-3M42 30l3-10" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
