import Image from "next/image";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappLink, type Faculty } from "@/lib/content";

/** Splits "11 years" / "8+ years" into a big number and a small unit. */
function splitExperience(exp: string) {
  const m = exp.match(/^(\d+\+?)\s*(.*)$/);
  return m ? { num: m[1], unit: m[2].replace(/^years?$/, "yrs") } : { num: exp, unit: "" };
}

export function FacultyCard({ person, delay = 0 }: { person: Faculty; delay?: number }) {
  const first = person.name.split(" ")[0];
  const { num, unit } = splitExperience(person.experience);
  const message = `Hi, I'd like to know about ${person.name}'s ${person.subject} classes at inTuition.`;
  return (
    <Reveal delay={delay} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
        <div className="relative aspect-[4/5] bg-cream">
          <Image
            src={person.photo}
            alt={`Portrait of ${person.name}`}
            fill
            sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 92vw"
            className="object-cover object-top"
          />
          {person.jeeNeet && (
            <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-paper">
              JEE/NEET faculty
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.01em]">{person.name}</h3>
          <p className="mt-2">
            <span className="inline-block rounded-full bg-amber px-3 py-1 text-sm font-semibold text-ink">{person.subject}</span>
          </p>
          {(person.qualification || person.institution) && (
            <p className="mt-3 text-[15px] leading-snug text-muted">
              {person.qualification}
              {person.qualification && person.institution && <br />}
              {person.institution && <span className="font-medium text-ink">{person.institution}</span>}
            </p>
          )}
          <p className="mt-4 flex items-baseline gap-1.5 border-t border-line pt-4">
            <span className="font-display text-5xl font-medium leading-none tracking-[-0.03em]">{num}</span>
            <span className="text-[15px] text-muted">{unit} teaching</span>
          </p>
          {person.highlights && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {person.highlights.map((h) => (
                <li key={h} className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-ink">
                  {h}
                </li>
              ))}
            </ul>
          )}
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto -mb-2 inline-flex min-h-11 items-center gap-2 pt-4 text-[15px] font-semibold text-ink underline decoration-whatsapp decoration-2 underline-offset-4 hover:text-whatsapp-deep"
          >
            <WhatsAppIcon className="size-4 text-whatsapp-deep" />
            Ask about {first}&rsquo;s classes
          </a>
        </div>
      </article>
    </Reveal>
  );
}
