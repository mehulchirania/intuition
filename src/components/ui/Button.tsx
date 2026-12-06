import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "@/lib/content";

type Variant = "primary" | "amber" | "outline" | "outline-light" | "whatsapp" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-navy",
  amber: "bg-amber text-ink hover:bg-[#ffb94f]",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink/5",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/10",
  whatsapp: "bg-whatsapp text-ink hover:bg-[#3fe07a]",
  ghost: "text-ink hover:bg-ink/5",
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold tracking-[-0.01em] transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  /** Marks the page's primary hero WhatsApp button (see useHeroWhatsAppVisible). */
  hero?: boolean;
};

export function Button({ href, children, variant = "primary", className, external, hero }: Props) {
  const cls = clsx(base, styles[variant], className);
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} data-hero-wa={hero ? "" : undefined} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** The standard "Chat on WhatsApp" button. Pass a message to prefill context. */
export function WhatsAppButton({
  message,
  label = "Chat on WhatsApp",
  className,
  hero,
}: {
  message?: string;
  label?: string;
  className?: string;
  hero?: boolean;
}) {
  return (
    <Button href={whatsappLink(message)} variant="whatsapp" className={className} external hero={hero}>
      <WhatsAppIcon />
      {label}
    </Button>
  );
}
