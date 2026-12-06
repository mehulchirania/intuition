import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { founder, nav, programs, site, telLink, whatsappLink } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 text-paper md:pb-12">
      <div className="container-x grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light className="h-14 w-auto" />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-paper/65">
            Small-batch tuition for Classes 8 to 12, JEE and NEET. Never more than {site.maxBatchSize} students in a room.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="inTuition on Instagram"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-paper/80 transition-colors hover:border-white hover:text-white"
            >
              <InstagramIcon />
            </a>
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shubham Shyam on LinkedIn"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-paper/80 transition-colors hover:border-white hover:text-white"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>
        <div>
          <p className="font-hand text-xl text-amber">Explore</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            <li><Link href="/" className="text-paper/75 hover:text-white">Home</Link></li>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-paper/75 hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-hand text-xl text-amber">Programs</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            {programs.map((p) => (
              <li key={p.slug}><Link href={`/programs#${p.slug}`} className="text-paper/75 hover:text-white">{p.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-hand text-xl text-amber">Talk to us</p>
          <ul className="mt-3 space-y-3 text-[15px]">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-paper/75 hover:text-white">
                <WhatsAppIcon className="size-4" /> WhatsApp {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={telLink} className="inline-flex items-center gap-2 text-paper/75 hover:text-white">
                <Phone className="size-4" /> Call {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-paper/75 hover:text-white">
                <InstagramIcon className="size-4" /> {site.instagramHandle}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-paper/75">
              <MapPin className="size-4" /> {site.city}
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-paper/45 md:flex-row md:justify-between">
        <p>© <Year /> {site.fullName}</p>
        <p>CBSE · IGCSE · IBDP · AS/A Level · JEE · NEET</p>
      </div>
    </footer>
  );
}

/** Cached at build time; refreshes on each deploy. */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}
