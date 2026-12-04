import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

async function isotipoDataUri(): Promise<string> {
  const svg = await readFile(join(process.cwd(), "public/brand/1.svg"));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

/** Brand Open Graph card: eyebrow + title on the site background, isotipo on the right. */
export async function renderOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const isotipo = await isotipoDataUri();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 64,
          padding: 80,
          background: "#F0ECE1",
          color: "#141414",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 32, maxWidth: 720 }}>
          <div style={{ fontSize: 24, letterSpacing: 2, textTransform: "uppercase", color: "#3B62A0" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 56 : 72, lineHeight: 1.05 }}>{title}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={isotipo} width={280} height={280} alt="" />
      </div>
    ),
    ogSize,
  );
}

/** Square app icon: isotipo on the site background (visible on light and dark tabs). */
export async function renderIcon(size: number) {
  const isotipo = await isotipoDataUri();
  const pad = Math.round(size * 0.12);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#F0ECE1" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={isotipo} width={size - pad * 2} height={size - pad * 2} alt="" />
      </div>
    ),
    { width: size, height: size },
  );
}
