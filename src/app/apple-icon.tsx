import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Lightbulb-ish "i": amber bulb head, ink dot and stem, small screw base. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0e1b2e" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 280, height: 280, borderRadius: 140, background: "#f4a634", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: "#0e1b2e" }} />
            <div style={{ width: 44, height: 100, borderRadius: 10, background: "#0e1b2e", marginTop: 22 }} />
          </div>
          <div style={{ width: 120, height: 26, borderRadius: 8, background: "#f8f5ef", marginTop: 26 }} />
          <div style={{ width: 84, height: 22, borderRadius: 8, background: "#f8f5ef", marginTop: 10 }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
