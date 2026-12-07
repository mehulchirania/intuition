import { Button, WhatsAppButton } from "@/components/ui/Button";
import { HeroCarousel, type HeroSlide } from "./HeroCarousel";

// Order: the warmest, most human photo first, the room shots after.
// objectPosition keeps faces in frame when a portrait photo is cropped wide.
const slides: HeroSlide[] = [
  {
    src: "/images/classroom/personal-attention.jpg",
    alt: "Shubham sir guiding a student through a problem at inTuition",
    position: "50% 30%",
    caption: "Personalized attention",
  },
  {
    src: "/images/classroom/positive.jpg",
    alt: "A student and Shubham sir laughing together over a worksheet",
    position: "50% 35%",
    caption: "Positive reinforcement",
  },
  {
    src: "/images/classroom/small-batch.jpg",
    alt: "Two students at a desk with their books while the teacher explains",
    position: "50% 40%",
    caption: "Limited class size",
  },
  {
    src: "/images/classroom/practice-hours.jpg",
    alt: "Students working quietly at a long desk in the inTuition classroom",
    position: "50% 65%",
    caption: "Extended practice hours",
  },
  {
    src: "/images/classroom/assessments.jpg",
    alt: "A student concentrating on a test paper at inTuition",
    position: "50% 25%",
    caption: "Bi-weekly assessments",
  },
];

export function Hero() {
  return (
    <HeroCarousel slides={slides}>
      <p className="font-hand text-2xl text-amber md:text-3xl">Classes 8 to 12 · JEE · NEET</p>
      <h1 className="mt-2 font-display text-[clamp(3rem,8vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-balance">
        Where concepts <em className="text-amber">click.</em>
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper text-pretty md:text-xl">
        Tuition in Mumbai, never more than 6 students in a batch.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton
          hero
          message="Hi Shubham sir, I found the inTuition website and would like to know about classes for my child."
          className="min-h-14 text-base"
        />
        <Button href="/programs" variant="outline-light" className="min-h-14 text-base">
          Explore programs
        </Button>
      </div>
    </HeroCarousel>
  );
}
