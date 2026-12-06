"use client";

import { useState } from "react";
import clsx from "clsx";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/content";

const CLASSES = ["8", "9", "10", "11", "12"];
const BOARDS = ["CBSE", "IGCSE", "IBDP", "AS/A Level", "JEE", "NEET", "Foundation"];
const SUBJECTS = ["Maths", "Physics", "Chemistry", "Biology", "Economics", "BST", "English"];

function list(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function buildMessage(cls: string | null, board: string | null, subs: string[], name: string) {
  const who = name.trim() ? `my child ${name.trim()}` : "my child";
  const status = cls ? ` is in Class ${cls}${board ? ` (${board})` : ""}` : board ? ` is preparing for ${board}` : "";
  const help = subs.length ? `needs help with ${list(subs)}` : "";
  let mid = "";
  if (status && help) mid = `${status} and ${help}`;
  else if (help) mid = ` ${help}`;
  else if (status) mid = status;
  else mid = " would like to know about your classes";
  return `Hi Shubham sir, ${who}${mid}. Could you share the details?`;
}

function Chip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={clsx(
        "min-h-12 min-w-12 rounded-full border px-5 text-[15px] font-semibold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97]",
        on ? "border-ink bg-ink text-paper" : "border-ink/20 bg-white text-ink hover:border-ink",
      )}
    >
      {label}
    </button>
  );
}

function Step({ n, title, note, children }: { n: number; title: string; note?: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="flex items-center gap-3">
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-amber font-display text-base font-semibold text-ink">{n}</span>
        <span className="font-display text-xl font-medium text-ink">{title}</span>
        {note && <span className="font-hand text-xl text-muted">{note}</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

export function ClassFinder() {
  const [cls, setCls] = useState<string | null>(null);
  const [board, setBoard] = useState<string | null>(null);
  const [subs, setSubs] = useState<string[]>([]);
  const [name, setName] = useState("");

  const ordered = SUBJECTS.filter((s) => subs.includes(s));
  const message = buildMessage(cls, board, ordered, name);

  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-paper p-5 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="space-y-7">
          <Step n={1} title="Which class?">
            {CLASSES.map((c) => (
              <Chip key={c} label={`Class ${c}`} on={cls === c} onClick={() => setCls(cls === c ? null : c)} />
            ))}
          </Step>
          <Step n={2} title="Which board or goal?">
            {BOARDS.map((b) => (
              <Chip key={b} label={b} on={board === b} onClick={() => setBoard(board === b ? null : b)} />
            ))}
          </Step>
          <Step n={3} title="Which subjects?" note="pick as many as you like">
            {SUBJECTS.map((s) => (
              <Chip key={s} label={s} on={subs.includes(s)} onClick={() => setSubs((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))} />
            ))}
          </Step>
          <div>
            <label htmlFor="cf-name" className="font-display text-xl font-medium text-ink">
              Your child&apos;s name <span className="font-hand text-xl text-muted">optional</span>
            </label>
            <input
              id="cf-name"
              type="text"
              value={name}
              maxLength={60}
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
              className="mt-3 min-h-12 w-full rounded-full border border-ink/20 bg-white px-5 text-base text-ink placeholder:text-muted focus:border-ink"
              placeholder="e.g. Aarav"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-cream bg-grid p-5 sm:p-6">
          <div>
            <p className="font-hand text-2xl leading-none text-amber-deep">Here&apos;s what we&apos;ll send</p>
            <div aria-live="polite" className="relative mt-4 rounded-2xl rounded-tl-sm bg-[#dcf8c6] px-4 py-3 text-[15px] leading-relaxed text-ink shadow-sm">
              {message}
            </div>
            <p className="mt-3 text-sm text-muted">It opens in WhatsApp. You can edit it before you send.</p>
          </div>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-lg font-semibold text-ink transition-[background-color,transform] hover:bg-[#3fe07a] active:scale-[0.98]"
          >
            <WhatsAppIcon className="size-6" /> Send on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
