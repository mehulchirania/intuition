import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { Result } from "@/lib/content";
import { photoPosition } from "./photoPosition";

export function ResultCard({ r, delay = 0 }: { r: Result; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="grid h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-white sm:grid-cols-5">
        <div className="relative aspect-[4/3] bg-cream sm:col-span-2 sm:aspect-auto sm:min-h-72">
          <Image
            src={r.photo}
            alt={`Portrait of ${r.name}`}
            fill
            sizes="(min-width: 1024px) 18rem, (min-width: 640px) 20vw, 92vw"
            className="object-cover"
            style={{ objectPosition: photoPosition(r.photo) }}
          />
        </div>
        <div className="flex flex-col p-6 sm:col-span-3">
          <p className="font-display text-6xl font-medium leading-none tracking-[-0.03em] md:text-7xl">{r.score}</p>
          <p className="mt-2 text-[15px] font-medium text-ink">{r.exam}</p>
          <p className="mt-4 font-display text-xl font-medium">{r.name}</p>
          <blockquote className="mt-3 border-l-4 border-amber pl-4 text-[16px] leading-relaxed text-ink/85">
            {r.quote}
          </blockquote>
          {r.teacher && (
            <p className="mt-auto pt-4">
              <Link
                href="/faculty"
                className="inline-flex min-h-11 items-center text-[15px] font-semibold text-blue underline underline-offset-4 hover:text-navy"
              >
                Taught by {r.teacher}
              </Link>
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}
