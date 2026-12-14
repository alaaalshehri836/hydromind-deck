"use client";
import { useEffect, useState } from "react";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import { COVER } from "@/deck/content/copy";
import { prefersReducedMotion } from "@/deck/kit/beats";
import { UquLogo, type CoverTokens } from "../kit";

const title = Inter_Tight({ subsets: ["latin"], weight: ["500", "700", "800"] });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"] });

export const tokens: CoverTokens = {
  bg: "#0C0D0F", surface: "#15171B", text: "#F2F2F0", muted: "#8A8F98", line: "#26292F",
  accent: "#34E0A1", accent2: "#FFB547",
  proposed: "#9AA4FF", prototype: "#34E0A1", simulated: "#FFB547", pass: "#34E0A1", fail: "#FF5C5C",
  fontClass: mono.className, fontName: "Inter Tight + JetBrains Mono", radius: 6,
};

/* A decorative trace, no axis and no values: it suggests monitoring without inventing data. */
const TRACE = "M0 120 C 80 120, 110 60, 190 70 S 330 150, 420 110 S 560 30, 650 60 S 790 140, 880 100 S 1020 40, 1110 80 S 1250 120, 1340 90 S 1480 50, 1560 70";

export default function Telemetry() {
  const t = tokens;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) { setN(COVER.title.length); return; }
    let i = 0;
    const start = window.setTimeout(() => {
      const id = window.setInterval(() => { i += 1; setN(i); if (i >= COVER.title.length) window.clearInterval(id); }, 95);
    }, 500);
    return () => window.clearTimeout(start);
  }, []);
  const mo = { fontFamily: "inherit" };
  return (
    <div className={`cv ${mono.className}`} style={{ position: "absolute", inset: 0, overflow: "hidden", color: t.text, background: t.bg }}>
      <style>{`
        @keyframes tm-in { from { opacity: 0 } to { opacity: 1 } }
        @keyframes tm-draw { from { stroke-dashoffset: 2200 } to { stroke-dashoffset: 0 } }
        @keyframes tm-blink { 50% { opacity: 0 } }
        @keyframes tm-pulse { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
        .tm-in { animation: tm-in .8s ease both; animation-delay: var(--d, 0ms) }
        .tm-draw { stroke-dasharray: 2200; animation: tm-draw 2.6s cubic-bezier(.3,.7,.2,1) 1.4s both }
        .tm-blink { animation: tm-blink 1s steps(1) infinite }
        .tm-pulse { animation: tm-pulse 2s ease-in-out infinite }
      `}</style>

      {/* frame */}
      <div style={{ position: "absolute", inset: 56, border: `1px solid ${t.line}`, borderRadius: t.radius }} />
      {[["left", "top"], ["right", "top"], ["left", "bottom"], ["right", "bottom"]].map(([h, v]) => (
        <div key={h + v} style={{ position: "absolute", [h]: 48, [v]: 48, width: 36, height: 36, [`border${v === "top" ? "Top" : "Bottom"}`]: `3px solid ${t.accent}`, [`border${h === "left" ? "Left" : "Right"}`]: `3px solid ${t.accent}` }} />
      ))}

      {/* status bar */}
      <div className="tm-in" style={{ position: "absolute", left: 110, right: 110, top: 96, display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: t.muted, ...mo }}>
        <span><span className="tm-pulse" style={{ color: t.accent }}>●</span>&nbsp; HYDROMIND / SE1201 / FINAL PRESENTATION</span>
        <span>{COVER.university.toUpperCase()}</span>
      </div>

      {/* title */}
      <div style={{ position: "absolute", left: 110, top: 250 }}>
        <div className="tm-in" style={{ ["--d" as string]: "200ms", fontSize: 26, color: t.accent, letterSpacing: 2 }}>&gt; smart_water_cooling --for ai_data_centers</div>
        <h1 className={title.className} style={{ margin: "26px 0 0", fontSize: 190, lineHeight: 1, fontWeight: 800, letterSpacing: -6, whiteSpace: "nowrap" }}>
          {COVER.title.slice(0, n)}<span className="tm-blink" style={{ display: "inline-block", width: 34, height: 150, marginLeft: 12, background: t.accent, verticalAlign: "-8px" }} />
        </h1>
        <p className={`tm-in ${title.className}`} style={{ ["--d" as string]: "1300ms", margin: "28px 0 0", fontSize: 48, fontWeight: 500, color: "#C9CCD2" }}>{COVER.subtitle}</p>
      </div>

      {/* trace */}
      <svg style={{ position: "absolute", left: 110, top: 690 }} width={1700} height={180} viewBox="0 0 1700 180">
        {[0, 45, 90, 135, 180].map((y) => <line key={y} x1={0} x2={1700} y1={y} y2={y} stroke={t.line} strokeWidth={1} />)}
        <path d={TRACE} fill="none" stroke={t.accent} strokeWidth={4} className="tm-draw" />
      </svg>

      {/* team rows */}
      <div className="tm-in" style={{ ["--d" as string]: "1800ms", position: "absolute", left: 110, right: 110, bottom: 100, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, auto)", columnGap: 44, rowGap: 10, fontSize: 22 }}>
          {COVER.team.map((m, i) => (
            <div key={m}><span style={{ color: t.accent }}>{String(i + 1).padStart(2, "0")}</span>&nbsp; {m}</div>
          ))}
          <div style={{ gridColumn: "1 / -1", color: t.muted, fontSize: 20, marginTop: 6 }}>{COVER.course} · {COVER.instructor}</div>
        </div>
        <UquLogo height={56} plate radius={6} />
      </div>
    </div>
  );
}
