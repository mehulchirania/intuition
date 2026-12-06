import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ResultsStrip } from "@/components/home/ResultsStrip";
import { Classroom } from "@/components/home/Classroom";
import { Programs } from "@/components/home/Programs";
import { FounderNote } from "@/components/home/FounderNote";
import { FacultyPreview } from "@/components/home/FacultyPreview";
import { ParentsSay } from "@/components/home/ParentsSay";
import { FindClass } from "@/components/home/FindClass";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: `${site.fullName} | Tuition for Classes 8–12, JEE & NEET in Mumbai` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ResultsStrip />
      <Classroom />
      <Programs />
      <FounderNote />
      <FacultyPreview />
      <ParentsSay />
      <FindClass />
      <Faq />
      <FinalCta />
    </>
  );
}
