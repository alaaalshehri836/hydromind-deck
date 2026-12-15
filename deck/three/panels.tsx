"use client";
import type { Server } from "../content/servers";
import { mix } from "./theme";

/* HTML panels that float in the 3D room. Data only from the report; every panel says where it comes from. */

export const UI = {
  navy: "var(--hm-navy)", glass: "var(--hm-glass)", line: "var(--hm-line)",
  text: "var(--hm-text)", muted: "var(--hm-muted)", blue: "var(--hm-blue)", cyan: "var(--hm-cyan)",
  proposed: "var(--hm-proposed)", prototype: "var(--hm-cyan)", simulated: "var(--hm-sim)", future: "var(--hm-future)",
  pass: "var(--hm-pass)", fail: "var(--hm-fail)", warn: "var(--hm-warn)",
  mono: "'JetBrains Mono', ui-monospace, monospace", sans: "Inter, system-ui, sans-serif",
};

export function Label({ kind }: { kind: "PROPOSED" | "IN PROTOTYPE" | "SIMULATED" | "SIMULATED DATA" | "FUTURE" }) {
  const c = kind === "PROPOSED" ? UI.proposed : kind === "IN PROTOTYPE" ? UI.prototype : kind === "FUTURE" ? UI.future : UI.simulated;
  return <span style={{ font: `700 11px ${UI.sans}`, letterSpacing: 1.5, color: c, border: `1.5px ${kind === "FUTURE" ? "dashed" : "solid"} ${c}`, borderRadius: 999, padding: "2px 9px", whiteSpace: "nowrap" }}>{kind}</span>;
}

export function Tag({ id, status, showTemp, tempC }: { id: string; status: string; showTemp: boolean; tempC: number }) {
  const c = status === "Elevated" ? UI.warn : UI.cyan;
  return (
    <div style={{ pointerEvents: "none", display: "flex", alignItems: "center", gap: 6, font: `600 12px ${UI.mono}`, color: UI.text, background: "rgba(var(--hm-bg2), 0.82)", border: `1px solid ${c}`, borderRadius: 6, padding: "3px 8px", whiteSpace: "nowrap" }}>
      <span style={{ width: 7, height: 7, borderRadius: 9, background: c, boxShadow: `0 0 8px ${c}` }} />{id}
      {showTemp && <span style={{ color: c }}>{tempC.toFixed(1)}°C</span>}
    </div>
  );
}

