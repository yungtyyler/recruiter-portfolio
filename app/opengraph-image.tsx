import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/constants";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const accent = "#5d3fd3";
const ink = "#111827";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f7f8fa",
        color: ink,
        padding: "68px 80px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontSize: 38,
          letterSpacing: -1,
          fontWeight: 700,
        }}
      >
        <svg width="66" height="66" viewBox="0 0 40 40">
          <rect width="40" height="40" rx="10" fill={ink} />
          <path fill="white" d="M8 13h11v3h-4v11h-3V16H8zm12 0h3.5l3 10 3-10H33l-4.8 14h-3.4z" />
        </svg>
        {siteConfig.name}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 84,
          letterSpacing: -4,
          lineHeight: 1.06,
          fontWeight: 700,
          WebkitTextStroke: "2px #111827",
        }}
      >
        <span>Full-Stack</span>
        <span>Software Engineer</span>
      </div>
      <div
        style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 29, color: "#526074" }}
      >
        <span style={{ display: "flex", width: 52, height: 5, background: accent }} />
        {new URL(siteConfig.url).hostname}
      </div>
      <svg
        width="340"
        height="450"
        viewBox="0 0 340 450"
        style={{ position: "absolute", right: 60, top: 90 }}
      >
        <path
          d="M80 130v210M170 130v210M260 130v210"
          stroke={accent}
          strokeDasharray="5 6"
          strokeWidth="2"
        />
        {[
          "M-28 -14a28 9 0 1 0 56 0 28 9 0 1 0 -56 0v28c0 13 56 13 56 0v-28M-28 0c0 13 56 13 56 0",
          "M-20 -14l-16 14 16 14M20 -14l16 14 -16 14M7 -20l-14 40",
          "M-33 -23h66v46h-66zM-33 -9h66M-23 -16h2m7 0h2M-22 1h12v13h-12zM0 2h20M0 12h14",
        ].map((icon, i) => (
          <g key={icon} transform={`translate(170 ${350 - i * 130})`}>
            <path
              d="M-150 0v18q0 5 8 9l130 65q12 6 24 0l130-65q8-4 8-9V0Z"
              fill={i === 1 ? "#4127aa" : "#e2def8"}
              stroke={i === 1 ? accent : "#aba1de"}
              strokeWidth="2"
            />
            <path
              d="M-142 -7l130-65q12-6 24 0l130 65q16 8 0 16L12 74q-12 6-24 0l-130-65q-16-8 0-16Z"
              fill={i === 1 ? accent : "#fff"}
              stroke={i === 1 ? accent : "#aba1de"}
              strokeWidth="2"
            />
            <path
              d={icon}
              transform="matrix(1 -.5 1 .5 0 0)"
              fill="none"
              stroke={i === 1 ? "#fff" : accent}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}
      </svg>
    </div>,
    size,
  );
}
