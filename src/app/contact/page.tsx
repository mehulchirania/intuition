import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { ClassFinder } from "@/components/contact/ClassFinder";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { founder, site, telLink, whatsappLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Message or call inTuition on ${site.phoneDisplay}. Small-batch tuition in Mumbai for Classes 8 to 12, JEE and NEET.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        note="Say hello"
        title={
          <>
            Let&apos;s talk about <em className="italic">your child.</em>
          </>
        }
        intro="Tell us the class, the board and what feels hard. We'll reply with batch details, fees and timings that fit."
      />

      <section className="bg-paper bg-grid py-16 md:py-24">
        <div className="container-x grid gap-4 md:grid-cols-3">
          <Reveal className="md:col-span-3">
            <a
              href={whatsappLink("Hi Shubham sir, I'd like to know more about classes at inTuition.")}
              target="_blank"
              rel="noopener noreferrer"
              data-hero-wa=""
              className="flex min-h-28 items-center gap-5 rounded-[var(--radius-card)] bg-whatsapp p-6 text-ink transition-transform hover:-translate-y-0.5 sm:p-8"
            >
              <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-ink text-whatsapp">
                <WhatsAppIcon className="size-9" />
              </span>
              <span>
                <span className="block font-display text-3xl font-medium sm:text-4xl">Message us on WhatsApp</span>
                <span className="mt-1 block text-lg">The fastest way to reach Shubham sir. {site.phoneDisplay}</span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={telLink}
              className="flex min-h-24 items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5 transition-colors hover:border-ink"
            >
              <Phone className="size-7 shrink-0 text-blue" />
              <span>
                <span className="block font-display text-xl font-medium">Call us</span>
                <span className="block text-muted">{site.phoneDisplay}</span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={160} className="md:col-span-2">
            <div className="flex min-h-24 items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5">
              <MapPin className="size-7 shrink-0 text-blue" />
              <span>
                <span className="block font-display text-xl font-medium">Based in {site.city}</span>
                <span className="block text-muted">Message us and we&apos;ll share where and when the batches meet.</span>
              </span>
            </div>
          </Reveal>
          <Reveal delay={200} className="md:col-span-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-24 items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5 transition-colors hover:border-ink"
            >
              <InstagramIcon className="size-7 shrink-0 text-[#c13584]" />
              <span>
                <span className="block font-display text-xl font-medium">Follow us on Instagram</span>
                <span className="block text-muted">{site.instagramHandle}</span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={240}>
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-24 items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5 transition-colors hover:border-ink"
            >
              <LinkedInIcon className="size-7 shrink-0 text-[#0a66c2]" />
              <span>
                <span className="block font-display text-xl font-medium">Shubham on LinkedIn</span>
                <span className="block text-muted">Connect with the founder</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              note="Not sure what to write?"
              title={<>Pick, tap, and <span className="mark">send</span>.</>}
              intro="Choose the class, board and subjects. We'll write the WhatsApp message for you."
            />
          </Reveal>
          <Reveal className="mt-10">
            <ClassFinder />
          </Reveal>
        </div>
      </section>

      <section className="bg-paper bg-grid py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Reveal>
            <SectionHeader
              note="Prefer a form?"
              title={<>Leave your details, <em className="italic">we&apos;ll reply.</em></>}
              intro="Fees and timings depend on the class, board and subjects, so we share them directly with each family."
            />
          </Reveal>
          <Reveal delay={80}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
