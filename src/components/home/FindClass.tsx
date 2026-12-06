import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ClassFinder } from "@/components/contact/ClassFinder";

export function FindClass() {
  return (
    <section id="find-class" className="bg-cream bg-grid py-20 md:py-28" aria-label="Find the right class">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            note="Not sure where to start?"
            title={<>Find the <em>right class</em> for your child.</>}
            intro="Tell us the class and subject. We'll open WhatsApp with your message ready to send."
          />
        </Reveal>
        <Reveal delay={100} className="mt-10">
          <ClassFinder />
        </Reveal>
      </div>
    </section>
  );
}
