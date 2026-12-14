"use client";
import { UI } from "./panels";

/* The report's sequence diagram (p.23), redrawn: same lifelines, same messages, same alt frame. */

const W = 1700, TOP = 56, ROW = 35;
const LIFE = ["Operations Engineer", "Monitoring Dashboard", "Data Monitoring", "Data Layer", "AI Prediction Model", "Cooling Simulation", "Smart Alert System"];
const SIM = [4, 5];
const X = (i: number) => (i + 0.5) * (W / LIFE.length);

type Row =
  | { k: "msg"; a: number; b: number; t: string; dashed?: boolean; step: number }
  | { k: "self"; a: number; t: string; step: number; sim?: boolean }
  | { k: "guard"; t: string; step: number; first?: boolean };

const ROWS: Row[] = [
  { k: "msg", a: 0, b: 1, t: "Open Dashboard", step: 0 },
  { k: "msg", a: 1, b: 2, t: "Request Monitoring Data", step: 0 },
  { k: "msg", a: 2, b: 3, t: "Retrieve Server Data", step: 0 },
  { k: "msg", a: 3, b: 2, t: "Temperature, Water Usage, Workload", dashed: true, step: 0 },
  { k: "msg", a: 2, b: 4, t: "Send Monitoring Data", step: 0 },
  { k: "self", a: 4, t: "Predict Cooling Needs", step: 0, sim: true },
  { k: "msg", a: 4, b: 5, t: "Predicted Cooling Requirements", dashed: true, step: 0 },
  { k: "self", a: 5, t: "Simulate Cooling Adjustment", step: 0, sim: true },
  { k: "msg", a: 2, b: 6, t: "Check Water Consumption", step: 1 },
  { k: "self", a: 6, t: "Detect Threshold or Unusual Usage", step: 1 },
  { k: "guard", t: "[Excessive or Unusual Consumption]", step: 1, first: true },
  { k: "msg", a: 6, b: 1, t: "Send Alert", dashed: true, step: 1 },
  { k: "msg", a: 1, b: 0, t: "Display Alert", dashed: true, step: 1 },
  { k: "guard", t: "[Normal Consumption]", step: 1 },
  { k: "msg", a: 6, b: 1, t: "No Alert Required", dashed: true, step: 1 },
  { k: "msg", a: 1, b: 0, t: "Display Monitoring Results", dashed: true, step: 1 },
];

/** Rows where each of the five simplified steps starts and ends (deck screen "How the system works"). */
const STEP_ROWS: [string, number, number][] = [["1", 0, 0], ["2", 1, 3], ["3", 4, 5], ["4", 6, 7], ["5", 8, 9], ["?", 10, 15]];

export function SequenceDiagram({ step, badges = false }: { step: number; badges?: boolean }) {
  const y = (i: number) => TOP + 34 + i * ROW + (i >= 15 ? 12 : 0);
  const H = y(ROWS.length) + 6;
  const altTop = y(10) - 18, altBot = y(14) + 14;
  const vis = (s: number) => ({ opacity: step >= s ? 1 : 0, transition: "opacity .5s" });
  return (
    <div style={{ position: "relative", width: W, height: H, marginTop: 12 }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <marker id="sq-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#cfe3ff" /></marker>
          <marker id="sq-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10" fill="none" stroke="#9fb6e8" strokeWidth="1.6" /></marker>
        </defs>
        {LIFE.map((_, i) => <line key={i} x1={X(i)} y1={TOP} x2={X(i)} y2={H} stroke={SIM.includes(i) ? "rgba(255,176,32,.45)" : "rgba(160,190,240,.35)"} strokeDasharray="5 6" />)}
        <g style={vis(1)}>
          <rect x={X(0) - 70} y={altTop} width={X(6) - X(0) + 140} height={altBot - altTop} fill="rgba(255,107,139,.04)" stroke="#ff6b8b" strokeWidth={1.4} rx={4} />
          <path d={`M${X(0) - 70},${altTop} h46 v14 l-8,8 h-38 z`} fill="#ff6b8b" />
          <text x={X(0) - 62} y={altTop + 16} fill="#1a0a02" style={{ font: `700 14px ${UI.mono}` }}>alt</text>
          <line x1={X(0) - 70} x2={X(6) + 70} y1={y(13) - 18} y2={y(13) - 18} stroke="#ff6b8b" strokeDasharray="6 5" />
        </g>
        {badges && STEP_ROWS.map(([n, a, b]) => (
          <g key={n}>
            {b > a && <line x1={-34} x2={-34} y1={y(a)} y2={y(b)} stroke={n === "?" ? "#ff6b8b" : UI.cyan} strokeWidth={3} strokeLinecap="round" opacity={0.6} />}
            <circle cx={-34} cy={y(a) - 4} r={15} fill={n === "?" ? "#ff6b8b" : UI.cyan} />
            <text x={-34} y={y(a) + 2} textAnchor="middle" fill="#04101f" style={{ font: `800 17px ${UI.sans}` }}>{n}</text>
          </g>
        ))}
        {ROWS.map((r, i) => {
          const yy = y(i);
          if (r.k === "guard") return <text key={i} x={W / 2} y={yy + 2} textAnchor="middle" fill="#ff9fb4" style={{ font: `600 15px ${UI.sans}`, ...vis(r.step) }}>{r.t}</text>;
          if (r.k === "self") {
            const x = X(r.a);
            return (
              <g key={i} style={vis(r.step)}>
                <path d={`M${x},${yy - 10} h34 v18 h-32`} fill="none" stroke={r.sim ? UI.simulated : "#cfe3ff"} strokeWidth={1.6} markerEnd="url(#sq-a)" />
                <text x={r.a === LIFE.length - 1 ? x - 10 : x + 42} y={yy + 4} textAnchor={r.a === LIFE.length - 1 ? "end" : "start"} fill={r.sim ? UI.simulated : UI.text} style={{ font: `500 15px ${UI.sans}` }}>{r.t}{r.sim ? " · SIMULATED" : ""}</text>
              </g>
            );
          }
          const x1 = X(r.a), x2 = X(r.b), mid = (x1 + x2) / 2;
          return (
            <g key={i} style={vis(r.step)}>
              <line x1={x1} y1={yy} x2={x2 + (x2 > x1 ? -2 : 2)} y2={yy} stroke={r.dashed ? "#9fb6e8" : "#cfe3ff"} strokeWidth={1.6} strokeDasharray={r.dashed ? "6 5" : undefined} markerEnd={r.dashed ? "url(#sq-o)" : "url(#sq-a)"} />
              <text x={mid} y={yy - 7} textAnchor="middle" fill={UI.text} style={{ font: `500 15px ${UI.sans}` }}>{r.t}</text>
            </g>
          );
        })}
      </svg>
      {LIFE.map((n, i) => (
        <div key={n} style={{ position: "absolute", left: X(i) - 112, top: 0, width: 224, height: 48, display: "grid", placeItems: "center", textAlign: "center", boxSizing: "border-box", font: `600 16px ${UI.sans}`, color: SIM.includes(i) ? UI.simulated : UI.text, background: "rgba(8,18,40,.95)", border: `1px solid ${SIM.includes(i) ? UI.simulated : "#5fa8ff"}`, borderRadius: 8 }}>{n}</div>
      ))}
    </div>
  );
}
