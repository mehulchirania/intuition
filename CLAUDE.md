@AGENTS.md

# inTuition: working notes

Website for **inTuition by Shubham Shyam**, a small-batch tuition centre in Mumbai (Classes 8–12: Maths, Physics, Chemistry, Biology, Economics, Business Studies, English for CBSE, IGCSE, IBDP, AS/A Level; JEE, NEET and Foundation courses). Max 6 students per batch. Source catalog: `assets/InTution_FINAL.pdf`.

## Audience and goal
Parents (often on phones, all ages) and students in Mumbai. The one job of the site: make a parent trust inTuition enough to message on WhatsApp. Every page ends in a WhatsApp action. Copy is plain, warm, confident; short sentences; no jargon, no hype words ("world-class", "revolutionary", "unlock", "journey" in our own voice).

## Facts
All facts live in `src/lib/content.ts`. Never invent numbers, reviews, addresses, timings, fees, years founded, student counts or awards. Unknown things (fees, timings, address) route to WhatsApp. Phone/WhatsApp: +91 87548 65172 (`whatsappLink(message)` builds prefilled wa.me links; pass a message that says what the visitor was looking at).

## Design direction: "the lightbulb moment"
The logo is a lightbulb: inTuition is about the moment a concept clicks.
- Palette (Tailwind tokens in `src/app/globals.css`): `ink` deep navy (dark bands, text), `navy`, `blue` (logo blue, small accents), `paper` warm off-white page, `cream` alternate band, `line` hairlines, `muted` secondary text, `amber` = the filament glow (highlights and the main CTA on dark backgrounds; use `amber-deep` for amber text on light), `whatsapp` green ONLY for WhatsApp actions.
- Type: `font-display` Fraunces (headlines, numbers; use italic for the emphasised word), `font-sans` Instrument Sans (body), `font-hand` Caveat for handwritten margin notes (section eyebrows, small annotations, arrows) like a teacher marking a notebook. Never uppercase tracked eyebrow labels.
- Textures: `bg-grid` (graph paper on light bands), `bg-grid-dark` (on ink). `mark` utility = highlighter stroke under a key word. Soft amber blurred glow blobs behind dark heroes (`animate-glow`), max one per section.
- Rhythm: alternate `bg-ink` dark bands with `bg-paper` / `bg-cream`. Content in `container-x`. Generous spacing: sections `py-20 md:py-28`.
- Cards: `rounded-[var(--radius-card)]`, hairline border `border-line`, white or paper fill, no heavy shadows. Faces are a big part of the story: show real photos large, cropped with `object-cover object-top`.
- Motion: subtle only. `<Reveal>` (fade-up on scroll, `delay` prop for stagger) and hover transitions. No marquees, auto-advancing carousels (one exception: the home hero photo carousel, which pauses on hover/focus, stops after manual use and under reduced motion), parallax, scroll-jacking or animation libraries.
- Accessibility: min 44px tap targets, AA contrast, real `<button>`/`<a>`, `alt` text on photos ("Portrait of …"), `prefers-reduced-motion` respected (globals.css handles Reveal).
- Mobile first: there is a fixed bottom Call/WhatsApp bar on mobile (`ContactDock`), so pages need no extra bottom padding beyond the footer's.

## Code
- Next.js 16.5 App Router, React 19.3, Tailwind v4 (tokens in `@theme`), TypeScript, `lucide-react` icons, `clsx`. `cacheComponents` is on in `next.config.ts`: keep pages static; anything reading request data must sit inside `<Suspense>`.
- Reuse: `components/ui/{Button,WhatsAppButton,SectionHeader,PageHero,Reveal,Logo,WhatsAppIcon}`. Header/Footer/ContactDock are in the root layout.
- Every page sits under the fixed transparent header, so it must open with a dark band (`PageHero` or the home hero) with top padding ≥ `pt-32`.
- Images: `next/image` with explicit `sizes`. Photos in `public/images/{faculty,students,toppers,classroom,brand}`.
- Page metadata via `export const metadata` (title, description, `alternates.canonical`).
- Checks: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Contact form posts to `/api/enquiry`, which emails via Resend when `RESEND_API_KEY` (+ `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`) is set; until then the client falls back to opening WhatsApp with the same details. Domain and Resend are to be added later.
