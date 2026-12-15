"use client";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { STOPS, type Stop } from "./stops";
import { Label, UI } from "./panels";
import { Kicker, Panel, Reveal, Src } from "./ui";
const TIER_UI = ["var(--hm-tier1)", "var(--hm-tier2)", "var(--hm-tier3)"];
import { SequenceDiagramClean } from "./sequence";
import type { Slide3D } from "./slides3d";

/* HydroMind deck, seven slides (D-027): one slide per required section, in the simplified direction (D-026).
   Same 3D room, camera stops, transitions and navigation as before. Every fact is from the project report (page numbers in Src). */

const S = (id: string) => STOPS.find((s) => s.id === id)!;
const TEAM = ["Bayader Alfaifi", "Maathr ALharthi", "Alaa Alshehri", "Rahaf Alharbi", "Ruwaida Alsubhi"];
const SIM = UI.simulated;          // orange is reserved for "simulated in the prototype"
const ALERT = "var(--hm-alert)";           // alerts, heat and issues (never orange)

/* ---------- camera stops (unchanged positions from the approved deck; no automatic rack selection) ---------- */
const aisle = { ...S("title"), heat: "cooled", flow: 1, labels: false } as const;
const stops = {
  title: S("title"),
  problem: S("problem"),
  objectives: S("objectives"),
  users: { ...S("objectives"), id: "users", section: 3, cam: [-0.7, 1.8, 9.7], look: [1.4, 1.55, 1.2], heat: "cooled", flow: 0.8, labels: false } as Stop,
  requirements: { ...S("requirements"), select: undefined, cam: [-1.3, 1.7, 8.6], look: [0.2, 1.45, 3.2] } as Stop,
  layers: { ...S("architecture"), tierPlain: true, tierNames: false, cam: [-8.5, 8.6, 12.5], look: [-3.4, 5.4, 1.2] } as Stop,
  steps: { ...aisle, id: "steps", section: 4, cam: [0, 2.6, 11.5], look: [0, 1.0, -4] } as Stop,
  uml: { ...aisle, id: "uml", section: 4, cam: [0, 3.4, 12.5], look: [0, 1.2, -4] } as Stop,
  prototype: { ...S("prototype"), screen: "blank" } as Stop,
  features: { ...S("prototype"), id: "features", screen: "blank" } as Stop,
  testing: { ...S("testing"), screen: "blank" } as Stop,
  issues: { ...S("testing"), id: "issues", screen: "blank", cam: [-0.1, 1.7, 0.6] } as Stop,
  reflection: { ...S("title"), id: "reflection", section: 7, heat: "cooled", flow: 0.8, cam: [0.3, 1.6, 10.6], look: [0.7, 1.4, -3] } as Stop,
  future: { ...S("future"), hideSensorLabel: true } as Stop,
};

/* ---------- small kit ---------- */
const Big = ({ children, size = 46 }: { children: ReactNode; size?: number }) =>
  <div style={{ font: `800 ${size}px ${UI.sans}`, letterSpacing: -0.8, lineHeight: 1.12, color: UI.text, marginTop: 10 }}>{children}</div>;
const Lead = ({ children, size = 23, style }: { children: ReactNode; size?: number; style?: CSSProperties }) =>
  <div style={{ font: `400 ${size}px ${UI.sans}`, lineHeight: 1.4, color: "var(--hm-body)", marginTop: 12, ...style }}>{children}</div>;
const Txt = ({ children, size = 20, color = "var(--hm-body)", style }: { children: ReactNode; size?: number; color?: string; style?: CSSProperties }) =>
  <div style={{ font: `400 ${size}px ${UI.sans}`, lineHeight: 1.38, color, ...style }}>{children}</div>;
const Dot = () => <span style={{ display: "inline-block", width: 11, height: 11, borderRadius: 6, background: SIM, marginLeft: 8, verticalAlign: "middle", boxShadow: "0 0 8px color-mix(in srgb, var(--hm-sim) 70%, transparent)" }} />;
const Chip = ({ children, sim, size = 20 }: { children: ReactNode; sim?: boolean; size?: number }) => (
  <span style={{ font: `500 ${size}px ${UI.sans}`, color: UI.text, background: "rgba(var(--hm-ink), .06)", border: `1px solid ${sim ? "color-mix(in srgb, var(--hm-sim) 60%, transparent)" : "rgba(var(--hm-ink), .14)"}`, borderRadius: 10, padding: "6px 14px", whiteSpace: "nowrap" }}>{children}{sim && <Dot />}</span>
);
const FR = ({ children }: { children: ReactNode }) =>
  <span style={{ font: `700 15px ${UI.mono}`, color: "var(--hm-id)", border: "1.5px solid var(--hm-id)", borderRadius: 999, padding: "2px 9px", whiteSpace: "nowrap" }}>{children}</span>;
