import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Anteprima social generata al build: stessa palette del sito. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(78,240,176,0.18), transparent 70%), #07080a",
          color: "#eef0f3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#9098a3" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#4ef0b0" }} />
          {`github.com/${profile.handle}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 40, color: "#9098a3" }}>
            {`${profile.role} · Next.js · TypeScript · Rust`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
