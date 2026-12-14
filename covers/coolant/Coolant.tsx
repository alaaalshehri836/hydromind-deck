"use client";
import { Space_Grotesk } from "next/font/google";
import { COVER } from "@/deck/content/copy";
import { UquLogo, type CoverTokens } from "../kit";

const font = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"] });

export const tokens: CoverTokens = {
  bg: "#050B14", surface: "#0B1626", text: "#E6F1FF", muted: "#7F93AD", line: "rgba(61,214,245,0.18)",
  accent: "#3DD6F5", accent2: "#7C9CFF",
  proposed: "#7C9CFF", prototype: "#3DD6F5", simulated: "#F5B83D", pass: "#3DE3A0", fail: "#FF5A6E",
  fontClass: font.className, fontName: "Space Grotesk", radius: 18,
};

/* A rack of server slots; coolant lines run between them, and only where needed. */
const COLS = [1120, 1290, 1460, 1630];
const ROWS = Array.from({ length: 11 }, (_, i) => 150 + i * 74);
const PIPES = [
  "M1940 230 H1700 Q1675 230 1675 255 V520 Q1675 545 1650 545 H1520 Q1495 545 1495 570 V880 Q1495 905 1470 905 H1060",
  "M1940 410 H1560 Q1535 410 1535 435 V700 Q1535 725 1510 725 H1350 Q1325 725 1325 750 V960 Q1325 985 1300 985 H1060",
  "M1940 640 H1770 Q1745 640 1745 665 V830 Q1745 855 1720 855 H1395 Q1370 855 1370 830 V330 Q1370 305 1345 305 H1060",
];

export default function Coolant() {
  const t = tokens;
  return (
    <div className={`cv ${font.className}`} style={{ position: "absolute", inset: 0, overflow: "hidden", color: t.text, background: `radial-gradient(1200px 900px at 78% 40%, #0B2238 0%, ${t.bg} 62%)` }}>
      <style>{`
        @keyframes cl-rise { from { opacity: 0; transform: translateY(26px) } to { opacity: 1; transform: none } }
        @keyframes cl-fade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes cl-flow { to { stroke-dashoffset: -400 } }
        .cl-rise { animation: cl-rise 1s cubic-bezier(.2,.8,.2,1) both; animation-delay: var(--d, 0ms) }
        .cl-fade { animation: cl-fade 1.6s ease both; animation-delay: var(--d, 0ms) }
        .cl-flow { stroke-dasharray: 26 14; animation: cl-flow 6s linear infinite }
      `}</style>

      {/* rack + coolant */}
      <svg className="cl-fade" style={{ position: "absolute", inset: 0, ["--d" as string]: "200ms" }} width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <filter id="cl-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <linearGradient id="cl-fadeL" x1="0" x2="1"><stop offset="0" stopColor={t.bg} stopOpacity="1" /><stop offset=".35" stopColor={t.bg} stopOpacity="0" /></linearGradient>
        </defs>
        {COLS.map((x) => ROWS.map((y, j) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={120} height={52} rx={8} fill={t.surface} stroke={t.line} strokeWidth={1.5} />
            <circle cx={x + 18} cy={y + 26} r={4} fill={j % 4 === 1 ? t.accent : "#22364F"} />
            <rect x={x + 34} y={y + 22} width={64} height={8} rx={4} fill="#13243A" />
          </g>
        )))}
        {PIPES.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke={t.accent} strokeOpacity={0.12} strokeWidth={14} strokeLinecap="round" />
            <path d={d} fill="none" stroke={i === 1 ? t.accent2 : t.accent} strokeWidth={4} strokeLinecap="round" className="cl-flow" filter="url(#cl-glow)" style={{ animationDuration: `${5 + i * 1.5}s` }} />
          </g>
        ))}
        <rect x={980} y={0} width={500} height={1080} fill="url(#cl-fadeL)" />
      </svg>

      {/* words */}
      <div style={{ position: "absolute", left: 130, top: 150, width: 980 }}>
        <div className="cl-rise" style={{ ["--d" as string]: "100ms", fontSize: 26, letterSpacing: 6, fontWeight: 500, color: t.accent, textTransform: "uppercase" }}>SE1201 · Final project</div>
        <h1 className="cl-rise" style={{ ["--d" as string]: "250ms", margin: "28px 0 0", fontSize: 176, lineHeight: 1, fontWeight: 700, letterSpacing: -5, background: `linear-gradient(90deg, ${t.text} 40%, ${t.accent})`, WebkitBackgroundClip: "text", color: "transparent" }}>{COVER.title}</h1>
        <p className="cl-rise" style={{ ["--d" as string]: "420ms", margin: "30px 0 0", fontSize: 46, lineHeight: 1.2, color: "#B9CCE3", fontWeight: 400 }}>{COVER.subtitle}</p>
      </div>

      <div className="cl-rise" style={{ ["--d" as string]: "650ms", position: "absolute", left: 130, bottom: 120, width: 960 }}>
        <div style={{ height: 2, width: 120, background: t.accent, marginBottom: 34 }} />
        <div style={{ fontSize: 28, lineHeight: 1.6, color: t.text }}>{COVER.team.slice(0, 3).join("  ·  ")}<br />{COVER.team.slice(3).join("  ·  ")}</div>
        <div style={{ fontSize: 23, marginTop: 14, color: t.muted }}>{COVER.course} · {COVER.instructor}</div>
      </div>
      <div className="cl-rise" style={{ ["--d" as string]: "800ms", position: "absolute", right: 120, bottom: 70 }}><UquLogo height={64} plate /></div>
    </div>
  );
}
