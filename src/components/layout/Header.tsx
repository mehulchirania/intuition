"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import clsx from "clsx";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { nav, site, telLink, whatsappLink } from "@/lib/content";
import { useHeroWhatsAppVisible } from "./useHeroWhatsApp";

/**
 * Fixed header. Transparent over the dark hero on every page (all pages open on
 * a dark band), solid paper once scrolled.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const heroWhatsApp = useHeroWhatsAppVisible();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes (adjust state during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        solid ? "bg-paper/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur" : "bg-transparent",
      )}
    >
      <div className="container-x flex h-[5rem] items-center justify-between gap-6">
        <Logo
          light={!solid}
          className="h-12 w-auto md:h-14"
          onClick={(e) => {
            // Always lands on home: closes the menu, and on the home page scrolls back to the top.
            setOpen(false);
            if (pathname === "/") {
              e.preventDefault();
              window.history.replaceState(null, "", "/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                  solid ? "text-ink hover:bg-ink/5" : "text-paper/85 hover:bg-white/10 hover:text-white",
                  active && (solid ? "bg-ink/5" : "bg-white/10 text-white"),
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div
          aria-hidden={heroWhatsApp || undefined}
          inert={heroWhatsApp || undefined}
          className={clsx(
            "hidden items-center gap-2 transition-opacity duration-300 md:flex",
            heroWhatsApp && "pointer-events-none opacity-0",
          )}
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-whatsapp px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-[#3fe07a]"
          >
            <WhatsAppIcon className="size-[18px]" />
            WhatsApp us
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={clsx(
            "inline-flex size-11 items-center justify-center rounded-full md:hidden",
            solid ? "text-ink hover:bg-ink/5" : "text-paper hover:bg-white/10",
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-5rem)] overflow-y-auto bg-paper md:hidden">
          <nav aria-label="Mobile" className="container-x flex flex-col py-6">
            <Link href="/" onClick={() => setOpen(false)} className="border-b border-line py-4 font-display text-3xl text-ink">
              Home
            </Link>
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-line py-4 font-display text-3xl text-ink">
                {item.label}
              </Link>
            ))}
            <div className="mt-8 grid gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-whatsapp text-lg font-semibold text-ink"
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
              <a href={telLink} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-ink/20 text-lg font-semibold text-ink">
                <Phone className="size-5" /> Call Shubham sir
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 text-[15px] font-semibold text-ink/80"
              >
                <InstagramIcon className="size-5" /> Follow {site.instagramHandle}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
