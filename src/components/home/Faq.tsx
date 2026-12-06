import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <section className="bg-paper py-20 md:py-28" aria-labelledby="faq-heading">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeader
            note="Quick answers"
            title={<span id="faq-heading">Questions parents <em>ask</em>.</span>}
            intro="Anything else, just message us on WhatsApp."
          />
        </Reveal>
        <div className="border-t border-line">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 50}>
              <details className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-xl font-medium leading-snug [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 transition-colors group-open:border-amber group-open:bg-amber">
                    <Plus className="size-4 transition-transform duration-200 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 text-lg leading-relaxed text-muted">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
