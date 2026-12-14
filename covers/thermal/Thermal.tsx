"use client";
import { Inter, Unbounded } from "next/font/google";
import { COVER } from "@/deck/content/copy";
import { UquLogo, type CoverTokens } from "../kit";

const display = Unbounded({ subsets: ["latin"], weight: ["500", "700"] });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const tokens: CoverTokens = {
  bg: "#07080C", surface: "#12141B", text: "#FFFFFF", muted: "#8C93A6", line: "#222633",
  accent: "#2FD3FF", accent2: "#FF6B2C",
  proposed: "#8E8CFF", prototype: "#2FD3FF", simulated: "#FFB020", pass: "#2FE39A", fail: "#FF3B5C",
  fontClass: body.className, fontName: "Unbounded + Inter", radius: 12,
};

/* A decorative grid of server cells (no values). A cooling wave crosses it and turns heat into calm. */
const COLS = 16, ROWS = 8, CELL = 40, GAP = 7;
const HOT = ["#FF3B2C", "#FF6B2C", "#FF9A2C", "#FFC04A"];
const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

export default function Thermal() {
  const t = tokens;
  const gx = 1920 - 110 - COLS * (CELL + GAP), gy = 96;
  return (
    <div className={`cv ${body.className}`} style={{ position: "absolute", inset: 0, overflow: "hidden", color: t.text, background: t.bg }}>
      <style>{`
        @keyframes th-wave { 0%, 8% { background: var(--hot); box-shadow: 0 0 18px var(--hot) } 38%, 72% { background: var(--cool); box-shadow: none } 100% { background: var(--hot); box-shadow: 0 0 18px var(--hot) } }
        @keyframes th-in { from { opacity: 0; transform: translateY(30px) } to { opacity: 1; transform: none } }
        @keyframes th-pop { from { opacity: 0; transform: scale(.4) } to { opacity: 1; transform: none } }
        .th-cell { animation: th-pop .5s cubic-bezier(.3,1.4,.5,1) both, th-wave 9s ease-in-out infinite; }
        .th-in { animation: th-in 1s cubic-bezier(.2,.8,.2,1) both; animation-delay: var(--d, 0ms) }
        @media (prefers-reduced-motion: reduce) { .th-cell { background: var(--cool) } }
      `}</style>

      {/* the grid */}
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS, r = Math.floor(i / COLS);
        const hot = HOT[Math.floor(rnd(i) * HOT.length)];
        const cool = rnd(i + 99) > 0.5 ? "#1B4D6B" : "#12324A";
        return (
          <div key={i} className="th-cell" style={{
            position: "absolute", left: gx + c * (CELL + GAP), top: gy + r * (CELL + GAP), width: CELL, height: CELL, borderRadius: 8,
            ["--hot" as string]: hot, ["--cool" as string]: cool, background: cool,
            animationDelay: `${(c + r) * 25}ms, ${1.2 + (COLS - c) * 0.12 + rnd(i) * 0.3}s`,
          }} />
        );
      })}
      {/* fade the grid under the title */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${t.bg} 20%, rgba(7,8,12,0) 55%)` }} />

      {/* legend */}
      <div className="th-in" style={{ ["--d" as string]: "900ms", position: "absolute", right: 110, top: gy + ROWS * (CELL + GAP) + 24, display: "flex", alignItems: "center", gap: 16, fontSize: 20, letterSpacing: 3, color: t.muted }}>
        HOT <div style={{ width: 260, height: 8, borderRadius: 4, background: `linear-gradient(90deg, ${t.accent2}, ${t.accent})` }} /> COOL
      </div>

      <div style={{ position: "absolute", left: 120, top: 520, width: 1400 }}>
        <h1 className={`th-in ${display.className}`} style={{ ["--d" as string]: "200ms", margin: 0, fontSize: 150, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>
          Hydro<span style={{ color: t.accent }}>Mind</span>
        </h1>
        <p className="th-in" style={{ ["--d" as string]: "400ms", margin: "36px 0 0", fontSize: 50, fontWeight: 500, color: "#D8DCE6" }}>{COVER.subtitle}</p>
      </div>

      <div className="th-in" style={{ ["--d" as string]: "700ms", position: "absolute", left: 120, right: 120, bottom: 90, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.6 }}>{COVER.team.join("  ·  ")}</div>
          <div style={{ fontSize: 23, marginTop: 10, color: t.muted }}>{COVER.course} · {COVER.instructor}</div>
        </div>
        <UquLogo height={60} plate radius={10} />
      </div>
    </div>
  );
}
