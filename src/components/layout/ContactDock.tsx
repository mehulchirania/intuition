import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { telLink, whatsappLink } from "@/lib/content";

/**
 * Always-available contact. Mobile: a bottom bar with Call + WhatsApp (thumb reach).
 * Desktop: a floating WhatsApp button, bottom right.
 */
export function ContactDock() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-paper/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a href={telLink} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/15 text-[15px] font-semibold text-ink">
          <Phone className="size-[18px]" /> Call
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp text-[15px] font-semibold text-ink"
        >
          <WhatsAppIcon className="size-[18px]" /> WhatsApp
        </a>
      </div>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with inTuition on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-whatsapp py-3 pl-3 pr-5 font-semibold text-ink shadow-[0_10px_30px_-8px_rgb(18_140_75/0.55)] transition-transform duration-200 hover:-translate-y-0.5 md:inline-flex"
      >
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-ink/10">
          <WhatsAppIcon className="size-5" />
        </span>
        Ask us anything
      </a>
    </>
  );
}
