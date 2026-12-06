import { Phone } from "lucide-react";
import { Button, WhatsAppButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site, telLink } from "@/lib/content";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink bg-grid-dark py-20 text-paper md:py-28" aria-labelledby="cta-heading">
      <div aria-hidden className="animate-glow pointer-events-none absolute left-1/2 top-1/2 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber/20 blur-3xl" />
      <Reveal className="container-x relative text-center">
        <p className="font-hand text-2xl text-amber">Ready when you are</p>
        <h2 id="cta-heading" className="mx-auto mt-2 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.025em] text-balance">
          Let&apos;s find your child&apos;s <em className="text-amber">lightbulb</em> moment.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-paper/75">
          Message us with your child&apos;s class and subject. We&apos;ll reply with batch, fee and timing details.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <WhatsAppButton
            message="Hi Shubham sir, I'd like to find the right class for my child at inTuition."
            className="min-h-14 text-base"
          />
          <Button href={telLink} variant="outline-light" className="min-h-14 text-base">
            <Phone className="size-[18px]" /> Call us
          </Button>
        </div>
        <p className="mt-5 text-lg font-semibold">
          <a href={telLink} className="underline decoration-amber decoration-2 underline-offset-4">{site.phoneDisplay}</a>
        </p>
      </Reveal>
    </section>
  );
}
