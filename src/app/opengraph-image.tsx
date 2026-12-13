import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

export const alt = `${DATA.name}, ${DATA.hero.eyebrow.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px 80px",
          background: "#060607",
          color: "#FCFCFC",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#9F9FA9" }}>
          {DATA.hero.eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            maxWidth: 900,
          }}
        >
          {DATA.hero.headline}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 32,
          }}
        >
          <span>{DATA.name}</span>
          <span style={{ color: "#9F9FA9" }}>
            {DATA.url.replace("https://", "")}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
