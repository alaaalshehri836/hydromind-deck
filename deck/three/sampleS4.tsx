"use client";
import { Fragment, type ReactNode } from "react";
import { STOPS, type Stop } from "./stops";
import { Label, UI } from "./panels";
import { Kicker, Panel, Reveal, Src } from "./ui";
import { TIER_COLORS } from "./DataCenter";
import type { Slide3D } from "./slides3d";

/* SAMPLE for approval (simplified direction): Section 4 in two screens, one idea each.
   Source of truth: report pp.18–19 (architecture), p.23 (sequence diagram), p.24 (design decisions). */

const arch = STOPS.find((s) => s.id === "architecture")!;
const stops = {
  layers: { ...arch, id: "s4-layers", tierPlain: true, tierNames: false, cam: [-8.5, 8.6, 12.5], look: [-3.4, 5.4, 1.2] } as Stop,
  flow: { ...STOPS.find((x) => x.id === "title")!, id: "s4-flow", section: 4, heat: "cooled", flow: 1, labels: false, cam: [0, 2.6, 11.5], look: [0, 1.0, -4] } as Stop,
};

const SIM = UI.simulated;
const dot = <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 5, background: SIM, marginLeft: 8, verticalAlign: "middle" }} />;
const Chip = ({ children, sim }: { children: ReactNode; sim?: boolean }) => (
  <span style={{ font: `500 20px ${UI.sans}`, color: UI.text, background: "rgba(255,255,255,.06)", border: `1px solid ${sim ? "rgba(255,176,32,.55)" : "rgba(255,255,255,.14)"}`, borderRadius: 10, padding: "6px 14px", whiteSpace: "nowrap" }}>
    {children}{sim && dot}
  </span>
);
const Big = ({ children, size = 48 }: { children: ReactNode; size?: number }) =>
  <div style={{ font: `800 ${size}px ${UI.sans}`, letterSpacing: -0.8, lineHeight: 1.1, color: UI.text, marginTop: 10 }}>{children}</div>;
const Lead = ({ children }: { children: ReactNode }) =>
  <div style={{ font: `400 24px ${UI.sans}`, lineHeight: 1.4, color: "#c8d6f0", marginTop: 12 }}>{children}</div>;
const SimLegend = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, font: `500 18px ${UI.sans}`, color: UI.muted }}>
    <span style={{ width: 10, height: 10, borderRadius: 5, background: SIM }} /> Simulated in the prototype
  </div>
);

const LAYERS = [
  { name: "Presentation layer", job: "What users see", chips: [["Dashboard"], ["Alerts"], ["Reports"]], note: "A web interface: opens in a browser, nothing to install" },
  { name: "Application layer", job: "Where the work happens", chips: [["Monitoring"], ["AI prediction", 1], ["Cooling simulation", 1], ["Smart alerts"], ["Reports"], ["Access control"]] },
  { name: "Data layer", job: "Where the data is kept", chips: [["Database"], ["Simulated data source", 1]], note: "Temperature, water use, workload, outside conditions, alerts" },
] as const;

const STEPS = [
  { n: 1, t: "Open the dashboard", d: "An authorised user, such as an operations engineer", c: "Monitoring Dashboard" },
  { n: 2, t: "Get the latest readings", d: "Temperature, water use and workload from the database", c: "Data Monitoring · Data Layer" },
  { n: 3, t: "Predict cooling needs", d: "From server workload and outside temperature", c: "AI Prediction Model", sim: true },
  { n: 4, t: "Simulate the cooling change", d: "Based on the prediction; no real equipment is changed", c: "Cooling Simulation", sim: true },
  { n: 5, t: "Check water use", d: "Against the threshold, and for unusual patterns", c: "Smart Alert System" },
];
const Card = ({ children, color = UI.line, w, style }: { children: ReactNode; color?: string; w?: number; style?: React.CSSProperties }) => (
  <div style={{ width: w, boxSizing: "border-box", background: "rgba(4,9,22,.9)", backdropFilter: "blur(12px)", border: `1px solid ${color}`, borderRadius: 16, padding: "20px 22px", boxShadow: "0 16px 40px rgba(0,0,0,.45)", ...style }}>{children}</div>
);
const ArrowR = ({ c = UI.cyan }: { c?: string }) => <div style={{ flex: "none", width: 44, textAlign: "center", font: `700 34px ${UI.sans}`, color: c }}>→</div>;

