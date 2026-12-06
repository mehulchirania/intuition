import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Laurel } from "./Laurel";
import { photoPosition } from "./photoPosition";

type Headliner = { name: string; school: string; result: string; detail: string; photo: string };

export function HeadlinerCard({ h, delay = 0 }: { h: Headliner; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="flex h-full flex-col items-center rounded-[var(--radius-card)] border border-line bg-white px-5 pb-7 pt-6 text-center">
        <Laurel>
          <Image
            src={h.photo}
            alt={`Portrait of ${h.name}`}
            fill
            sizes="8rem"
            className="object-cover"
            style={{ objectPosition: photoPosition(h.photo) }}
          />
        </Laurel>
        <h3 className="mt-3 font-display text-xl font-medium">{h.name}</h3>
        <p className="text-[15px] text-muted">{h.school}</p>
        <p className="mt-4 font-display text-4xl font-medium leading-none tracking-[-0.02em]">{h.result}</p>
        <p className="mt-2 text-[15px] font-medium text-ink">{h.detail}</p>
      </article>
    </Reveal>
  );
}
