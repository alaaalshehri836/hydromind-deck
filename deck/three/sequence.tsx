"use client";
import { Fragment } from "react";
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

/* Presentation version of the same diagram (D-028): same lifelines, messages, directions and alt frame as ROWS above,
   drawn for reading at a distance. Cyan = standard operations, orange = simulated (AI prediction, cooling simulation),
   pink = conditional alert flow. No step markers; the slide shows the step overview above it. */
const CW = 1700, CHEAD = 54, CROW = 31;
const CX = (i: number) => (i + 0.5) * (CW / LIFE.length);
const C = { std: "var(--hm-cyan)", ret: "var(--hm-sky)", sim: UI.simulated, alert: "var(--hm-alert)", alertText: "var(--hm-alert-text)", label: "var(--hm-label)" };
const ALT_ROWS = [10, 11, 12, 13, 14];          // rows inside the alt frame (guards + alert branches)
const kind = (i: number, r: Row) => r.k === "guard" || ALT_ROWS.includes(i) ? "alert" : (r.k === "self" && r.sim) || (r.k === "msg" && SIM.includes(r.a)) ? "sim" : "std";

export function SequenceDiagramClean() {
  // vertical layout: extra air before the alt frame, between its branches, and after it
  const y = (i: number) => CHEAD + 34 + i * CROW + 12 * ROWS.slice(0, i).filter((r) => r.k === "self").length + (i >= 10 ? 16 : 0) + (i >= 13 ? 14 : 0) + (i >= 15 ? 20 : 0);
  const H = y(ROWS.length - 1) + 22;
  const left = CX(0) - 92, right = CX(6) + 92;
  const b1Top = y(10) - 22, split = y(13) - 22, b2Bot = y(14) + 14;
  const halo = { paintOrder: "stroke", stroke: "var(--hm-halo)", strokeWidth: 6, strokeLinejoin: "round" } as const;
  return (
    <div style={{ position: "relative", width: CW, height: H }}>
      <svg width={CW} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          {(["std", "ret", "sim", "alert"] as const).map((k) => (
            <Fragment key={k}>
              <marker id={`sqc-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={C[k]} /></marker>
              <marker id={`sqc-${k}-o`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10" fill="none" stroke={C[k]} strokeWidth="1.8" /></marker>
            </Fragment>
          ))}
        </defs>
        {/* alt frame: two clearly separated branches */}
        <rect x={left} y={b1Top} width={right - left} height={split - b1Top} fill="color-mix(in srgb, var(--hm-alert) 9%, transparent)" />
        <rect x={left} y={split} width={right - left} height={b2Bot - split} fill="color-mix(in srgb, var(--hm-alert) 3.5%, transparent)" />
        <rect x={left} y={b1Top} width={right - left} height={b2Bot - b1Top} fill="none" stroke={C.alert} strokeWidth={1.6} rx={6} />
        <line x1={left} x2={right} y1={split} y2={split} stroke={C.alert} strokeWidth={1.4} strokeDasharray="8 6" />
        <path d={`M${left},${b1Top + 6} q0,-6 6,-6 h48 v18 l-9,9 h-45 z`} fill={C.alert} />
        <text x={left + 10} y={b1Top + 19} fill="var(--hm-ontint-alert)" style={{ font: `800 15px ${UI.mono}` }}>alt</text>
        {/* lifeline guides: thin and quiet */}
        {LIFE.map((_, i) => <line key={i} x1={CX(i)} y1={CHEAD} x2={CX(i)} y2={H} stroke={SIM.includes(i) ? "color-mix(in srgb, var(--hm-sim) 32%, transparent)" : "rgba(var(--hm-guide), .2)"} strokeWidth={1} strokeDasharray="2 7" />)}
        {ROWS.map((r, i) => {
          const yy = y(i), k = kind(i, r);
          if (r.k === "guard") return (
            <g key={i}>
              <rect x={left + (r.first ? 64 : 12)} y={yy - 16} width={r.first ? 330 : 230} height={26} rx={13} fill={r.first ? "color-mix(in srgb, var(--hm-alert) 22%, transparent)" : "color-mix(in srgb, var(--hm-alert) 10%, transparent)"} stroke={C.alert} strokeWidth={1} />
              <text x={left + (r.first ? 64 : 12) + 14} y={yy + 2} fill={C.alertText} style={{ font: `700 16px ${UI.sans}` }}>{r.t}</text>
            </g>
          );
          if (r.k === "self") {
            const x = CX(r.a), end = r.a === LIFE.length - 1;
            return (
              <g key={i}>
                <path d={`M${x},${yy - 11} h30 v20 h-28`} fill="none" stroke={C[k]} strokeWidth={2} markerEnd={`url(#sqc-${k})`} />
                <text x={end ? x - 12 : x + 40} y={yy + 5} textAnchor={end ? "end" : "start"} fill={k === "std" ? C.label : k === "sim" ? C.sim : C.alertText} style={{ font: `600 17px ${UI.sans}`, ...halo }}>{r.t}{r.sim ? " · SIMULATED" : ""}</text>
              </g>
            );
          }
          const x1 = CX(r.a), x2 = CX(r.b), mid = (x1 + x2) / 2;
          const stroke = r.dashed && k === "std" ? C.ret : C[k];
          const mk = r.dashed ? `url(#sqc-${k === "std" ? "ret" : k}-o)` : `url(#sqc-${k})`;
          return (
            <g key={i}>
              <line x1={x1} y1={yy} x2={x2 + (x2 > x1 ? -2 : 2)} y2={yy} stroke={stroke} strokeWidth={2} strokeDasharray={r.dashed ? "7 6" : undefined} markerEnd={mk} />
              <text x={mid} y={yy - 8} textAnchor="middle" fill={k === "std" ? C.label : k === "sim" ? C.sim : C.alertText} style={{ font: `600 17px ${UI.sans}`, ...halo }}>{r.t}</text>
            </g>
          );
        })}
      </svg>
      {LIFE.map((n, i) => {
        const sim = SIM.includes(i);
        return (
          <div key={n} style={{ position: "absolute", left: CX(i) - 114, top: 0, width: 228, height: CHEAD, display: "grid", placeItems: "center", textAlign: "center", boxSizing: "border-box", font: `700 18px ${UI.sans}`, color: sim ? C.sim : UI.text, background: sim ? "rgba(var(--hm-bg5), .95)" : "rgba(var(--hm-bg4), .96)", border: `1.5px solid ${sim ? C.sim : "color-mix(in srgb, var(--hm-cyan) 75%, transparent)"}`, borderTop: `4px solid ${sim ? C.sim : C.std}`, borderRadius: 9, boxShadow: sim ? "0 0 16px color-mix(in srgb, var(--hm-sim) 18%, transparent)" : "0 0 16px color-mix(in srgb, var(--hm-cyan) 14.0%, transparent)" }}>
            <span>{n}{sim && <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 5, background: C.sim, marginLeft: 8, verticalAlign: "middle", boxShadow: "0 0 8px color-mix(in srgb, var(--hm-sim) 70%, transparent)" }} />}</span>
          </div>
        );
      })}
    </div>
  );
}
