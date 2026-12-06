import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ResultsStrip } from "@/components/home/ResultsStrip";
import { HowWeTeach } from "@/components/home/HowWeTeach";
import { Programs } from "@/components/home/Programs";
import { FacultyPreview } from "@/components/home/FacultyPreview";
import { ParentsSay } from "@/components/home/ParentsSay";
import { InstagramFollow } from "@/components/home/InstagramFollow";
import { FindClass } from "@/components/home/FindClass";
import { FinalCta } from "@/components/home/FinalCta";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: `${site.fullName} | Tuition for Classes 8–12, JEE & NEET in Mumbai` },
  description: site.description,
  alternates: { canonical: "/" },
};

/**
 * Home is the short overview. Each section previews a page and links to it:
 * approach + founder → /about, programs → /programs, teachers → /faculty,
 * reviews → /results.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ResultsStrip />
      <HowWeTeach />
      <Programs />
      <FacultyPreview />
      <ParentsSay />
      <InstagramFollow />
      <FindClass />
      <FinalCta />
    </>
  );
}
