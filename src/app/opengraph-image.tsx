import { ImageResponse } from "next/og";

export const alt = "inTuition by Shubham Shyam: Where concepts click.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const grid =
    "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0e1b2e",
          backgroundImage: grid,
          backgroundSize: "40px 40px",
          color: "#f8f5ef",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: "#f4a634", display: "flex" }} />
          <div style={{ marginLeft: 16, fontSize: 40, display: "flex" }}>inTuition</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, lineHeight: 1.05, display: "flex" }}>Where concepts click.</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "rgba(248,245,239,0.75)", fontFamily: "sans-serif", display: "flex" }}>
            Classes 8–12 · CBSE · IGCSE · IBDP · A Level · JEE · NEET · Mumbai
          </div>
        </div>
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", background: "#f4a634", color: "#0e1b2e", fontFamily: "sans-serif", fontSize: 30, fontWeight: 700, padding: "12px 28px", borderRadius: 999 }}>
            Max 6 students per batch
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