export const SAMPLE_S4: Slide3D[] = [
  {
    id: "s4-layers", section: 4, title: "System Architecture", clicks: 1, time: "0:40", stop: stops.layers,
    say: "HydroMind has three layers, each with one job: what users see, where the work happens, and where the data is kept. Separating them makes the system easier to maintain and update. Click: data moves from the database, through the application layer, to the screen.",
    render: (s) => (
      <Panel x={80} y={140} w={1000}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Kicker>System architecture</Kicker><Label kind="PROPOSED" /></div>
        <Big>HydroMind is built in three layers</Big>
        <Lead>Each layer has one job, which makes the system easier to maintain and update.</Lead>

        <div style={{ marginTop: 20, display: "grid", gap: 10 }}>
          {LAYERS.map((l, k) => (
            <div key={l.name} style={{ display: "flex", gap: 18, background: "rgba(255,255,255,.035)", borderRadius: 14, padding: "11px 20px 11px 0", borderLeft: `6px solid ${TIER_COLORS[k]}` }}>
              <div style={{ width: 54, flex: "none", textAlign: "center", font: `800 34px ${UI.sans}`, color: TIER_COLORS[k], lineHeight: 1.1 }}>{k + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                  <span style={{ font: `700 28px ${UI.sans}`, color: UI.text }}>{l.name}</span>
                  <span style={{ font: `500 22px ${UI.sans}`, color: TIER_COLORS[k] }}>{l.job}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
                  {l.chips.map(([c, sim]) => <Chip key={c} sim={!!sim}>{c}</Chip>)}
                </div>
                {"note" in l && l.note && <div style={{ font: `400 18px ${UI.sans}`, color: UI.muted, marginTop: 8 }}>{l.note}</div>}
              </div>
            </div>
          ))}
        </div>

        <Reveal at={1} step={s} style={{ marginTop: 16 }}>
          <div style={{ font: `600 16px ${UI.mono}`, letterSpacing: 3, color: UI.cyan }}>HOW DATA MOVES</div>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", rowGap: 8, marginTop: 10, font: `600 22px ${UI.sans}`, color: UI.text }}>
            <span style={{ color: TIER_COLORS[2] }}>Readings stored</span><span style={{ color: UI.muted, margin: "0 12px" }}>→</span>
            <span style={{ color: TIER_COLORS[1] }}>Processed and analysed</span><span style={{ color: UI.muted, margin: "0 12px" }}>→</span>
            <span style={{ color: TIER_COLORS[0] }}>Shown to authorised users</span>
          </div>
        </Reveal>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
          <SimLegend /><Src>Report pp.18–19, 24</Src>
        </div>
      </Panel>
    ),
  },
  {
    id: "s4-flow", section: 4, title: "How the system works", clicks: 1, time: "0:30", stop: stops.flow,
    say: "This is our sequence diagram, simplified: one dashboard visit in five steps. Prediction and cooling change are simulated. Click: the alert decision; too high or unusual means an alert, otherwise no alert; either way the dashboard shows the results.",
    render: (s) => (
      <>
        <Panel x={80} y={140} w={1340}>
          <Kicker>Key design diagram · sequence diagram, simplified</Kicker>
          <Big size={46}>What happens when an engineer opens the dashboard</Big>
        </Panel>

        <div className="d3-panel" style={{ position: "absolute", left: 80, top: 372, width: 1760, display: "flex", alignItems: "stretch", animationDelay: ".75s" }}>
          {STEPS.map((st, k) => (
            <Fragment key={st.n}>
              {k > 0 && <div style={{ display: "flex", alignItems: "center" }}><ArrowR /></div>}
              <Card w={(1760 - 4 * 44) / 5} color={st.sim ? "rgba(255,176,32,.6)" : UI.line} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ font: `800 40px ${UI.sans}`, color: st.sim ? SIM : UI.cyan, lineHeight: 1 }}>{st.n}</div>
                <div style={{ font: `700 25px ${UI.sans}`, color: UI.text, lineHeight: 1.2, marginTop: 12 }}>{st.t}</div>
                <div style={{ font: `400 19px ${UI.sans}`, color: "#c8d6f0", lineHeight: 1.38, marginTop: 8, flex: 1 }}>{st.d}</div>
                <div style={{ font: `500 15px ${UI.mono}`, color: UI.muted, marginTop: 14 }}>{st.c}{st.sim && dot}</div>
              </Card>
            </Fragment>
          ))}
        </div>

        <Reveal at={1} step={s} style={{ position: "absolute", left: 80, top: 676, width: 1760 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <Card w={420}>
              <div style={{ font: `600 15px ${UI.mono}`, letterSpacing: 2, color: UI.cyan }}>AFTER STEP 5</div>
              <div style={{ font: `700 26px ${UI.sans}`, color: UI.text, marginTop: 8 }}>Is water use too high or unusual?</div>
            </Card>
            <ArrowR />
            <div style={{ display: "grid", gap: 12, width: 520 }}>
              <Card color="rgba(255,138,61,.7)" style={{ padding: "14px 20px" }}>
                <span style={{ font: `800 22px ${UI.sans}`, color: UI.warn }}>Yes</span>
                <span style={{ font: `500 22px ${UI.sans}`, color: UI.text, marginLeft: 14 }}>Send an alert to the engineer</span>
              </Card>
              <Card color="rgba(47,227,154,.6)" style={{ padding: "14px 20px" }}>
                <span style={{ font: `800 22px ${UI.sans}`, color: UI.pass }}>No</span>
                <span style={{ font: `500 22px ${UI.sans}`, color: UI.text, marginLeft: 14 }}>No alert needed</span>
              </Card>
            </div>
            <ArrowR />
            <Card w={560}>
              <div style={{ font: `700 26px ${UI.sans}`, color: UI.text }}>The dashboard shows the results</div>
              <div style={{ font: `400 19px ${UI.sans}`, color: "#c8d6f0", marginTop: 6 }}>Monitoring results, alerts and reports</div>
            </Card>
          </div>
        </Reveal>

        <div style={{ position: "absolute", left: 80, top: 924, display: "flex", gap: 32, alignItems: "center" }}>
          <SimLegend /><Src>Simplified from the UML sequence diagram, report p.23</Src>
        </div>
      </>
    ),
  },
];
