import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80dvh] items-center overflow-hidden bg-ink bg-grid-dark pb-20 pt-36 text-paper">
      <div aria-hidden className="animate-glow pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-amber/25 blur-3xl" />
      <div className="container-x relative">
        <p className="font-hand text-2xl text-amber">Error 404</p>
        <h1 className="mt-2 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.025em] text-balance">
          This page went missing, the <em className="italic">concept</em> didn&apos;t.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/70">
          The link may be old or mistyped. Head back home, or message us and we&apos;ll point you the right way.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-amber px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-[#ffb94f]"
          >
            Back to home
          </Link>
          <WhatsAppButton message="Hi Shubham sir, I couldn't find a page on your website." />
        </div>
      </div>
    </section>
  );
}
