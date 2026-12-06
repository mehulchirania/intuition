import { Check } from "lucide-react";
import { programs, subjects } from "@/lib/content";

type Cell = boolean | string;

const columns = programs.map((p) => ({
  key: p.slug,
  label: p.slug === "boards" ? "School boards" : p.title,
  sub: p.slug === "boards" ? "CBSE · IGCSE · IBDP · AS/A Level" : p.boards.join(", "),
  subjects: p.subjects as readonly string[],
}));

function cell(colSubjects: readonly string[], short: string): Cell {
  if (colSubjects.includes(short)) return true;
  if (colSubjects.includes("Science") && ["Physics", "Chemistry", "Biology"].includes(short)) return "Science";
  return false;
}

function Mark({ v }: { v: Cell }) {
  if (v === true) return <Check aria-label="Offered" className="mx-auto size-5 text-amber-deep" />;
  if (typeof v === "string") return <span className="text-sm text-muted">{v}</span>;
  return <span aria-label="Not listed" className="text-muted/60">-</span>;
}

export function SubjectMatrix() {
  return (
    <div>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-[var(--radius-card)] border border-line bg-white md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Subjects offered in each program, Classes 8 to 12</caption>
          <thead>
            <tr className="border-b border-line bg-paper">
              <th scope="col" className="p-4 font-display text-lg font-medium">Subject</th>
              {columns.map((c) => (
                <th key={c.key} scope="col" className="p-4 text-center">
                  <span className="block font-display text-lg font-medium">{c.label}</span>
                  <span className="block text-sm font-normal text-muted">{c.sub}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {subjects.map((s) => (
              <tr key={s.short} className="border-b border-line last:border-0">
                <th scope="row" className="p-4 font-semibold">{s.name}</th>
                {columns.map((c) => (
                  <td key={c.key} className="p-4 text-center"><Mark v={cell(c.subjects, s.short)} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: one card per subject */}
      <ul className="grid gap-3 md:hidden">
        {subjects.map((s) => {
          const offered = columns.filter((c) => cell(c.subjects, s.short));
          return (
            <li key={s.short} className="rounded-[var(--radius-card)] border border-line bg-white p-4">
              <p className="font-display text-xl font-medium">{s.name}</p>
              <p className="mt-2 flex flex-wrap gap-2">
                {offered.map((c) => (
                  <span key={c.key} className="rounded-full bg-cream px-3 py-1 text-sm font-semibold">{c.label}</span>
                ))}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
