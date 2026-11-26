import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const bg = await readFile(join(process.cwd(), "src", "assets", "og-bg.jpg"));
  const src = `data:image/jpeg;base64,${bg.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#020308", position: "relative" }}>
        <img src={src} alt="" width={1200} height={800} style={{ position: "absolute", left: 330, top: -40 }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, #020308 0%, #020308 28%, rgba(2,3,8,0.7) 48%, rgba(2,3,8,0) 72%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", padding: "170px 80px", color: "#eef0f6", position: "relative" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 40, color: "#ff6a2b" }}>{profile.role}</div>
          <div style={{ marginTop: 14, fontSize: 28, color: "#a3a8b6" }}>filippoodorico.com</div>
        </div>
      </div>
    ),
    size,
  );
}