/** The one explanation of the orange dot, wherever it is used. */
const SimKey = ({ style }: { style?: CSSProperties }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, border: `1.5px solid ${SIM}`, background: "color-mix(in srgb, var(--hm-sim) 8%, transparent)", borderRadius: 10, padding: "8px 16px", ...style }}>
    <span style={{ width: 12, height: 12, borderRadius: 6, background: SIM, boxShadow: "0 0 8px color-mix(in srgb, var(--hm-sim) 70%, transparent)", flex: "none" }} />
    <span style={{ font: `700 18px ${UI.sans}`, color: SIM, whiteSpace: "nowrap" }}>Simulated in the prototype</span>
    <span style={{ font: `400 17px ${UI.sans}`, color: "var(--hm-simtext)", whiteSpace: "nowrap" }}>shown with sample data · not implemented or operational</span>
  </div>
);
const Card = ({ children, color = UI.line, w, style }: { children: ReactNode; color?: string; w?: number | string; style?: CSSProperties }) => (
  <div style={{ width: w, boxSizing: "border-box", background: "rgba(var(--hm-bg1), .9)", backdropFilter: "blur(12px)", border: `1px solid ${color}`, borderRadius: 16, padding: "20px 22px", boxShadow: "0 16px 40px rgba(var(--hm-shade), calc(.45 * var(--hm-shade-k)))", ...style }}>{children}</div>
);
const Row = ({ color, n, children, style }: { color: string; n: ReactNode; children: ReactNode; style?: CSSProperties }) => (
  <div style={{ display: "flex", gap: 16, background: "rgba(var(--hm-ink), .035)", borderRadius: 14, padding: "12px 20px 12px 0", borderLeft: `6px solid ${color}`, ...style }}>
    <div style={{ width: 50, flex: "none", textAlign: "center", font: `800 30px ${UI.sans}`, color, lineHeight: 1.15 }}>{n}</div>
    <div style={{ flex: 1 }}>{children}</div>
  </div>
);
const Head = ({ children, sub, color = UI.text }: { children: ReactNode; sub?: ReactNode; color?: string }) => (
  <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
    <span style={{ font: `700 25px ${UI.sans}`, color }}>{children}</span>
    {sub && <span style={{ font: `500 20px ${UI.sans}`, color: UI.muted }}>{sub}</span>}
  </div>
);
const ArrowR = ({ c = UI.cyan }: { c?: string }) => <div style={{ flex: "none", width: 44, textAlign: "center", font: `700 34px ${UI.sans}`, color: c }}>→</div>;
const Between = ({ children, style }: { children: ReactNode; style?: CSSProperties }) =>
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", ...style }}>{children}</div>;

/* ---------- content tables ---------- */
const LAYERS = [
  { name: "Presentation layer", job: "What users see", chips: [["Dashboard"], ["Alerts"], ["Reports"]], note: "A web interface: opens in a browser, nothing to install" },
  { name: "Application layer", job: "Where the work happens", chips: [["Data monitoring"], ["AI prediction", 1], ["Cooling simulation", 1], ["Smart alerts"], ["Report generator"], ["Access control"]] },
  { name: "Data layer", job: "Where the data is kept", chips: [["Database"], ["Simulated data source", 1]], note: "Temperature, water use, workload, outside conditions, server and AI-task IDs, alerts" },
] as const;

/* verified against the sequence diagram, report p.23 (lifelines and messages) */
const STEPS = [
  { n: 1, t: "Open the dashboard", d: "The operations engineer opens the monitoring dashboard", c: "Monitoring Dashboard" },
  { n: 2, t: "Get the latest readings", d: "Temperature, water usage and workload are retrieved from the data layer", c: "Data Monitoring · Data Layer" },
  { n: 3, t: "Predict cooling needs", d: "The AI model predicts how much cooling each server needs", c: "AI Prediction Model", sim: true },
  { n: 4, t: "Simulate the cooling change", d: "The predicted requirement is turned into a simulated adjustment", c: "Cooling Simulation", sim: true },
  { n: 5, t: "Check water use", d: "Usage is checked against the threshold and for unusual patterns", c: "Smart Alert System" },
];


/* Short step names for the key beside the UML diagram (same five steps as STEPS, report p.23). */
const STEP_KEY = STEPS.map((s) => ({ n: s.n, t: s.t, sim: !!s.sim }));

const Section = ({ children, color = UI.cyan, style }: { children: ReactNode; color?: string; style?: CSSProperties }) =>
  <div style={{ font: `600 15px ${UI.mono}`, letterSpacing: 3, color, textTransform: "uppercase", ...style }}>{children}</div>;
const Status = ({ mark, color, head, children }: { mark: ReactNode; color: string; head: string; children: ReactNode }) => (
  <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
    <span style={{ width: 20, flex: "none", font: `800 18px ${UI.sans}`, color, textAlign: "center", lineHeight: 1.35 }}>{mark}</span>
    <div><span style={{ font: `700 17px ${UI.sans}`, color }}>{head}</span><Txt size={17} color="var(--hm-body2)">{children}</Txt></div>
  </div>
);
const DotMark = () => <span style={{ display: "inline-block", width: 12, height: 12, borderRadius: 6, background: SIM, boxShadow: "0 0 8px color-mix(in srgb, var(--hm-sim) 70%, transparent)" }} />;