export function InfoPanel({ server, source, onClose }: { server: Server; source: string; onClose: () => void }) {
  const hot = server.status === "Elevated";
  const c = hot ? UI.warn : UI.cyan;
  const bar = (v: number, max: number, col: string) => (
    <div style={{ height: 6, borderRadius: 3, background: "rgba(var(--hm-ink), 0.08)", marginTop: 6 }}>
      <div style={{ width: `${Math.min(100, (v / max) * 100)}%`, height: "100%", borderRadius: 3, background: col, boxShadow: `0 0 10px ${col}` }} />
    </div>
  );
  return (
    <div data-interactive style={{ width: 290, font: `400 14px ${UI.sans}`, color: UI.text, background: UI.glass, backdropFilter: "blur(10px)", border: `1px solid ${UI.line}`, borderTop: `3px solid ${c}`, borderRadius: 12, padding: "14px 16px 12px", boxShadow: `0 10px 40px rgba(var(--hm-shade), calc(.5 * var(--hm-shade-k))), 0 0 30px ${mix(c, 0.133)}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ font: `700 18px ${UI.mono}` }}>{server.id}</div>
        <button onClick={onClose} aria-label="Close panel" style={{ all: "unset", cursor: "pointer", color: UI.muted, fontSize: 18, padding: "0 4px" }}>×</button>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 6 }}><Label kind="SIMULATED DATA" /><Label kind="IN PROTOTYPE" /></div>
      <div style={{ marginTop: 14, color: UI.muted, fontSize: 12, letterSpacing: 1 }}>TEMPERATURE</div>
      <div style={{ font: `700 26px ${UI.mono}`, color: c }}>{server.tempC.toFixed(1)} °C</div>
      {bar(server.tempC - 20, 15, c)}
      <div style={{ marginTop: 12, color: UI.muted, fontSize: 12, letterSpacing: 1 }}>WATER CONSUMPTION</div>
      <div style={{ font: `700 26px ${UI.mono}` }}>{server.waterL.toLocaleString("en-US")} L</div>
      {bar(server.waterL, 2500, UI.blue)}
      <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: UI.muted, fontSize: 12, letterSpacing: 1 }}>COOLING STATUS</span>
        <span style={{ font: `700 13px ${UI.sans}`, color: hot ? "var(--hm-ontint-warm)" : "var(--hm-ontint-cool)", background: c, borderRadius: 999, padding: "2px 10px" }}>{server.status}</span>
      </div>
      <div style={{ marginTop: 12, paddingTop: 8, borderTop: "1px solid rgba(var(--hm-ink), 0.08)", color: UI.muted, fontSize: 11 }}>{source}</div>
    </div>
  );
}

export function TierLabel({ name, items, simulated }: { name: string; items: string[]; simulated: string[] }) {
  return (
    <div style={{ pointerEvents: "none", textAlign: "center", font: `500 13px ${UI.sans}`, color: UI.text, whiteSpace: "nowrap" }}>
      <div style={{ font: `700 15px ${UI.sans}`, letterSpacing: 2, textTransform: "uppercase", color: "#bcd6ff" }}>{name}</div>
      <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 6, width: 980 }}>
        {items.map((it) => {
          const sim = simulated.includes(it);
          return <span key={it} style={{ background: "rgba(5,12,30,.85)", border: `1px solid ${sim ? UI.simulated : UI.line}`, color: sim ? UI.simulated : UI.text, borderRadius: 6, padding: "3px 8px" }}>{it}{sim ? " · SIMULATED" : ""}</span>;
        })}
      </div>
    </div>
  );
}

const TESTS = [
  { id: "TC01", fr: "FR1", what: "Temperatures", pass: true },
  { id: "TC02", fr: "FR2", what: "Water consumption", pass: true },
  { id: "TC03", fr: "FR3–4", what: "Prediction & adjustment", pass: false },
  { id: "TC04", fr: "FR5–6", what: "Alerts", pass: true },
  { id: "TC05", fr: "FR7", what: "Reports", pass: true },
];
/* Issue log, wording from report p.29 */
const ISSUES = [
  { id: "I-01", tc: "TC03", type: "Data inconsistency", text: "Same servers show different temperature and water values on Dashboard, Alerts and Reports" },
  { id: "I-02", tc: "TC03", type: "Data inconsistency", text: "31.2 °C is \u201cElevated\u201d on Dashboard but \u201cNormal\u201d on Reports" },
  { id: "I-03", tc: "TC04", type: "Data inconsistency", text: "Alert summary counts wrong: Threshold Exceeded 2 vs 3 · Unusual Pattern 1 vs 2 · Acknowledged Today 5 vs 2" },
  { id: "I-04", tc: "TC04", type: "Navigation defect", text: "Filters and Acknowledge button go to the Dashboard instead of performing their action" },
  { id: "I-05", tc: "TC05", type: "Non-functional element", text: "\u201cPer Server\u201d toggle is not linked and does not change the report view" },
];
export function IssueLog() {
  return (
    <div style={{ marginTop: 16, textAlign: "left", display: "grid", gap: 5 }}>
      <div style={{ color: UI.muted, fontSize: 13, letterSpacing: 1.5, textAlign: "center" }}>ISSUES FOUND · 5 DOCUMENTED</div>
      {ISSUES.map((x) => (
        <div key={x.id} style={{ display: "grid", gridTemplateColumns: "54px 52px 1fr 170px", gap: 10, alignItems: "center", font: `400 13px ${UI.sans}`, background: "rgba(5,12,30,.7)", border: `1px solid ${UI.line}`, borderRadius: 6, padding: "4px 10px" }}>
          <b style={{ font: `700 13px ${UI.mono}`, color: UI.fail }}>{x.id}</b>
          <span style={{ font: `600 12px ${UI.mono}`, color: UI.muted }}>{x.tc}</span>
          <span>{x.text}</span>
          <span style={{ color: UI.simulated, fontSize: 12, textAlign: "right" }}>{x.type}</span>
        </div>
      ))}
      <div style={{ color: UI.muted, fontSize: 12, textAlign: "center", marginTop: 2 }}>Cause: prototype linking and simulated data, not the intended design → one shared data source + corrected links</div>
    </div>
  );
}

export function TestingWall() {
  return (
    <div style={{ width: 900, font: `400 15px ${UI.sans}`, color: UI.text, textAlign: "center" }}>
      <div style={{ color: UI.muted, fontSize: 14, letterSpacing: 1 }}>Run on the Figma prototype · simulated data · no backend or hardware testing</div>
      <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
        {TESTS.map((t) => {
          const c = t.pass ? UI.pass : UI.fail;
          return (
            <div key={t.id} style={{ flex: 1, border: `1.5px solid ${c}`, borderRadius: 10, padding: "12px 6px", background: t.pass ? "rgba(47,227,154,.06)" : "color-mix(in srgb, var(--hm-fail) 14.0%, transparent)", boxShadow: t.pass ? "none" : `0 0 24px ${mix(UI.fail, 0.4)}` }}>
              <div style={{ font: `700 18px ${UI.mono}` }}>{t.id}</div>
              <div style={{ color: UI.muted, fontSize: 13 }}>{t.fr} · {t.what}</div>
              <div style={{ font: `800 20px ${UI.sans}`, color: c, marginTop: 6 }}>{t.pass ? "✓ PASS" : "✗ FAIL"}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 14, font: `800 28px ${UI.sans}` }}><span style={{ color: UI.pass }}>4 passed</span> · <span style={{ color: UI.fail }}>1 failed</span></div>
      <IssueLog />
    </div>
  );
}
