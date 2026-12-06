import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppButton } from "@/components/ui/Button";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site, telLink } from "@/lib/content";

/** Dark closing band: one WhatsApp action and a call option. */
export function CtaBand({ note, title, intro, message }: { note: string; title: ReactNode; intro: string; message: string }) {
  return (
    <section className="relative overflow-hidden bg-ink bg-grid-dark py-20 text-paper md:py-28">
      <div className="container-x relative">
        <Reveal className="max-w-2xl">
          <p className="font-hand text-2xl text-amber">{note}</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em] text-balance">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-paper/70 text-pretty">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton message={message} />
            <Button href={telLink} variant="outline-light">
              <Phone className="size-5" aria-hidden />
              Call {site.phoneDisplay}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
