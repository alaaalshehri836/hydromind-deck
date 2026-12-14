"use client";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { COVER } from "@/deck/content/copy";
import { UquLogo, type CoverTokens } from "../kit";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["300", "400", "600", "700"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"] });

export const tokens: CoverTokens = {
  bg: "#EEF2F8", surface: "#FFFFFF", text: "#0A2A66", muted: "#5A6E92", line: "rgba(10,42,102,0.14)",
  accent: "#1F6FEB", accent2: "#F26B1D",
  proposed: "#1F6FEB", prototype: "#0A8F6A", simulated: "#F26B1D", pass: "#0A8F6A", fail: "#D7263D",
  fontClass: sans.className, fontName: "IBM Plex Sans + Plex Mono", radius: 4,
};

/* The real three tiers from the report (p.19), drawn as an engineering sketch. */
const TIERS = [
  { y: 200, label: "PRESENTATION", sub: "Dashboard · Alerts · Reports" },
  { y: 400, label: "APPLICATION", sub: "Monitoring · Prediction · Alerts" },
  { y: 600, label: "DATA", sub: "Database · Simulated source" },
];

export default function Blueprint() {
  const t = tokens;
  const x = 1230, w = 520, h = 140;
  return (
    <div className={`cv ${sans.className}`} style={{
      position: "absolute", inset: 0, overflow: "hidden", color: t.text, background: t.bg,
      backgroundImage: `linear-gradient(${t.line} 1px, transparent 1px), linear-gradient(90deg, ${t.line} 1px, transparent 1px), linear-gradient(rgba(10,42,102,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(10,42,102,.05) 1px, transparent 1px)`,
      backgroundSize: "200px 200px, 200px 200px, 40px 40px, 40px 40px", backgroundPosition: "-1px -1px",
    }}>
      <style>{`
        @keyframes bp-draw { from { stroke-dashoffset: var(--len) } to { stroke-dashoffset: 0 } }
        @keyframes bp-in { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }
        .bp-draw { stroke-dasharray: var(--len); animation: bp-draw 1.2s cubic-bezier(.4,.1,.2,1) both; animation-delay: var(--d, 0ms) }
        .bp-in { animation: bp-in .9s cubic-bezier(.2,.8,.2,1) both; animation-delay: var(--d, 0ms) }
      `}</style>

      {/* tag */}
      <div className={`bp-in ${mono.className}`} style={{ position: "absolute", left: 130, top: 110, fontSize: 22, letterSpacing: 3, color: t.accent2 }}>FIG. 01 — PROJECT COVER</div>

      {/* title with dimension line */}
      <div style={{ position: "absolute", left: 130, top: 250, width: 1000 }}>
        <h1 className="bp-in" style={{ ["--d" as string]: "150ms", margin: 0, fontSize: 168, fontWeight: 700, lineHeight: 1, letterSpacing: -5 }}>{COVER.title}</h1>
        <svg width={900} height={60} style={{ display: "block", marginTop: 26 }}>
          <path className="bp-draw" style={{ ["--len" as string]: 900, ["--d" as string]: "500ms" }} d="M2 30 H880 M2 14 V46 M880 14 V46" stroke={t.accent} strokeWidth={2} fill="none" />
          <path className="bp-draw" style={{ ["--len" as string]: 60, ["--d" as string]: "900ms" }} d="M20 22 L2 30 L20 38 M862 22 L880 30 L862 38" stroke={t.accent} strokeWidth={2} fill="none" />
        </svg>
        <p className="bp-in" style={{ ["--d" as string]: "700ms", margin: "18px 0 0", fontSize: 46, fontWeight: 300 }}>{COVER.subtitle}</p>
      </div>

      {/* three tiers */}
      <svg style={{ position: "absolute", inset: 0 }} width={1920} height={1080}>
        {TIERS.map((tier, i) => (
          <g key={tier.label}>
            <rect className="bp-draw" style={{ ["--len" as string]: 2 * (w + h), ["--d" as string]: `${600 + i * 350}ms` }} x={x} y={tier.y} width={w} height={h} fill="rgba(255,255,255,.55)" stroke={t.text} strokeWidth={2.5} />
            {i < 2 && <path className="bp-draw" style={{ ["--len" as string]: 70, ["--d" as string]: `${900 + i * 350}ms` }} d={`M${x + w / 2} ${tier.y + h} V${tier.y + 200} M${x + w / 2 - 10} ${tier.y + 186} L${x + w / 2} ${tier.y + 200} L${x + w / 2 + 10} ${tier.y + 186}`} stroke={t.accent} strokeWidth={2.5} fill="none" />}
          </g>
        ))}
        <path className="bp-draw" style={{ ["--len" as string]: 700, ["--d" as string]: "1700ms" }} d={`M${x + w + 40} 200 H${x + w + 60} V740 H${x + w + 40}`} stroke={t.accent2} strokeWidth={2} fill="none" />
      </svg>
      {TIERS.map((tier, i) => (
        <div key={tier.label} className="bp-in" style={{ ["--d" as string]: `${900 + i * 350}ms`, position: "absolute", left: x + 30, top: tier.y + 32, width: w - 60 }}>
          <div className={mono.className} style={{ fontSize: 26, fontWeight: 500, letterSpacing: 3 }}>{tier.label}</div>
          <div style={{ fontSize: 22, color: t.muted, marginTop: 10 }}>{tier.sub}</div>
        </div>
      ))}
      <div className={`bp-in ${mono.className}`} style={{ ["--d" as string]: "1900ms", position: "absolute", left: x + w + 74, top: 410, fontSize: 18, color: t.accent2, writingMode: "vertical-rl", letterSpacing: 3 }}>THREE-TIER</div>

      {/* title block */}
      <div className="bp-in" style={{ ["--d" as string]: "1100ms", position: "absolute", left: 130, right: 130, bottom: 80, height: 150, display: "grid", gridTemplateColumns: "1.5fr 1fr auto", border: `2.5px solid ${t.text}`, background: "rgba(255,255,255,.7)" }}>
        <div style={{ padding: "20px 28px", borderRight: `2px solid ${t.text}` }}>
          <div className={mono.className} style={{ fontSize: 16, letterSpacing: 2, color: t.muted }}>TEAM</div>
          <div style={{ fontSize: 26, fontWeight: 600, marginTop: 10, lineHeight: 1.45 }}>{COVER.team.join(" · ")}</div>
        </div>
        <div style={{ padding: "20px 28px", borderRight: `2px solid ${t.text}` }}>
          <div className={mono.className} style={{ fontSize: 16, letterSpacing: 2, color: t.muted }}>COURSE · INSTRUCTOR</div>
          <div style={{ fontSize: 23, marginTop: 10, lineHeight: 1.45 }}>{COVER.course}<br />{COVER.instructor}</div>
        </div>
        <div style={{ padding: "0 30px", display: "flex", alignItems: "center" }}><UquLogo height={74} /></div>
      </div>
    </div>
  );
}
