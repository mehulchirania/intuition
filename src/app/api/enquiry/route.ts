const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("bad");
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: bots fill it. Pretend success, send nothing.
  if (str(body.website)) return Response.json({ ok: true });

  const name = str(body.name);
  const phone = str(body.phone);
  const digits = phone.replace(/\D/g, "");
  const cls = str(body.class).slice(0, 40);
  const board = str(body.board).slice(0, 40);
  const message = str(body.message);
  const subjects = Array.isArray(body.subjects)
    ? body.subjects.filter((s): s is string => typeof s === "string").slice(0, 10).map((s) => s.slice(0, 40))
    : [];

  const errors: Record<string, string> = {};
  if (!name || name.length > 80) errors.name = "Name is required (80 characters max).";
  if (digits.length < 10 || digits.length > 13) errors.phone = "Enter a valid phone number.";
  if (message.length > 1500) errors.message = "Message is too long (1500 characters max).";
  if (Object.keys(errors).length) return Response.json({ error: "invalid", fields: errors }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) return Response.json({ error: "not_configured" }, { status: 503 });

  const from = process.env.ENQUIRY_FROM_EMAIL || "inTuition <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Parent name", name],
    ["Phone", phone],
    ["Class", cls || "-"],
    ["Board", board || "-"],
    ["Subjects", subjects.join(", ") || "-"],
    ["Message", message || "-"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:sans-serif"><h2>New enquiry from the website</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table></div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: to.split(",").map((s) => s.trim()).filter(Boolean), subject: `New enquiry: ${name}`, text, html }),
    });
    if (!res.ok) return Response.json({ error: "send_failed" }, { status: 502 });
  } catch {
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
