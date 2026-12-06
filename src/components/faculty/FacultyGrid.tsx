"use client";

import { useState } from "react";
import clsx from "clsx";
import type { Faculty } from "@/lib/content";
import { FacultyCard } from "./FacultyCard";

const filters = ["All", "Maths", "Physics", "Chemistry", "Biology", "JEE/NEET"] as const;
type Filter = (typeof filters)[number];

function matches(f: Faculty, filter: Filter) {
  if (filter === "All") return true;
  if (filter === "JEE/NEET") return !!f.jeeNeet;
  return f.subject.includes(filter);
}

/** Subject chips plus the portrait grid. Server HTML shows everyone; chips only narrow it. */
export function FacultyGrid({ people }: { people: Faculty[] }) {
  const [active, setActive] = useState<Filter>("All");
  const shown = people.filter((p) => matches(p, active));
  return (
    <div>
      <div role="group" aria-label="Filter teachers by subject" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={clsx(
              "min-h-11 rounded-full border px-5 text-[15px] font-semibold transition-colors duration-200",
              active === f ? "border-ink bg-ink text-paper" : "border-line bg-white text-ink hover:border-ink",
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 text-[15px] text-muted">
        Showing {shown.length} of {people.length} teachers
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p, i) => (
          <FacultyCard key={p.slug} person={p} delay={(i % 4) * 70} />
        ))}
      </div>
    </div>
  );
}
