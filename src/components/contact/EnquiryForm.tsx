"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/content";

const CLASSES = ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];
const BOARDS = ["CBSE", "IGCSE", "IBDP", "AS/A Level", "JEE", "NEET", "Foundation"];
const SUBJECTS = ["Maths", "Physics", "Chemistry", "Biology", "Economics", "BST", "English"];

type Status = "idle" | "sending" | "sent" | "fallback";

const field =
  "mt-2 min-h-12 w-full rounded-xl border border-ink/20 bg-white px-4 text-base text-ink placeholder:text-muted focus:border-ink";

function Err({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm font-medium text-[#b42318]">
      {msg}
    </p>
  );
}

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [cls, setCls] = useState("");
  const [board, setBoard] = useState("");
  const [subs, setSubs] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waUrl, setWaUrl] = useState("");

  function validate() {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Please tell us your name.";
    else if (name.trim().length > 80) e.name = "Please keep your name under 80 characters.";
    const digits = phone.replace(/\D/g, "");
    if (!digits) e.phone = "Please add a phone number so we can reach you.";
    else if (digits.length < 10 || digits.length > 13) e.phone = "That doesn't look right. Use your 10-digit mobile number.";
    if (message.length > 1500) e.message = "Please keep the message under 1500 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function waMessage() {
    const bits = [
      `Hi Shubham sir, I'm ${name.trim()}.`,
      cls || board ? `My child is in ${[cls, board && `(${board})`].filter(Boolean).join(" ")}.` : "",
      subs.length ? `Subjects: ${subs.join(", ")}.` : "",
      message.trim(),
      `You can reach me on ${phone.trim()}.`,
    ];
    return bits.filter(Boolean).join(" ");
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    if (trap) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), class: cls, board, subjects: subs, message: message.trim(), website: trap }),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
    } catch {
      // fall through to WhatsApp
    }
    const url = whatsappLink(waMessage());
    setWaUrl(url);
    setStatus("fallback");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[var(--radius-card)] border border-line bg-white p-8 text-center sm:p-12">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-amber text-ink">
          <Check className="size-7" />
        </span>
        <h3 className="mt-5 font-display text-3xl font-medium text-ink">
          Thank you, <em className="italic">we&apos;ve got it.</em>
        </h3>
        <p className="mx-auto mt-3 max-w-md text-lg text-muted">We&apos;ll get back to you on the number you gave us. In a hurry? WhatsApp is the fastest way.</p>
        <a
          href={whatsappLink("Hi Shubham sir, I just sent an enquiry on your website.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 font-semibold text-ink hover:bg-[#3fe07a]"
        >
          <WhatsAppIcon /> Chat on WhatsApp
        </a>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div role="status" className="rounded-[var(--radius-card)] border border-line bg-white p-8 text-center sm:p-12">
        <h3 className="font-display text-3xl font-medium text-ink">
          Finish it on <em className="italic">WhatsApp</em>
        </h3>
        <p className="mx-auto mt-3 max-w-md text-lg text-muted">
          We couldn&apos;t send the form from here, so we opened WhatsApp with your details filled in. Just press send there. If nothing opened, use the button below.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 text-lg font-semibold text-ink hover:bg-[#3fe07a]"
        >
          <WhatsAppIcon className="size-6" /> Open WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[var(--radius-card)] border border-line bg-white p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="eq-name" className="font-semibold text-ink">Parent&apos;s name</label>
          <input id="eq-name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "eq-name-err" : undefined} className={field} />
          <Err id="eq-name-err" msg={errors.name} />
        </div>
        <div>
          <label htmlFor="eq-phone" className="font-semibold text-ink">Phone number</label>
          <input id="eq-phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="98xxxxxxxx" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "eq-phone-err" : undefined} className={field} />
          <Err id="eq-phone-err" msg={errors.phone} />
        </div>
        <div>
          <label htmlFor="eq-class" className="font-semibold text-ink">Class</label>
          <select id="eq-class" value={cls} onChange={(e) => setCls(e.target.value)} className={field}>
            <option value="">Select a class</option>
            {CLASSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="eq-board" className="font-semibold text-ink">Board or goal</label>
          <select id="eq-board" value={board} onChange={(e) => setBoard(e.target.value)} className={field}>
            <option value="">Select a board or goal</option>
            {BOARDS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="font-semibold text-ink">Subjects</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {SUBJECTS.map((s) => {
            const on = subs.includes(s);
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => setSubs((p) => (on ? p.filter((x) => x !== s) : [...p, s]))}
                className={clsx(
                  "min-h-11 rounded-full border px-4 text-[15px] font-semibold transition-colors",
                  on ? "border-ink bg-ink text-paper" : "border-ink/20 bg-white text-ink hover:border-ink",
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="eq-message" className="font-semibold text-ink">Anything we should know? <span className="font-normal text-muted">(optional)</span></label>
        <textarea id="eq-message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "eq-message-err" : undefined} className={clsx(field, "py-3")} />
        <Err id="eq-message-err" msg={errors.message} />
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="eq-website">Website</label>
        <input id="eq-website" type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-ink px-8 text-lg font-semibold text-paper transition-colors hover:bg-navy disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      <p className="mt-3 text-sm text-muted">If the form can&apos;t send, we&apos;ll open WhatsApp with your details instead.</p>
    </form>
  );
}
