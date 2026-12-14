"use client";
import { Sora } from "next/font/google";
import { COVER } from "@/deck/content/copy";
import { UquLogo, type CoverTokens } from "../kit";

const font = Sora({ subsets: ["latin"], weight: ["300", "400", "600", "700"] });

/* Teal and gold are taken from the university's own logo and report pages. */
export const tokens: CoverTokens = {
  bg: "#F3F8F8", surface: "#FFFFFF", text: "#0B2E33", muted: "#5E7A7E", line: "#D5E4E4",
  accent: "#0E6B70", accent2: "#B08D45",
  proposed: "#3D6FB6", prototype: "#0E6B70", simulated: "#B08D45", pass: "#1E9E6A", fail: "#D64545",
  fontClass: font.className, fontName: "Sora", radius: 22,
};

export default function Ripple() {
  const t = tokens;
  const cx = 1500, cy = 560;
  return (
    <div className={`cv ${font.className}`} style={{ position: "absolute", inset: 0, overflow: "hidden", color: t.text, background: `linear-gradient(160deg, #FAFCFC 0%, ${t.bg} 55%, #E4F0F0 100%)` }}>
      <style>{`
        @keyframes rp-rise { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: none } }
        @keyframes rp-drop { 0% { transform: translateY(-520px); opacity: 0 } 15% { opacity: 1 } 70% { transform: translateY(0); opacity: 1 } 100% { transform: translateY(0); opacity: 0 } }
        @keyframes rp-ring { 0% { transform: scale(.12); opacity: 0 } 12% { opacity: .9 } 100% { transform: scale(1); opacity: 0 } }
        .rp-rise { animation: rp-rise 1s cubic-bezier(.2,.8,.2,1) both; animation-delay: var(--d, 0ms) }
        .rp-drop { animation: rp-drop 1.4s cubic-bezier(.55,0,.6,1) .3s both; transform-box: fill-box }
        .rp-ring { transform-origin: ${cx}px ${cy}px; animation: rp-ring 7s cubic-bezier(.2,.6,.3,1) infinite both }
        @media (prefers-reduced-motion: reduce) { .rp-ring { opacity: .35 } .rp-drop { opacity: 1 } }
      `}</style>

      <svg style={{ position: "absolute", inset: 0 }} width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* still rings */}
        {[140, 260, 380, 500].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={t.line} strokeWidth={2} />)}
        {/* moving rings */}
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} className="rp-ring" cx={cx} cy={cy} r={560} fill="none" stroke={i % 2 ? t.accent2 : t.accent} strokeWidth={3} style={{ animationDelay: `${1.5 + i * 1.75}s` }} />
        ))}
        {/* the drop */}
        <path className="rp-drop" d={`M${cx} ${cy - 120} C ${cx + 22} ${cy - 80}, ${cx + 52} ${cy - 40}, ${cx + 52} ${cy - 4} A 52 52 0 1 1 ${cx - 52} ${cy - 4} C ${cx - 52} ${cy - 40}, ${cx - 22} ${cy - 80}, ${cx} ${cy - 120} Z`} fill={t.accent} />
        <circle cx={cx} cy={cy} r={10} fill={t.accent} />
      </svg>

      <div className="rp-rise" style={{ ["--d" as string]: "100ms", position: "absolute", left: 130, top: 90 }}><UquLogo height={78} /></div>

      <div style={{ position: "absolute", left: 130, top: 330, width: 980 }}>
        <h1 className="rp-rise" style={{ ["--d" as string]: "300ms", margin: 0, fontSize: 176, lineHeight: 1, fontWeight: 700, letterSpacing: -6 }}>
          Hydro<span style={{ color: t.accent }}>Mind</span>
        </h1>
        <div className="rp-rise" style={{ ["--d" as string]: "450ms", height: 4, width: 110, background: t.accent2, borderRadius: 2, margin: "40px 0 34px" }} />
        <p className="rp-rise" style={{ ["--d" as string]: "550ms", margin: 0, fontSize: 48, lineHeight: 1.2, fontWeight: 300, color: t.text }}>{COVER.subtitle}</p>
      </div>

      <div className="rp-rise" style={{ ["--d" as string]: "800ms", position: "absolute", left: 130, bottom: 110, width: 1000 }}>
        <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.6 }}>
          {COVER.team.map((m, i) => (
            <span key={m} style={{ whiteSpace: "nowrap" }}>{m}{i < COVER.team.length - 1 && <span style={{ color: t.accent2, margin: "0 16px" }}>•</span>}</span>
          ))}
        </div>
        <div style={{ fontSize: 23, marginTop: 12, color: t.muted }}>{COVER.course} · {COVER.instructor}</div>
      </div>
    </div>
  );
}
