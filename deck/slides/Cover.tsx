"use client";
/* eslint-disable @next/next/no-img-element */
import { COVER } from "../content/copy";
import { C } from "../theme";
import { body, display } from "../kit/fonts";
import type { SlideProps, StepDef } from "../types";

/** Slide 01 · Cover & Team. No clicks: everything is on screen at arrival (FLOW.md). */
export const steps: StepDef[] = [{ key: "cover", label: "the cover" }];

/* A decorative grid of server cells (no values). A cooling wave crosses it and turns heat into calm. */
const COLS = 16, ROWS = 8, CELL = 40, GAP = 8;
const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

export default function Cover(_: SlideProps) {
  const gx = 1920 - 120 - COLS * (CELL + GAP) + GAP, gy = 104;
  const gw = COLS * (CELL + GAP) - GAP, gh = ROWS * (CELL + GAP) - GAP;
  return (
    <div className={`cv ${body.className}`} style={{ position: "absolute", inset: 0, overflow: "hidden", color: C.text, background: C.bg }}>
      <style>{`
        @keyframes th-wave { 0%, 8% { background: var(--hot); box-shadow: 0 0 16px var(--hot) } 38%, 72% { background: var(--cool); box-shadow: none } 100% { background: var(--hot); box-shadow: 0 0 16px var(--hot) } }
        @keyframes th-in { from { opacity: 0; transform: translateY(28px) } to { opacity: 1; transform: none } }
        @keyframes th-pop { from { opacity: 0; transform: scale(.4) } to { opacity: 1; transform: none } }
        @keyframes th-scan { 0% { transform: translateX(${gw + 40}px); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { transform: translateX(-60px); opacity: 0 } }
        .th-cell { animation: th-pop .5s cubic-bezier(.3,1.4,.5,1) both, th-wave 9s ease-in-out infinite }
        .th-in { animation: th-in 1s cubic-bezier(.2,.8,.2,1) both; animation-delay: var(--d, 0ms) }
        .th-scan { animation: th-scan 9s linear 1.2s infinite }
        @media (prefers-reduced-motion: reduce) { .th-cell { background: var(--cool) !important } .th-scan { display: none } }
      `}</style>

      {/* atmosphere: a faint floor grid and a cool glow behind the cells */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`, backgroundSize: "48px 48px", opacity: 0.35, maskImage: "radial-gradient(1100px 700px at 75% 30%, #000 0%, transparent 75%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(900px 560px at 74% 28%, rgba(47,211,255,0.10), transparent 70%), radial-gradient(700px 500px at 52% 26%, rgba(255,107,44,0.07), transparent 70%)" }} />

      {/* the grid */}
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS, r = Math.floor(i / COLS);
        const hot = C.hot[Math.floor(rnd(i) * C.hot.length)];
        const cool = C.cool[Math.floor(rnd(i + 99) * C.cool.length)];
        return (
          <div key={i} className="th-cell" style={{
            position: "absolute", left: gx + c * (CELL + GAP), top: gy + r * (CELL + GAP), width: CELL, height: CELL, borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.06)",
            ["--hot" as string]: hot, ["--cool" as string]: cool, background: cool,
            animationDelay: `${(c + r) * 25}ms, ${1.2 + (COLS - c) * 0.12 + rnd(i) * 0.3}s`,
          }} />
        );
      })}
      {/* the cooling front: a thin cyan line that sweeps with the wave */}
      <div style={{ position: "absolute", left: gx - 20, top: gy - 14, width: gw + 40, height: gh + 28, overflow: "hidden", pointerEvents: "none" }}>
        <div className="th-scan" style={{ position: "absolute", top: 0, bottom: 0, width: 3, background: `linear-gradient(${C.accent}00, ${C.accent}, ${C.accent}00)`, boxShadow: `0 0 24px ${C.accent}` }} />
      </div>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${C.bg} 22%, rgba(6,7,11,0) 56%)` }} />

      {/* legend */}
      <div className="th-in" style={{ ["--d" as string]: "900ms", position: "absolute", right: 120, top: gy + gh + 26, display: "flex", alignItems: "center", gap: 16, fontSize: 19, letterSpacing: 4, color: C.muted, fontWeight: 500 }}>
        HOT <div style={{ width: 260, height: 6, borderRadius: 3, background: `linear-gradient(90deg, ${C.accent2}, ${C.accent})` }} /> COOL
      </div>

      {/* university logo: official file, transparent, not recoloured (D-018) */}
      <div className="th-in" style={{ ["--d" as string]: "100ms", position: "absolute", left: 120, top: 96 }}>
        <img src="/deck/brand/uqu-logo.png" alt="Umm Al-Qura University" style={{ height: 108, width: "auto", display: "block" }} />
      </div>

      {/* title */}
      <div style={{ position: "absolute", left: 120, top: 500, width: 1400 }}>
        <div className="th-in" style={{ ["--d" as string]: "150ms", fontSize: 24, letterSpacing: 5, fontWeight: 600, color: C.accent2, textTransform: "uppercase" }}>SE1201 · Final project</div>
        <h1 className={`th-in ${display.className}`} style={{ ["--d" as string]: "250ms", margin: "22px 0 0", fontSize: 150, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>
          Hydro<span style={{ color: C.accent, textShadow: "0 0 48px rgba(47,211,255,0.35)" }}>Mind</span>
        </h1>
        <p className="th-in" style={{ ["--d" as string]: "450ms", margin: "34px 0 0", fontSize: 50, fontWeight: 500, color: "#D8DCE6" }}>{COVER.subtitle}</p>
      </div>

      {/* team */}
      <div className="th-in" style={{ ["--d" as string]: "700ms", position: "absolute", left: 120, right: 120, bottom: 88 }}>
        <div style={{ height: 2, width: 180, borderRadius: 1, background: `linear-gradient(90deg, ${C.accent2}, ${C.accent})`, marginBottom: 30 }} />
        <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>{COVER.team.join("  ·  ")}</div>
        <div style={{ fontSize: 24, marginTop: 10, color: C.muted }}>{COVER.course} · {COVER.instructor}</div>
      </div>
    </div>
  );
}