/* Seven slides, one per required section (D-027). Every fact is from the project report; page numbers in Src. */
export const SLIDES_7: Slide3D[] = [
  /* ===== 1 · Project Title and Team Members ===== */
  {
    id: "title", section: 1, title: "Project Title and Team Members", clicks: 0, time: "0:15", stop: stops.title,
    say: "Good morning. We are team HydroMind; our project is a smart water-cooling monitoring system for AI data centres.",
    render: (_s, m) => (
      <div className="d3-panel" style={{ position: "absolute", left: 80, top: 124, width: 1320, padding: "32px 40px", borderRadius: 24, background: "linear-gradient(90deg, rgba(var(--hm-bg2), .9) 0%, rgba(var(--hm-bg2), .86) 84%, rgba(var(--hm-bg2), 0) 100%)", animationDelay: ".2s" }}>
        <img src={m.logo} alt="Umm Al-Qura University" style={{ height: 96, display: "block" }} />
        <div style={{ marginTop: 56, font: `600 18px ${UI.mono}`, letterSpacing: 4, color: UI.cyan }}>SE1201 · FINAL PROJECT</div>
        <div style={{ font: `800 132px ${UI.sans}`, letterSpacing: -4, lineHeight: 1, marginTop: 14, textShadow: "0 0 60px color-mix(in srgb, var(--hm-cyan) 25%, transparent)" }}>Hydro<span style={{ color: UI.cyan }}>Mind</span></div>
        <div style={{ font: `400 34px ${UI.sans}`, color: "var(--hm-sub)", marginTop: 14 }}>Smart Water Cooling for AI Data Centers</div>
        <div style={{ height: 2, width: 520, margin: "40px 0 24px", background: `linear-gradient(90deg, var(--hm-blue2), ${UI.cyan})` }} />
        <div style={{ font: `500 24px ${UI.sans}`, color: UI.text, display: "flex", gap: 26, flexWrap: "wrap" }}>{TEAM.map((n) => <span key={n} style={{ whiteSpace: "nowrap" }}>{n}</span>)}</div>
        <div style={{ font: `400 20px ${UI.sans}`, color: UI.muted, marginTop: 14 }}>Software Engineering Fundamentals (SE1201) · Dr. Omaima A. Fallatah · Umm Al-Qura University</div>
      </div>
    ),
  },

  /* ===== 2 · Problem Definition and Project Objectives ===== */
  {
    id: "problem", section: 2, title: "Problem Definition and Project Objectives", clicks: 2, time: "1:05", stop: stops.problem,
    say: "The problem, why it matters, and our problem statement. Click: why it matters. Click: our three objectives and the scope.",
    render: (s) => (<>
      <Panel x={80} y={140} w={900}>
        <Kicker>Problem definition</Kicker>
        <Big size={40}>Cooling AI servers uses a lot of water</Big>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 18, font: `700 22px ${UI.sans}` }}>
          <Chip size={21}>AI servers</Chip><span style={{ color: UI.muted }}>→</span>
          <Chip size={21}><span style={{ color: ALERT }}>Heat</span></Chip><span style={{ color: UI.muted }}>→</span>
          <Chip size={21}>Water-based cooling</Chip><span style={{ color: UI.muted }}>→</span>
          <Chip size={21}><span style={{ color: ALERT }}>Unnecessary water use</span></Chip>
        </div>
        <Lead size={22}>Cooling may run continuously, without adapting to the computing workload or the outside conditions.</Lead>
        <Reveal at={1} step={s} style={{ marginTop: 20 }}>
          <Section>Why it matters</Section>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 10 }}>
            <Card style={{ background: "rgba(var(--hm-ink), .04)", boxShadow: "none", padding: "16px 18px" }}>
              <div style={{ font: `800 40px ${UI.sans}`, lineHeight: 1 }}>≈ 27 billion L</div>
              <Txt size={18} style={{ marginTop: 8 }}>of freshwater used by Google in 2024 (7.2 billion gallons)</Txt>
            </Card>
            <Card style={{ background: "rgba(var(--hm-ink), .04)", boxShadow: "none", padding: "16px 18px" }}>
              <div style={{ font: `800 28px ${UI.sans}`, lineHeight: 1.1 }}>Saudi Arabia</div>
              <Txt size={18} style={{ marginTop: 8 }}>Hot climate and limited water: saving water is essential. Extra cooling water also raises costs.</Txt>
            </Card>
          </div>
          <div style={{ marginTop: 16, padding: "12px 18px", borderLeft: `4px solid ${ALERT}`, background: "color-mix(in srgb, var(--hm-alert) 8%, transparent)", borderRadius: 8 }}>
            <Kicker color={ALERT}>Problem statement</Kicker>
            <Txt size={19} color={UI.text} style={{ marginTop: 6 }}>“The main problem is the lack of an effective software solution to monitor cooling water consumption, identify excessive usage, and optimize cooling operations based on actual needs.”</Txt>
          </div>
        </Reveal>
        <Src>Report pp.4–6 · Google Environmental Report 2025, cited p.5</Src>
      </Panel>
      <Reveal at={2} step={s} style={{ position: "absolute", left: 1010, top: 140, width: 830 }}>
        <Panel x={0} y={0} w={830} delay={0}>
          <Between><Kicker>Project objectives</Kicker><Label kind="PROPOSED" /></Between>
          <Big size={34}>HydroMind: measure, control and reduce cooling water</Big>
          <Lead size={20}>A web-based monitoring system for AI data centres, with three objectives:</Lead>
          <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
            <Row color={UI.cyan} n="1"><Head sub="Monitoring dashboard">Monitor</Head><Txt size={19} style={{ marginTop: 4 }}>Show real-time temperature and water use for each server and AI task</Txt></Row>
            <Row color={SIM} n="2"><Head sub={<>Predictive cooling model<Dot /></>}>Predict</Head><Txt size={19} style={{ marginTop: 4 }}>An AI model predicts cooling needs from workload and outside temperature, so cooling runs only as much as needed</Txt></Row>
            <Row color={ALERT} n="3"><Head sub="Smart alerts">Alert</Head><Txt size={19} style={{ marginTop: 4 }}>Notify engineers when water use is too high or unusual, so they can act quickly</Txt></Row>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
            <div><div style={{ font: `700 18px ${UI.sans}`, color: UI.pass }}>✓ In scope</div><Txt size={17} style={{ marginTop: 4 }}>Monitoring dashboard · predictive cooling · smart alerts</Txt></div>
            <div><div style={{ font: `700 18px ${UI.sans}`, color: UI.fail }}>✗ Out of scope</div><Txt size={17} style={{ marginTop: 4 }}>Physical cooling equipment · automatic server shutdown · electricity optimisation</Txt></div>
          </div>
          <SimKey style={{ marginTop: 16 }} />
          <Src>Report pp.7–8</Src>
        </Panel>
      </Reveal>
    </>),
  },

  /* ===== 3 · Target Users and Key Functional and Non-functional Requirements ===== */
  {
    id: "requirements", section: 3, title: "Target Users and Key Requirements", clicks: 2, time: "1:00", stop: stops.requirements,
    say: "Three user groups and two personas. Click: seven functional requirements in four groups. Click: five non-functional requirements.",
    render: (s) => (<>
      <Panel x={80} y={140} w={760}>
        <Kicker>Target users</Kicker>
        <Big size={36}>Who will use HydroMind?</Big>
        <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
          <Row color={UI.cyan} n="1"><Head sub="Primary">Operations engineers & cooling technicians</Head><Txt size={18} style={{ marginTop: 4 }}>Watch temperatures and water use, spot unusual usage, respond to alerts</Txt></Row>
          <Row color="var(--hm-blue2)" n="2"><Head sub="Secondary">Data-centre & facility managers</Head><Txt size={18} style={{ marginTop: 4 }}>Review water-use reports to manage costs and cooling efficiency</Txt></Row>
          <Row color="var(--hm-violet)" n="3"><Head sub="Supporting">Sustainability officers</Head><Txt size={18} style={{ marginTop: 4 }}>Track water-saving efforts and sustainability goals</Txt></Row>
        </div>
        <Section style={{ marginTop: 20 }}>User personas</Section>
        <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
          {[["Nora, 28", "Operations Engineer", "A real-time dashboard and automatic alerts on abnormal water use"], ["Khaled, 35", "Facility Manager", "Water-use reports, historical usage data and AI predictions of cooling needs"]].map(([n, r, need]) => (
            <div key={n} style={{ background: "rgba(var(--hm-ink), .04)", borderRadius: 12, padding: "12px 16px" }}>
              <div style={{ font: `800 21px ${UI.sans}` }}>{n} <span style={{ font: `500 17px ${UI.sans}`, color: UI.cyan, marginLeft: 6 }}>{r}</span></div>
              <Txt size={17} style={{ marginTop: 4 }}><b style={{ color: UI.text }}>Needs:</b> {need}</Txt>
            </div>
          ))}
        </div>
        <Src>Report pp.5, 14</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 870, top: 140, width: 970 }}>
        <Panel x={0} y={0} w={970} delay={0}>
          <Kicker>Functional requirements · what the system must do</Kicker>
          <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
            {([
              ["Monitor", UI.cyan, [["FR1", "Show each server's temperature in real time"], ["FR2", "Show water use per server and per AI task in real time"]]],
              ["Predict & adjust", SIM, [["FR3", "Predict each server's cooling needs from workload and outside temperature", 1], ["FR4", "Adjust the cooling level to the predicted needs", 1]]],
              ["Alert", ALERT, [["FR5", "Alert engineers when water use passes a set threshold"], ["FR6", "Alert engineers when an unusual usage pattern is found"]]],
              ["Report", "var(--hm-violet)", [["FR7", "Generate water-use reports per server and per AI task"]]],
            ] as [string, string, [string, string, number?][]][]).map(([g, c, rows]) => (
              <div key={g} style={{ display: "flex", gap: 14, background: "rgba(var(--hm-ink), .035)", borderRadius: 12, padding: "8px 16px", borderLeft: `6px solid ${c}` }}>
                <div style={{ width: 150, flex: "none", font: `700 19px ${UI.sans}`, color: c, lineHeight: 1.5 }}>{g}</div>
                <div style={{ flex: 1 }}>
                  {rows.map(([id, t, sim]) => (
                    <div key={id} style={{ display: "flex", gap: 12, alignItems: "baseline", lineHeight: 1.5 }}>
                      <span style={{ width: 46, flex: "none", font: `700 17px ${UI.mono}`, color: "var(--hm-id)" }}>{id}</span>
                      <Txt size={19}>{t}{sim && <Dot />}</Txt>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Between style={{ marginTop: 12 }}><SimKey /><Src>Report p.12</Src></Between>
        </Panel>
      </Reveal>
      <Reveal at={2} step={s} style={{ position: "absolute", left: 870, top: 628, width: 970 }}>
        <Panel x={0} y={0} w={970} delay={0}>
          <Kicker>Non-functional requirements · how well it must work</Kicker>
          <div style={{ display: "grid", gap: 6, marginTop: 12 }}>
            {[["Performance", "Displays server temperatures, water data and alerts quickly"], ["Usability", "A simple, easy-to-use dashboard for engineers and managers"], ["Reliability", "Accurate, reliable monitoring data and cooling predictions"], ["Security", "Protects monitoring data; only authorised users can access it"], ["Availability", "Available whenever engineers and managers need to monitor cooling"]].map(([n, t], i) => (
              <div key={n} style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                <span style={{ width: 62, flex: "none", font: `700 16px ${UI.mono}`, color: UI.cyan }}>NFR{i + 1}</span>
                <span style={{ width: 140, flex: "none", font: `700 20px ${UI.sans}` }}>{n}</span>
                <Txt size={18}>{t}</Txt>
              </div>
            ))}
          </div>
          <Src>Report p.13</Src>
        </Panel>
      </Reveal>
    </>),
  },

  /* ===== 4 · System Architecture and Key Design Diagrams ===== */
  {
    id: "architecture", section: 4, title: "System Architecture and Key Design Diagrams", clicks: 1, time: "1:05", stop: stops.layers,
    say: "Three layers, each with one job. Click: the UML sequence diagram for one dashboard visit, in five numbered steps; steps 3 and 4 are simulated.",
    render: (s) => s === 0 ? (
      <Panel key="layers" x={80} y={140} w={1000}>
        <Between><Kicker>System architecture · three-tier</Kicker><Label kind="PROPOSED" /></Between>
        <Big size={40}>HydroMind is built in three layers</Big>
        <Lead size={21}>Each layer has one job, which makes the system easier to maintain and update.</Lead>
        <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
          {LAYERS.map((l, k) => (
            <Row key={l.name} color={TIER_UI[k]} n={k + 1} style={{ padding: "11px 20px 11px 0" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                <span style={{ font: `700 26px ${UI.sans}`, color: UI.text }}>{l.name}</span>
                <span style={{ font: `500 20px ${UI.sans}`, color: TIER_UI[k] }}>{l.job}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
                {l.chips.map(([c, sim]) => <Chip key={c} sim={!!sim} size={19}>{c}</Chip>)}
              </div>
              {"note" in l && l.note && <div style={{ font: `400 17px ${UI.sans}`, color: UI.muted, marginTop: 8 }}>{l.note}</div>}
            </Row>
          ))}
        </div>
        <Section style={{ marginTop: 16 }}>How data moves</Section>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", rowGap: 6, marginTop: 8, font: `600 21px ${UI.sans}` }}>
          <span style={{ color: TIER_UI[2] }}>Readings stored</span><span style={{ color: UI.muted, margin: "0 12px" }}>→</span>
          <span style={{ color: TIER_UI[1] }}>Processed and analysed</span><span style={{ color: UI.muted, margin: "0 12px" }}>→</span>
          <span style={{ color: TIER_UI[0] }}>Shown to authorised users</span>
        </div>
        <Between style={{ marginTop: 14 }}><SimKey /><Src>Report pp.18–19, 24</Src></Between>
      </Panel>
    ) : (
      <Panel key="uml" x={80} y={140} w={1760} delay={0} style={{ padding: "18px 30px 12px" }}>
        <Kicker>Key design diagram · UML sequence diagram</Kicker>
        <Big size={30}>One dashboard visit, across seven components</Big>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          {STEP_KEY.map((k) => (
            <span key={k.n} style={{ display: "inline-flex", alignItems: "center", gap: 8, font: `600 16px ${UI.sans}`, color: UI.text, background: "rgba(var(--hm-ink), .05)", border: `1px solid ${k.sim ? "color-mix(in srgb, var(--hm-sim) 60%, transparent)" : "rgba(var(--hm-ink), .14)"}`, borderRadius: 10, padding: "4px 12px 4px 5px" }}>
              <span style={{ width: 24, height: 24, borderRadius: 12, background: k.sim ? SIM : UI.cyan, color: "var(--hm-ontint)", display: "grid", placeItems: "center", font: `800 15px ${UI.sans}` }}>{k.n}</span>{k.t}{k.sim && <Dot />}
            </span>
          ))}
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, font: `600 16px ${UI.sans}`, color: UI.text, background: "color-mix(in srgb, var(--hm-alert) 8%, transparent)", border: "1px solid color-mix(in srgb, var(--hm-alert) 60%, transparent)", borderRadius: 10, padding: "4px 12px" }}>
            <span style={{ color: ALERT }}>Then:</span> excessive or unusual → alert · normal → no alert
          </span>
        </div>
        <div style={{ marginTop: 12, marginLeft: 34, width: 1632, transform: "scale(.96)", transformOrigin: "0 0", height: 636 }}>
          <SequenceDiagramClean />
        </div>
        <Between><SimKey /><Src>Redrawn from the report's diagram, p.23 · lifelines and messages unchanged</Src></Between>
      </Panel>
    ),
  },

  /* ===== 5 · Prototype Demonstration and Main Features ===== */
  {
    id: "prototype", section: 5, title: "Prototype Demonstration and Main Features", clicks: 2, time: "1:25", stop: stops.prototype,
    say: "The actual Figma screens, unaltered; there is no live demo. Dashboard, click, Alerts, click, Reports. The side panel says what each screen shows and what is simulated.",
    render: (s, m) => {
      const screens = [
        { name: "Dashboard", fig: "Figure 1 · p.20", src: m.dashboard, fr: ["FR1", "FR2", "FR5"], items: [
          <>Main view for <b>operations engineers</b></>,
          <><b>28.4 °C</b> average temperature · <b>12,560 L</b> total water · <b>3</b> active alerts</>,
          <>Server table: <b style={{ color: ALERT }}>SVR-004 at 31.2 °C is “Elevated”</b></>,
        ], status: [
          ["✓", UI.cyan, "In the prototype", "Dashboard layout and the clickable navigation bar to Alerts and Reports"],
          ["dot", SIM, "Simulated", "All readings: sample servers SVR-001 to SVR-005"],
        ] },
        { name: "Alerts", fig: "Figure 2 · p.21", src: m.alerts, fr: ["FR5", "FR6"], items: [
          <>Threshold-exceeded and unusual-pattern alerts</>,
          <>Usage against threshold, e.g. <b>SVR-004: 1,560 L / 1,200 L</b></>,
          <>The cooling-thresholds panel contains <b>filter fields only</b></>,
        ], status: [
          ["✓", UI.cyan, "In the prototype", "Alert list: threshold violations, unusual patterns and alert status"],
          ["dot", SIM, "Simulated", "Alert data"],
          ["✗", UI.fail, "Not working", "Filters and Acknowledge open the Dashboard instead"],
        ] },
        { name: "Reports", fig: "Figure 3 · p.22", src: m.reports, fr: ["FR3", "FR4", "FR7"], items: [
          <>Water use per AI task and per server, with charts and a table</>,
          <>Water usage vs predicted cooling need<Dot /></>,
          <>Predicted adjustment: Increase / Maintain / Decrease<Dot /></>,
        ], status: [
          ["dot", SIM, "Simulated", "Cooling prediction and adjustment: no trained model, no hardware control"],
          ["✗", UI.fail, "Not working", "“Per Server” toggle does not change the view"],
          ["?", UI.muted, "Not verified in testing", "Export Report: option shown on screen"],
        ] },
      ] as const;
      const sc = screens[Math.min(s, 2)];
      return (<>
        <div key={sc.name} className="d3-panel" style={{ position: "absolute", left: 80, top: 140, width: 1344, animationDelay: s === 0 ? "1.1s" : "0s" }}>
          <img src={sc.src} alt={`HydroMind ${sc.name} screen, Figma prototype`} style={{ width: 1344, height: 756, display: "block", borderRadius: 10, boxShadow: `0 0 0 1px ${UI.line}, 0 24px 70px rgba(var(--hm-shade), calc(.6 * var(--hm-shade-k))), 0 0 80px color-mix(in srgb, var(--hm-cyan) 18%, transparent)` }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, font: `400 17px ${UI.sans}`, color: UI.muted, background: "var(--hm-caption-bg)", boxShadow: "0 0 0 8px var(--hm-caption-bg)", borderRadius: 6 }}>
            <span>Actual Figma screen, unaltered · {sc.fig} · simulated data, no backend</span>
            <span>{["Dashboard", "Alerts", "Reports"].map((n) => <b key={n} style={{ marginLeft: 20, color: n === sc.name ? UI.cyan : UI.muted }}>{n}</b>)}</span>
          </div>
        </div>
        <Panel x={1452} y={140} w={388} delay={s === 0 ? 1.3 : 0} style={{ padding: "20px 22px" }}>
          <Kicker>Figma prototype · {Math.min(s, 2) + 1} / 3</Kicker>
          <div style={{ font: `800 36px ${UI.sans}`, marginTop: 4 }}>{sc.name}</div>
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}><Label kind="IN PROTOTYPE" /><Label kind="SIMULATED DATA" /></div>
          <Section style={{ marginTop: 16 }}>What it shows</Section>
          {sc.items.map((t, i) => (
            <div key={`${sc.name}${i}`} className="d3-in" style={{ marginTop: 10, animationDelay: `${0.15 * i}s`, borderLeft: `3px solid ${UI.line}`, paddingLeft: 12 }}>
              <Txt size={18} color="var(--hm-body2)">{t}</Txt>
            </div>
          ))}
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>{sc.fr.map((f) => <FR key={f}>{f}</FR>)}</div>
          <div className="d3-in" style={{ marginTop: 16, paddingTop: 12, borderTop: `1px solid ${UI.line}`, animationDelay: ".45s" }}>
            <Section>Implementation status</Section>
            {sc.status.map(([mk, c, h, t]) => <Status key={h} mark={mk === "dot" ? <DotMark /> : mk} color={c} head={h}>{t}</Status>)}
          </div>
        </Panel>
      </>);
    },
  },

  /* ===== 6 · Testing and Results ===== */
  {
    id: "testing", section: 6, title: "Testing and Results", clicks: 2, time: "1:25", stop: stops.testing,
    say: "Five test cases on the Figma prototype with simulated data. Click: four passed, one failed, and why TC03 failed. Click: the five issues we logged.",
    render: (s) => {
      const tc = [
        ["TC01", "FR1", "Server temperatures are displayed", "Temperatures for SVR-001 to SVR-005 and the 28.4 °C average shown", true],
        ["TC02", "FR2", "Water consumption data is displayed", "Per server on the Dashboard; per AI task on Reports", true],
        ["TC03", "FR3–4", "Cooling prediction and automatic adjustment (simulation)", "Prediction and Increase / Maintain / Decrease shown, but server values differ between screens", false],
        ["TC04", "FR5–6", "Water consumption alerts are displayed", "Both alert types shown, with each server's usage against its threshold", true],
        ["TC05", "FR7", "Water consumption reports are displayed", "Reports by server and AI task, with charts, a table and an export option", true],
      ] as const;
      const issues = [
        ["I-01", "TC03", "Same servers show different temperature and water values on Dashboard, Alerts and Reports", "Data inconsistency"],
        ["I-02", "TC03", "31.2 °C is “Elevated” on the Dashboard but “Normal” on Reports", "Data inconsistency"],
        ["I-03", "TC04", "Alert summary cards ≠ table: Threshold Exceeded 2 vs 3 · Unusual Pattern 1 vs 2 · Acknowledged Today 5 vs 2", "Data inconsistency"],
        ["I-04", "TC04", "Filters and Acknowledge go to the Dashboard instead of doing their action", "Navigation defect"],
        ["I-05", "TC05", "“Per Server” toggle is not linked and does not change the report view", "Non-functional element"],
      ] as const;
      const cell: CSSProperties = { padding: "8px 0", borderTop: "1px solid rgba(var(--hm-ink), .08)", font: `400 18px ${UI.sans}`, color: "var(--hm-head2)", lineHeight: 1.3 };
      return (
        <Panel x={80} y={140} w={1760} style={{ padding: "22px 30px 18px" }}>
          <Between style={{ alignItems: "flex-start" }}>
            <div>
              <Kicker>Testing method and results</Kicker>
              <Big size={38}>How we tested the prototype</Big>
            </div>
            <Reveal at={1} step={s}><div style={{ font: `800 44px ${UI.sans}`, whiteSpace: "nowrap", marginTop: 16 }}><span style={{ color: UI.pass }}>4 passed</span> · <span style={{ color: UI.fail }}>1 failed</span></div></Reveal>
          </Between>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <Chip size={18}>5 test cases, each linked to a requirement</Chip>
            <Chip size={18}>Run on the interactive Figma prototype with simulated data</Chip>
            <Chip size={18}>Actual result compared with expected</Chip>
            <Chip size={18}><span style={{ color: ALERT }}>Not tested:</span> live backend or physical hardware</Chip>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "80px 80px 500px 1fr 110px", columnGap: 20, marginTop: 12 }}>
            {["Test", "Req.", "What we tested", "Actual result", "Status"].map((h) => <div key={h} style={{ font: `700 14px ${UI.sans}`, letterSpacing: 1.5, color: UI.muted, textTransform: "uppercase", paddingBottom: 4 }}>{h}</div>)}
            {tc.map(([id, f, sc, act, pass]) => (<Fragment key={id}>
              <div style={{ ...cell, font: `700 18px ${UI.mono}`, color: pass || s < 1 ? UI.text : UI.fail }}>{id}</div>
              <div style={{ ...cell, font: `600 16px ${UI.mono}`, color: "var(--hm-id)" }}>{f}</div>
              <div style={cell}>{sc}</div>
              <div style={cell}><Reveal at={1} step={s}>{act}</Reveal></div>
              <div style={cell}><Reveal at={1} step={s}><span style={{ font: `800 18px ${UI.sans}`, color: pass ? UI.pass : UI.fail, ...(pass ? {} : { background: "color-mix(in srgb, var(--hm-fail) 15%, transparent)", border: `1.5px solid ${UI.fail}`, borderRadius: 6, padding: "2px 8px" }) }}>{pass ? "✓ PASS" : "✗ FAIL"}</span></Reveal></div>
            </Fragment>))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "640px 1fr", gap: 22, marginTop: 14 }}>
            <Reveal at={1} step={s}>
              <div style={{ padding: "10px 16px", borderLeft: `4px solid ${UI.fail}`, background: "color-mix(in srgb, var(--hm-fail) 8%, transparent)", borderRadius: 8 }}>
                <Kicker color={UI.fail}>Why TC03 failed</Kicker>
                <Txt size={18} color={UI.text} style={{ marginTop: 4 }}>The prediction and adjustment were shown, but the same servers (e.g. SVR-001, SVR-004) show different values on different screens: 31.2 °C is “Elevated” on the Dashboard but “Normal” in Reports.</Txt>
              </div>
              <div style={{ padding: "10px 16px", borderLeft: "4px solid var(--hm-id)", background: "color-mix(in srgb, var(--hm-id) 6%, transparent)", borderRadius: 8, marginTop: 12 }}>
                <Kicker color="var(--hm-id)">Notes on passed tests</Kicker>
                <Txt size={16} style={{ marginTop: 4 }}>TC01: only 5 of the 128 active servers listed · TC02: AI-task data only in Reports · TC04: summary counts ≠ table; filters and Acknowledge open the Dashboard · TC05: “Per Server” toggle not interactive; date range shows 2024</Txt>
              </div>
            </Reveal>
            <Reveal at={2} step={s}>
              <Kicker color={UI.fail}>Issue log · five issues</Kicker>
              <div style={{ marginTop: 4 }}>
                {issues.map(([id, t, d, type]) => (
                  <div key={id} style={{ display: "grid", gridTemplateColumns: "54px 52px 1fr 190px", gap: 12, alignItems: "baseline", padding: "5px 0", borderTop: "1px solid rgba(var(--hm-ink), .08)" }}>
                    <b style={{ font: `700 17px ${UI.mono}`, color: UI.fail }}>{id}</b>
                    <span style={{ font: `600 15px ${UI.mono}`, color: "var(--hm-id)" }}>{t}</span>
                    <Txt size={17} color={UI.text}>{d}</Txt>
                    <span style={{ font: `600 16px ${UI.sans}`, color: ALERT, textAlign: "right" }}>{type}</span>
                  </div>
                ))}
              </div>
              <Txt size={16} style={{ marginTop: 8 }}><b style={{ color: UI.cyan }}>Cause → fix:</b> the prototype's links and simulated data, not the intended design → one shared data source and corrected links.</Txt>
              <Txt size={16} color={UI.muted} style={{ marginTop: 4 }}>Also observed, not in the issue log: Reports “Total Water Saved: 12,560 L” equals Dashboard “Total Water Consumption: 12,560 L”.</Txt>
            </Reveal>
          </div>
          <Src>Report pp.27–29; observation from the Dashboard and Reports screens (pp.20, 22)</Src>
        </Panel>
      );
    },
  },

  /* ===== 7 · Reflection, Lessons Learned, and Future Improvements ===== */
  {
    id: "reflection", section: 7, title: "Reflection, Lessons Learned, and Future Improvements", clicks: 2, time: "1:05", stop: stops.future,
    say: "Four phases and four lessons. Click: the challenges we met and what remains incomplete. Click: five future improvements, and thank you.",
    render: (s) => (<>
      <Panel x={80} y={140} w={1760} style={{ padding: "22px 30px 18px" }}>
        <Kicker>Reflection · from a real-world problem to a tested prototype</Kicker>
        <div style={{ display: "flex", alignItems: "stretch", gap: 0, marginTop: 12 }}>
          {[["Phase 1", "Problem definition"], ["Phase 2", "Requirements"], ["Phase 3", "System design"], ["Phase 4", "Prototype & testing"]].map(([p, n], i) => (
            <Fragment key={p}>
              {i > 0 && <ArrowR c={UI.muted} />}
              <div style={{ flex: 1, background: "rgba(var(--hm-ink), .04)", borderRadius: 12, padding: "8px 16px", borderTop: `3px solid ${["var(--hm-blue2)", "var(--hm-violet)", "var(--hm-sky)", UI.cyan][i]}` }}>
                <span style={{ font: `700 15px ${UI.mono}`, color: ["var(--hm-blue2)", "var(--hm-violet)", "var(--hm-sky)", UI.cyan][i] }}>{p.toUpperCase()}</span>
                <span style={{ font: `700 21px ${UI.sans}`, marginLeft: 12 }}>{n}</span>
              </div>
            </Fragment>
          ))}
        </div>
        <Section style={{ marginTop: 16 }}>Lessons learned</Section>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginTop: 8 }}>
          {[["The full software life cycle", "From problem and requirements to architecture, UML, prototype and testing"], ["Traceability", "Linking TC01–TC05 to FR1–FR7 showed how clear requirements guide design and testing"], ["Consistent data, clear UI", "Keep data the same across screens and check workflows before building a backend"], ["Teamwork", "Tasks shared by five members, with regular peer reviews"]].map(([h, t], i) => (
            <div key={h}>
              <div style={{ font: `700 21px ${UI.sans}` }}><span style={{ color: UI.cyan, marginRight: 8 }}>{i + 1}</span>{h}</div>
              <Txt size={17} style={{ marginTop: 4 }}>{t}</Txt>
            </div>
          ))}
        </div>
        <Src>Report pp.10, 32</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 80, top: 512, width: 900 }}>
        <Panel x={0} y={0} w={900} delay={0} style={{ padding: "20px 28px 16px", borderTop: `2px solid ${ALERT}` }}>
          <Kicker color={ALERT}>Challenges · and how we handled them</Kicker>
          {[
            ["No real data-centre data", "Built realistic simulated data: SVR-001 to SVR-005, four AI workloads"],
            ["Data differed between screens (TC03, TC04)", "Logged I-01 to I-05; defined one data schema for a single shared source"],
            ["Some controls did nothing", "Documented as limitations; full interactivity is the next phase"],
          ].map(([h, f]) => (
            <div key={h} style={{ marginTop: 10 }}>
              <div style={{ font: `700 20px ${UI.sans}` }}>{h}</div>
              <Txt size={17}><span style={{ color: UI.pass }}>→ </span>{f}</Txt>
            </div>
          ))}
          <Section color={ALERT} style={{ marginTop: 16 }}>What remains incomplete · limitations</Section>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
            {["Simulated data", "No hardware integration", "Simulated cooling adjustments", "Limited AI prediction", "Limited interactivity", "Limited scope"].map((t) => <Chip key={t} size={17}>{t}</Chip>)}
          </div>
          <Src>Report pp.31, 33</Src>
        </Panel>
      </Reveal>
      <Reveal at={2} step={s} style={{ position: "absolute", left: 1010, top: 512, width: 830 }}>
        <Panel x={0} y={0} w={830} delay={0} style={{ padding: "20px 28px 16px", borderTop: `2px dashed ${UI.future}` }}>
          <Between><Kicker color={UI.future}>Future improvements · not built yet</Kicker><Label kind="FUTURE" /></Between>
          {[["Live sensors and a backend", "IoT sensors, water-flow meters, BMS, time-series database"], ["A trained prediction model", "Historical workloads and Saudi climate data"], ["Full interactivity", "Working filters, Acknowledge, Per Server / Per AI Task views"], ["Role-based access and login", "Engineers, facility managers, sustainability officers"], ["Export and more metrics", "One-click PDF / CSV reports; PUE alongside WUE"]].map(([h, t], i) => (
            <div key={h} style={{ display: "flex", gap: 12, marginTop: 8, alignItems: "baseline" }}>
              <span style={{ font: `800 19px ${UI.sans}`, color: UI.future, width: 18, flex: "none" }}>{i + 1}</span>
              <div><span style={{ font: `700 19px ${UI.sans}` }}>{h}</span><Txt size={16}>{t}</Txt></div>
            </div>
          ))}
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${UI.line}`, textAlign: "center" }}>
            <div style={{ font: `800 30px ${UI.sans}` }}>Hydro<span style={{ color: UI.cyan }}>Mind</span>: Measure · Control · Reduce</div>
            <div style={{ font: `600 22px ${UI.sans}`, color: "var(--hm-body)", marginTop: 4 }}>Thank you · Questions?</div>
          </div>
        </Panel>
      </Reveal>
    </>),
  },
];
export const TOTAL_CLICKS_7 = SLIDES_7.reduce((a, s) => a + s.clicks, 0);
