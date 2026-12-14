"use client";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { STOPS, type Stop } from "./stops";
import { Label, UI } from "./panels";
import { Kicker, Panel, Reveal, Src } from "./ui";
import { TIER_COLORS } from "./DataCenter";
import { SequenceDiagram } from "./sequence";
import type { Slide3D } from "./slides3d";

/* HydroMind deck, simplified direction (D-026): seven sections, 14 screens, one idea per screen, large text.
   Same 3D room, camera stops, transitions and navigation as before. Every fact is from the project report (page numbers in Src). */

const S = (id: string) => STOPS.find((s) => s.id === id)!;
const TEAM = ["Bayader Alfaifi", "Maathr ALharthi", "Alaa Alshehri", "Rahaf Alharbi", "Ruwaida Alsubhi"];
const SIM = UI.simulated;          // orange is reserved for "simulated in the prototype"
const ALERT = "#ff6b8b";           // alerts, heat and issues (never orange)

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
  <div style={{ font: `400 ${size}px ${UI.sans}`, lineHeight: 1.4, color: "#c8d6f0", marginTop: 12, ...style }}>{children}</div>;
const Txt = ({ children, size = 20, color = "#c8d6f0", style }: { children: ReactNode; size?: number; color?: string; style?: CSSProperties }) =>
  <div style={{ font: `400 ${size}px ${UI.sans}`, lineHeight: 1.38, color, ...style }}>{children}</div>;
const Dot = () => <span style={{ display: "inline-block", width: 11, height: 11, borderRadius: 6, background: SIM, marginLeft: 8, verticalAlign: "middle", boxShadow: "0 0 8px rgba(255,176,32,.7)" }} />;
const Chip = ({ children, sim, size = 20 }: { children: ReactNode; sim?: boolean; size?: number }) => (
  <span style={{ font: `500 ${size}px ${UI.sans}`, color: UI.text, background: "rgba(255,255,255,.06)", border: `1px solid ${sim ? "rgba(255,176,32,.6)" : "rgba(255,255,255,.14)"}`, borderRadius: 10, padding: "6px 14px", whiteSpace: "nowrap" }}>{children}{sim && <Dot />}</span>
);
const FR = ({ children }: { children: ReactNode }) =>
  <span style={{ font: `700 15px ${UI.mono}`, color: "#9fb6e8", border: "1.5px solid #9fb6e8", borderRadius: 999, padding: "2px 9px", whiteSpace: "nowrap" }}>{children}</span>;
/** The one explanation of the orange dot, wherever it is used. */
const SimKey = ({ style }: { style?: CSSProperties }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, border: `1.5px solid ${SIM}`, background: "rgba(255,176,32,.08)", borderRadius: 10, padding: "8px 16px", ...style }}>
    <span style={{ width: 12, height: 12, borderRadius: 6, background: SIM, boxShadow: "0 0 8px rgba(255,176,32,.7)", flex: "none" }} />
    <span style={{ font: `700 18px ${UI.sans}`, color: SIM, whiteSpace: "nowrap" }}>Simulated in the prototype</span>
    <span style={{ font: `400 17px ${UI.sans}`, color: "#e8d6b0", whiteSpace: "nowrap" }}>shown with sample data · not implemented or operational</span>
  </div>
);
const Card = ({ children, color = UI.line, w, style }: { children: ReactNode; color?: string; w?: number | string; style?: CSSProperties }) => (
  <div style={{ width: w, boxSizing: "border-box", background: "rgba(4,9,22,.9)", backdropFilter: "blur(12px)", border: `1px solid ${color}`, borderRadius: 16, padding: "20px 22px", boxShadow: "0 16px 40px rgba(0,0,0,.45)", ...style }}>{children}</div>
);
const Row = ({ color, n, children, style }: { color: string; n: ReactNode; children: ReactNode; style?: CSSProperties }) => (
  <div style={{ display: "flex", gap: 16, background: "rgba(255,255,255,.035)", borderRadius: 14, padding: "12px 20px 12px 0", borderLeft: `6px solid ${color}`, ...style }}>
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

export const SLIDES_V2: Slide3D[] = [
  /* ===== Section 1 ===== */
  {
    id: "title", section: 1, title: "Project Title and Team Members", clicks: 0, time: "0:10", stop: stops.title,
    say: "Good morning. We are team HydroMind; our project is a smart water-cooling monitoring system for AI data centres.",
    render: (_s, m) => (
      <div className="d3-panel" style={{ position: "absolute", left: 80, top: 124, width: 1320, padding: "32px 40px", borderRadius: 24, background: "linear-gradient(90deg, rgba(3,7,18,.9) 0%, rgba(3,7,18,.86) 84%, rgba(3,7,18,0) 100%)", animationDelay: ".2s" }}>
        <img src={m.logo} alt="Umm Al-Qura University" style={{ height: 96, display: "block" }} />
        <div style={{ marginTop: 56, font: `600 18px ${UI.mono}`, letterSpacing: 4, color: UI.cyan }}>SE1201 · FINAL PROJECT</div>
        <div style={{ font: `800 132px ${UI.sans}`, letterSpacing: -4, lineHeight: 1, marginTop: 14, textShadow: "0 0 60px rgba(47,211,255,.25)" }}>Hydro<span style={{ color: UI.cyan }}>Mind</span></div>
        <div style={{ font: `400 34px ${UI.sans}`, color: "#c9d8f5", marginTop: 14 }}>Smart Water Cooling for AI Data Centers</div>
        <div style={{ height: 2, width: 520, margin: "40px 0 24px", background: `linear-gradient(90deg, #5b8cff, ${UI.cyan})` }} />
        <div style={{ font: `500 24px ${UI.sans}`, color: UI.text, display: "flex", gap: 26, flexWrap: "wrap" }}>{TEAM.map((n) => <span key={n} style={{ whiteSpace: "nowrap" }}>{n}</span>)}</div>
        <div style={{ font: `400 20px ${UI.sans}`, color: UI.muted, marginTop: 14 }}>Software Engineering Fundamentals (SE1201) · Dr. Omaima A. Fallatah · Umm Al-Qura University</div>
      </div>
    ),
  },

  /* ===== Section 2 ===== */
  {
    id: "problem", section: 2, title: "The Problem", clicks: 2, time: "0:40", stop: stops.problem,
    say: "AI servers get hot, and many data centres cool them with water. The problem: cooling often runs at the same level whatever the workload. Click: why it matters, in numbers and for Saudi Arabia. Click: our problem statement.",
    render: (s) => (
      <Panel x={80} y={140} w={920}>
        <Kicker>Problem definition</Kicker>
        <Big>Cooling AI servers uses a lot of water</Big>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 20, font: `700 23px ${UI.sans}` }}>
          <Chip size={22}>AI servers</Chip><span style={{ color: UI.muted }}>→</span>
          <Chip size={22}><span style={{ color: ALERT }}>Heat</span></Chip><span style={{ color: UI.muted }}>→</span>
          <Chip size={22}>Water-based cooling</Chip><span style={{ color: UI.muted }}>→</span>
          <Chip size={22}><span style={{ color: ALERT }}>Unnecessary water use</span></Chip>
        </div>
        <Lead>Cooling may run continuously, without adapting to the computing workload or the outside conditions.</Lead>
        <Reveal at={1} step={s} style={{ marginTop: 22 }}>
          <div style={{ font: `600 16px ${UI.mono}`, letterSpacing: 3, color: UI.cyan }}>WHY IT MATTERS</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 10 }}>
            <Card style={{ background: "rgba(255,255,255,.04)", boxShadow: "none" }}>
              <div style={{ font: `800 44px ${UI.sans}`, lineHeight: 1 }}>≈ 27 billion L</div>
              <Txt size={19} style={{ marginTop: 8 }}>of freshwater used by Google in 2024 (7.2 billion gallons)</Txt>
            </Card>
            <Card style={{ background: "rgba(255,255,255,.04)", boxShadow: "none" }}>
              <div style={{ font: `800 30px ${UI.sans}`, lineHeight: 1.1 }}>Saudi Arabia</div>
              <Txt size={19} style={{ marginTop: 8 }}>Hot climate and limited water: saving water is essential. Extra cooling water also raises costs.</Txt>
            </Card>
          </div>
        </Reveal>
        <Reveal at={2} step={s}>
          <div style={{ marginTop: 18, padding: "14px 20px", borderLeft: `4px solid ${ALERT}`, background: "rgba(255,107,139,.08)", borderRadius: 8 }}>
            <Kicker color={ALERT}>Problem statement</Kicker>
            <Txt size={21} color={UI.text} style={{ marginTop: 6 }}>“The main problem is the lack of an effective software solution to monitor cooling water consumption, identify excessive usage, and optimize cooling operations based on actual needs.”</Txt>
          </div>
        </Reveal>
        <Src>Report pp.4–6 · Google Environmental Report 2025, cited p.5</Src>
      </Panel>
    ),
  },
  {
    id: "objectives", section: 2, title: "Project Objectives", clicks: 1, time: "0:30", stop: stops.objectives,
    say: "HydroMind's objectives follow the problem statement: monitor, predict and alert. Click: what is inside and outside our scope.",
    render: (s) => (
      <Panel x={80} y={140} w={980}>
        <Between><Kicker>Project objectives</Kicker><Label kind="PROPOSED" /></Between>
        <Big>HydroMind: measure, control and reduce cooling water</Big>
        <Lead>A web-based monitoring system for AI data centres, with three objectives:</Lead>
        <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
          <Row color={UI.cyan} n="1"><Head sub="Monitoring dashboard">Monitor</Head><Txt style={{ marginTop: 4 }}>Show real-time temperature and water use for each server and AI task</Txt></Row>
          <Row color={SIM} n="2"><Head sub={<>Predictive cooling model<Dot /></>}>Predict</Head><Txt style={{ marginTop: 4 }}>An AI model predicts cooling needs from workload and outside temperature, so cooling runs only as much as needed</Txt></Row>
          <Row color={ALERT} n="3"><Head sub="Smart alerts">Alert</Head><Txt style={{ marginTop: 4 }}>Notify engineers when water use is too high or unusual, so they can act quickly</Txt></Row>
        </div>
        <Reveal at={1} step={s} style={{ marginTop: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div><div style={{ font: `700 19px ${UI.sans}`, color: UI.pass }}>✓ In scope</div><Txt size={18} style={{ marginTop: 4 }}>Monitoring dashboard · predictive cooling · smart alerts</Txt></div>
            <div><div style={{ font: `700 19px ${UI.sans}`, color: UI.fail }}>✗ Out of scope</div><Txt size={18} style={{ marginTop: 4 }}>Physical cooling equipment · automatic server shutdown · electricity optimisation</Txt></div>
          </div>
        </Reveal>
        <Between style={{ marginTop: 16 }}><SimKey /><Src>Report pp.7–8</Src></Between>
      </Panel>
    ),
  },

  /* ===== Section 3 ===== */
  {
    id: "users", section: 3, title: "Target Users", clicks: 0, time: "0:20", stop: stops.users,
    say: "Three user groups. Our two personas, Nora and Khaled, stand for the first two.",
    render: () => (
      <Panel x={80} y={140} w={1000}>
        <Kicker>Target users</Kicker>
        <Big>Who will use HydroMind?</Big>
        <div style={{ display: "grid", gap: 10, marginTop: 20 }}>
          <Row color={UI.cyan} n="1"><Head sub="Primary">Operations engineers & cooling technicians</Head><Txt style={{ marginTop: 4 }}>Watch temperatures and water use, spot unusual usage and respond to alerts</Txt></Row>
          <Row color="#5b8cff" n="2"><Head sub="Secondary">Data-centre & facility managers</Head><Txt style={{ marginTop: 4 }}>Review reports per server and per AI task to manage costs and cooling efficiency</Txt></Row>
          <Row color="#a07bff" n="3"><Head sub="Supporting">Sustainability officers</Head><Txt style={{ marginTop: 4 }}>Track water-saving efforts and progress toward sustainability goals</Txt></Row>
        </div>
        <div style={{ font: `600 16px ${UI.mono}`, letterSpacing: 3, color: UI.cyan, marginTop: 22 }}>USER PERSONAS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 10 }}>
          {[["Nora, 28", "Operations Engineer", "A real-time dashboard and automatic alerts on abnormal water use"], ["Khaled, 35", "Facility Manager", "Consumption reports and AI predictions of cooling needs to plan resources"]].map(([n, r, need]) => (
            <div key={n} style={{ background: "rgba(255,255,255,.04)", borderRadius: 12, padding: "14px 18px" }}>
              <div style={{ font: `800 23px ${UI.sans}` }}>{n} <span style={{ font: `500 18px ${UI.sans}`, color: UI.cyan, marginLeft: 6 }}>{r}</span></div>
              <Txt size={18} style={{ marginTop: 6 }}><b style={{ color: UI.text }}>Needs:</b> {need}</Txt>
            </div>
          ))}
        </div>
        <Src>Report pp.5, 14</Src>
      </Panel>
    ),
  },
  {
    id: "requirements", section: 3, title: "Key Requirements", clicks: 1, time: "0:35", stop: stops.requirements,
    say: "Seven functional requirements, in four groups; every test case later traces back to them. Click: five non-functional requirements, how well the system must work.",
    render: (s) => (<>
      <Panel x={80} y={140} w={1000}>
        <Kicker>Functional requirements · what the system must do</Kicker>
        <Big size={42}>Seven functional requirements</Big>
        <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
          {([
            ["Monitor", UI.cyan, [["FR1", "Show each server's temperature in real time"], ["FR2", "Show water use per server and per AI task in real time"]]],
            ["Predict & adjust", SIM, [["FR3", "Predict each server's cooling needs from workload and outside temperature", 1], ["FR4", "Adjust the cooling level to the predicted needs", 1]]],
            ["Alert", ALERT, [["FR5", "Alert engineers when water use passes a set threshold"], ["FR6", "Alert engineers when an unusual usage pattern is found"]]],
            ["Report", "#a07bff", [["FR7", "Generate water-use reports per server and per AI task"]]],
          ] as [string, string, [string, string, number?][]][]).map(([g, c, rows]) => (
            <Row key={g} color={c} n="" style={{ padding: "10px 20px 10px 0" }}>
              <div style={{ font: `700 21px ${UI.sans}`, color: c, marginLeft: -36 }}>{g}</div>
              {rows.map(([id, t, sim]) => (
                <div key={id} style={{ display: "flex", gap: 14, alignItems: "baseline", marginTop: 6, marginLeft: -36 }}>
                  <span style={{ width: 54, flex: "none", font: `700 18px ${UI.mono}`, color: "#9fb6e8" }}>{id}</span>
                  <Txt>{t}{sim && <Dot />}</Txt>
                </div>
              ))}
            </Row>
          ))}
        </div>
        <Between style={{ marginTop: 14 }}><SimKey /><Src>Report p.12</Src></Between>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 1120, top: 140, width: 720 }}>
        <Panel x={0} y={0} w={720} delay={0}>
          <Kicker>Non-functional requirements · how well it must work</Kicker>
          <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
            {[["Performance", "Shows temperatures, water data and alerts quickly"], ["Usability", "A simple, easy dashboard for engineers and managers"], ["Reliability", "Accurate monitoring data and cooling predictions"], ["Security", "Protects data; only authorised users"], ["Availability", "Available whenever monitoring is needed"]].map(([n, t], i) => (
              <div key={n} style={{ display: "flex", gap: 14, alignItems: "baseline" }}>
                <span style={{ width: 70, flex: "none", font: `700 17px ${UI.mono}`, color: UI.cyan }}>NFR{i + 1}</span>
                <div><div style={{ font: `700 22px ${UI.sans}` }}>{n}</div><Txt size={19}>{t}</Txt></div>
              </div>
            ))}
          </div>
          <Src>Report p.13</Src>
        </Panel>
      </Reveal>
    </>),
  },

  /* ===== Section 4 ===== */
  {
    id: "layers", section: 4, title: "System Architecture", clicks: 1, time: "0:35", stop: stops.layers,
    say: "HydroMind has three layers, each with one job: what users see, where the work happens, and where the data is kept. Separating them makes the system easier to maintain and update. Click: data moves from the database, through the application layer, to the screen.",
    render: (s) => (
      <Panel x={80} y={140} w={1000}>
        <Between><Kicker>System architecture · three-tier</Kicker><Label kind="PROPOSED" /></Between>
        <Big>HydroMind is built in three layers</Big>
        <Lead>Each layer has one job, which makes the system easier to maintain and update.</Lead>
        <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
          {LAYERS.map((l, k) => (
            <Row key={l.name} color={TIER_COLORS[k]} n={k + 1} style={{ padding: "11px 20px 11px 0" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                <span style={{ font: `700 27px ${UI.sans}`, color: UI.text }}>{l.name}</span>
                <span style={{ font: `500 21px ${UI.sans}`, color: TIER_COLORS[k] }}>{l.job}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
                {l.chips.map(([c, sim]) => <Chip key={c} sim={!!sim} size={19}>{c}</Chip>)}
              </div>
              {"note" in l && l.note && <div style={{ font: `400 17px ${UI.sans}`, color: UI.muted, marginTop: 8 }}>{l.note}</div>}
            </Row>
          ))}
        </div>
        <Reveal at={1} step={s} style={{ marginTop: 14 }}>
          <div style={{ font: `600 16px ${UI.mono}`, letterSpacing: 3, color: UI.cyan }}>HOW DATA MOVES</div>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", rowGap: 6, marginTop: 8, font: `600 22px ${UI.sans}` }}>
            <span style={{ color: TIER_COLORS[2] }}>Readings stored</span><span style={{ color: UI.muted, margin: "0 12px" }}>→</span>
            <span style={{ color: TIER_COLORS[1] }}>Processed and analysed</span><span style={{ color: UI.muted, margin: "0 12px" }}>→</span>
            <span style={{ color: TIER_COLORS[0] }}>Shown to authorised users</span>
          </div>
        </Reveal>
        <Between style={{ marginTop: 14 }}><SimKey /><Src>Report pp.18–19, 24</Src></Between>
      </Panel>
    ),
  },
  {
    id: "steps", section: 4, title: "How the System Works", clicks: 1, time: "0:25", stop: stops.steps,
    say: "Our sequence diagram, in five steps: one dashboard visit. Steps 3 and 4 are simulated. Click: the alert decision; too high or unusual means an alert, otherwise no alert; then the dashboard shows the results.",
    render: (s) => (<>
      <Panel x={80} y={140} w={1340}>
        <Kicker>Key design diagram · sequence diagram, simplified</Kicker>
        <Big>What happens when an engineer opens the dashboard</Big>
      </Panel>
      <div className="d3-panel" style={{ position: "absolute", left: 80, top: 366, width: 1760, display: "flex", alignItems: "stretch", animationDelay: ".75s" }}>
        {STEPS.map((st, k) => (
          <Fragment key={st.n}>
            {k > 0 && <div style={{ display: "flex", alignItems: "center" }}><ArrowR /></div>}
            <Card w={(1760 - 4 * 44) / 5} color={st.sim ? "rgba(255,176,32,.65)" : UI.line} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ font: `800 40px ${UI.sans}`, color: st.sim ? SIM : UI.cyan, lineHeight: 1 }}>{st.n}{st.sim && <Dot />}</div>
              <div style={{ font: `700 25px ${UI.sans}`, color: UI.text, lineHeight: 1.2, marginTop: 12 }}>{st.t}</div>
              <Txt size={19} style={{ marginTop: 8, flex: 1 }}>{st.d}</Txt>
              <div style={{ font: `500 15px ${UI.mono}`, color: UI.muted, marginTop: 14 }}>{st.c}</div>
            </Card>
          </Fragment>
        ))}
      </div>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 80, top: 690, width: 1760 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Card w={430}>
            <div style={{ font: `600 15px ${UI.mono}`, letterSpacing: 2, color: ALERT }}>AFTER STEP 5 · DECISION</div>
            <div style={{ font: `700 26px ${UI.sans}`, color: UI.text, marginTop: 8 }}>Is water use excessive or unusual?</div>
          </Card>
          <ArrowR />
          <div style={{ display: "grid", gap: 12, width: 520 }}>
            <Card color="rgba(255,107,139,.7)" style={{ padding: "14px 20px" }}>
              <span style={{ font: `800 22px ${UI.sans}`, color: ALERT }}>Yes</span>
              <span style={{ font: `500 22px ${UI.sans}`, color: UI.text, marginLeft: 14 }}>An alert is sent and displayed</span>
            </Card>
            <Card color="rgba(47,227,154,.6)" style={{ padding: "14px 20px" }}>
              <span style={{ font: `800 22px ${UI.sans}`, color: UI.pass }}>No</span>
              <span style={{ font: `500 22px ${UI.sans}`, color: UI.text, marginLeft: 14 }}>No alert required</span>
            </Card>
          </div>
          <ArrowR />
          <Card w={550}>
            <div style={{ font: `700 26px ${UI.sans}`, color: UI.text }}>The dashboard displays the monitoring results</div>
          </Card>
        </div>
      </Reveal>
      <div style={{ position: "absolute", left: 80, top: 912, display: "flex", gap: 28, alignItems: "center" }}>
        <SimKey /><Src>Simplified from the UML sequence diagram, report p.23 · full diagram on the next screen</Src>
      </div>
    </>),
  },
  {
    id: "uml", section: 4, title: "UML Sequence Diagram", clicks: 0, time: "0:15", stop: stops.uml,
    say: "This is the full UML sequence diagram from our design. The numbers match the five steps we just walked through.",
    render: () => (
      <Panel x={80} y={140} w={1760} style={{ padding: "22px 30px 18px" }}>
        <Between>
          <div><Kicker>Key design diagram · UML sequence diagram</Kicker><Big size={34}>The full design: seven components, one dashboard visit</Big></div>
          <div style={{ textAlign: "right" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, font: `600 18px ${UI.sans}`, color: UI.text }}>
              <span style={{ width: 26, height: 26, borderRadius: 13, background: UI.cyan, color: "#04101f", display: "grid", placeItems: "center", font: `800 15px ${UI.sans}` }}>1</span>= steps on the previous screen
            </div>
          </div>
        </Between>
        <div style={{ marginTop: 6, marginLeft: 50, width: 1640, transform: "scale(.965)", transformOrigin: "0 0", height: 660 }}>
          <SequenceDiagram step={1} badges />
        </div>
        <Between style={{ marginTop: -14 }}><SimKey /><Src>Redrawn from the report's diagram, p.23 · lifelines and messages unchanged</Src></Between>
      </Panel>
    ),
  },

  /* ===== Section 5 ===== */
  {
    id: "prototype", section: 5, title: "Prototype Demonstration", clicks: 2, time: "1:05", stop: stops.prototype,
    say: "These are the actual Figma screens, unaltered; there is no live demo. Dashboard, click, Alerts, click, Reports.",
    render: (s, m) => {
      const screens = [
        { name: "Dashboard", fig: "Figure 1 · p.20", src: m.dashboard, fr: ["FR1", "FR2", "FR5"], items: [
          <>Main view for <b>operations engineers</b></>,
          <>Key figures: <b>28.4 °C</b> average temperature · <b>12,560 L</b> total water · <b>3</b> active alerts</>,
          <>Server table: <b style={{ color: ALERT }}>SVR-004 at 31.2 °C is “Elevated”</b></>,
        ], found: "Server values differ from the other screens (I-01, I-02)" },
        { name: "Alerts", fig: "Figure 2 · p.21", src: m.alerts, fr: ["FR5", "FR6"], items: [
          <>Threshold-exceeded and unusual-pattern alerts</>,
          <>Usage against threshold, e.g. <b>SVR-004: 1,560 L / 1,200 L</b></>,
          <>The cooling-thresholds panel contains <b>filter fields only</b></>,
        ], found: "Summary counts ≠ table (I-03); filters and Acknowledge open the Dashboard (I-04)" },
        { name: "Reports", fig: "Figure 3 · p.22", src: m.reports, fr: ["FR3", "FR4", "FR7"], items: [
          <>Water use per AI task and per server, with an export option</>,
          <>Water usage vs predicted cooling need<Dot /></>,
          <>Predicted adjustment: Increase / Maintain / Decrease<Dot /></>,
        ], found: "“Per Server” toggle not linked (I-05). Also observed: “Total Water Saved” equals the Dashboard's total consumption" },
      ];
      const sc = screens[Math.min(s, 2)];
      return (<>
        <div key={sc.name} className="d3-panel" style={{ position: "absolute", left: 80, top: 140, width: 1344, animationDelay: s === 0 ? "1.1s" : "0s" }}>
          <img src={sc.src} alt={`HydroMind ${sc.name} screen, Figma prototype`} style={{ width: 1344, height: 756, display: "block", borderRadius: 10, boxShadow: `0 0 0 1px ${UI.line}, 0 24px 70px rgba(0,0,0,.6), 0 0 80px rgba(47,211,255,.18)` }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, font: `400 17px ${UI.sans}`, color: UI.muted }}>
            <span>Actual Figma screen, unaltered · {sc.fig}</span>
            <span>{["Dashboard", "Alerts", "Reports"].map((n) => <b key={n} style={{ marginLeft: 20, color: n === sc.name ? UI.cyan : UI.muted }}>{n}</b>)}</span>
          </div>
        </div>
        <Panel x={1452} y={140} w={388} delay={s === 0 ? 1.3 : 0} style={{ padding: "22px 22px" }}>
          <Kicker>Figma prototype</Kicker>
          <div style={{ font: `800 38px ${UI.sans}`, marginTop: 4 }}>{sc.name}</div>
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}><Label kind="IN PROTOTYPE" /><Label kind="SIMULATED DATA" /></div>
          {sc.items.map((t, i) => (
            <div key={`${sc.name}${i}`} className="d3-in" style={{ marginTop: 16, animationDelay: `${0.15 * i}s`, borderLeft: `3px solid ${UI.line}`, paddingLeft: 12 }}>
              <Txt size={19} color="#dde7f8">{t}</Txt>
            </div>
          ))}
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>{sc.fr.map((f) => <FR key={f}>{f}</FR>)}</div>
          <div className="d3-in" style={{ marginTop: 18, padding: "10px 12px", background: "rgba(255,59,92,.08)", borderLeft: `3px solid ${UI.fail}`, borderRadius: 6, animationDelay: ".5s" }}>
            <div style={{ font: `700 14px ${UI.mono}`, letterSpacing: 2, color: UI.fail }}>FOUND IN TESTING</div>
            <Txt size={17} color="#ffd0d8" style={{ marginTop: 4 }}>{sc.found}</Txt>
          </div>
          {sc.name === "Reports" && <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 8, font: `600 15px ${UI.sans}`, color: SIM }}><Dot />Simulated in the prototype</div>}
        </Panel>
      </>);
    },
  },
  {
    id: "features", section: 5, title: "Main Features", clicks: 1, time: "0:20", stop: stops.features,
    say: "To be clear about what the prototype is: the screens and flow are shown; the data, the prediction and the cooling change are simulated. Click: what does not work yet, and what is future work.",
    render: (s) => {
      const col = (title: ReactNode, color: string, items: ReactNode[], dashed?: boolean) => (
        <Card color={color} style={{ borderWidth: 1.5, borderStyle: dashed ? "dashed" : "solid", height: "100%" }}>
          <div style={{ font: `800 26px ${UI.sans}`, color }}>{title}</div>
          <div style={{ display: "grid", gap: 14, marginTop: 16 }}>{items.map((t, i) => <Txt key={i} size={21} color={UI.text}>{t}</Txt>)}</div>
        </Card>
      );
      return (<>
        <Panel x={80} y={140} w={1340}>
          <Kicker>Main features</Kicker>
          <Big>What the prototype shows, and what is simulated</Big>
        </Panel>
        <div className="d3-panel" style={{ position: "absolute", left: 80, top: 360, width: 1760, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, alignItems: "stretch", animationDelay: ".75s" }}>
          {col("✓ Shown in the prototype", UI.cyan, [
            <><b>Dashboard</b>: temperature and water use per server <span style={{ color: UI.muted }}>FR1–2</span></>,
            <><b>Alerts</b>: threshold and unusual-pattern alerts <span style={{ color: UI.muted }}>FR5–6</span></>,
            <><b>Reports</b>: water use per server and per AI task <span style={{ color: UI.muted }}>FR7</span></>,
          ])}
          {col(<>Simulated<Dot /></>, SIM, [
            <><b>All data</b>: sample servers SVR-001 to SVR-005</>,
            <><b>AI cooling prediction</b>: predicted values, no trained model <span style={{ color: UI.muted }}>FR3</span></>,
            <><b>Cooling adjustment</b>: labels only, no hardware control <span style={{ color: UI.muted }}>FR4</span></>,
          ])}
          <Reveal at={1} step={s} style={{ height: "100%" }}>
            {col("Not working yet · future", UI.future, [
              <><b>Not working</b>: filters, Acknowledge, “Per Server” toggle, export</>,
              <><b>Future work</b>: access control and live sensors</>,
            ], true)}
          </Reveal>
        </div>
        <div style={{ position: "absolute", left: 80, top: 860, display: "flex", gap: 28, alignItems: "center" }}>
          <SimKey /><Src>Report pp.9, 12, 24, 26, 28, 31, 34</Src>
        </div>
      </>);
    },
  },

  /* ===== Section 6 ===== */
  {
    id: "testing", section: 6, title: "Testing and Results", clicks: 2, time: "1:05", stop: stops.testing,
    say: "Five test cases, each linked to a requirement, run on the Figma prototype with simulated data. Click: the actual results, four passed and one failed. Click: why TC03 failed, and what we noticed in the passed tests.",
    render: (s) => {
      const tc = [
        ["TC01", "FR1", "Server temperatures are displayed", "Temperatures for SVR-001 to SVR-005 and the 28.4 °C average shown", true],
        ["TC02", "FR2", "Water consumption data is displayed", "Per server on the Dashboard; per AI task on Reports", true],
        ["TC03", "FR3–4", "Cooling prediction and automatic adjustment (simulation)", "Prediction and Increase / Maintain / Decrease shown, but server values differ between screens", false],
        ["TC04", "FR5–6", "Water consumption alerts are displayed", "Both alert types shown, with each server's usage against its threshold", true],
        ["TC05", "FR7", "Water consumption reports are displayed", "Reports by server and AI task, with charts and a table", true],
      ] as const;
      const cell: CSSProperties = { padding: "11px 0", borderTop: "1px solid rgba(255,255,255,.08)", font: `400 19px ${UI.sans}`, color: "#d4e0f5", lineHeight: 1.3 };
      return (
        <Panel x={80} y={140} w={1760}>
          <Between style={{ alignItems: "flex-start" }}>
            <div>
              <Kicker>Testing method</Kicker>
              <Big size={42}>How we tested the prototype</Big>
            </div>
            <Reveal at={1} step={s}><div style={{ font: `800 46px ${UI.sans}`, whiteSpace: "nowrap", marginTop: 20 }}><span style={{ color: UI.pass }}>4 passed</span> · <span style={{ color: UI.fail }}>1 failed</span></div></Reveal>
          </Between>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
            <Chip>5 test cases, each linked to a requirement</Chip><Chip>Run on the Figma prototype with simulated data</Chip><Chip>Actual result compared with expected</Chip><Chip><span style={{ color: UI.muted }}>No backend or hardware testing</span></Chip>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "90px 90px 520px 1fr 120px", columnGap: 20, marginTop: 18 }}>
            {["Test", "Req.", "What we tested", "Actual result", "Status"].map((h) => <div key={h} style={{ font: `700 15px ${UI.sans}`, letterSpacing: 1.5, color: UI.muted, textTransform: "uppercase", paddingBottom: 6 }}>{h}</div>)}
            {tc.map(([id, f, sc, act, pass]) => (<Fragment key={id}>
              <div style={{ ...cell, font: `700 19px ${UI.mono}`, color: pass || s < 1 ? UI.text : UI.fail }}>{id}</div>
              <div style={{ ...cell, font: `600 17px ${UI.mono}`, color: "#9fb6e8" }}>{f}</div>
              <div style={cell}>{sc}</div>
              <div style={cell}><Reveal at={1} step={s}>{act}</Reveal></div>
              <div style={cell}><Reveal at={1} step={s}><span style={{ font: `800 19px ${UI.sans}`, color: pass ? UI.pass : UI.fail, ...(pass ? {} : { background: "rgba(255,59,92,.15)", border: `1.5px solid ${UI.fail}`, borderRadius: 6, padding: "2px 8px" }) }}>{pass ? "✓ PASS" : "✗ FAIL"}</span></Reveal></div>
            </Fragment>))}
          </div>
          <Reveal at={2} step={s} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 16 }}>
            <div style={{ padding: "12px 16px", borderLeft: `4px solid ${UI.fail}`, background: "rgba(255,59,92,.08)", borderRadius: 8 }}>
              <Kicker color={UI.fail}>Why TC03 failed</Kicker>
              <Txt size={19} color={UI.text} style={{ marginTop: 4 }}>The same servers show different values on different screens: 31.2 °C is “Elevated” on the Dashboard but “Normal” in Reports.</Txt>
            </div>
            <div style={{ padding: "12px 16px", borderLeft: `4px solid #9fb6e8`, background: "rgba(159,182,232,.06)", borderRadius: 8 }}>
              <Kicker color="#9fb6e8">Notes on passed tests</Kicker>
              <Txt size={17} style={{ marginTop: 4 }}>TC01: only 5 of 128 active servers listed · TC02: AI-task data only in Reports · TC04: summary counts ≠ table · TC05: “Per Server” toggle not interactive</Txt>
            </div>
          </Reveal>
          <Src>Report pp.27–28</Src>
        </Panel>
      );
    },
  },
  {
    id: "issues", section: 6, title: "Issues Found", clicks: 1, time: "0:30", stop: stops.issues,
    say: "Five issues were logged. Three are data inconsistencies; click: one navigation defect and one control that does nothing. They come from the prototype's links and simulated data, not from the system design.",
    render: (s) => {
      const issues = [
        ["I-01", "TC03", "The same servers show different temperature and water values on Dashboard, Alerts and Reports", "Data inconsistency", 0],
        ["I-02", "TC03", "31.2 °C is “Elevated” on the Dashboard but “Normal” on Reports", "Data inconsistency", 0],
        ["I-03", "TC04", "Alert summary cards don't match the table: Threshold Exceeded 2 vs 3 · Unusual Pattern 1 vs 2 · Acknowledged Today 5 vs 2", "Data inconsistency", 0],
        ["I-04", "TC04", "Filters and the Acknowledge button go to the Dashboard instead of doing their action", "Navigation defect", 1],
        ["I-05", "TC05", "The “Per Server” toggle is not linked and does not change the report view", "Non-functional element", 1],
      ] as const;
      return (
        <Panel x={120} y={140} w={1680}>
          <Kicker>Issue log</Kicker>
          <Big size={42}>Five issues found during testing</Big>
          <div style={{ marginTop: 14 }}>
            {issues.map(([id, tc, d, type, at]) => (
              <Reveal key={id} at={at} step={s}>
                <div style={{ display: "grid", gridTemplateColumns: "84px 80px 1fr 250px", gap: 18, alignItems: "center", padding: "13px 0", borderTop: "1px solid rgba(255,255,255,.08)" }}>
                  <b style={{ font: `700 21px ${UI.mono}`, color: UI.fail }}>{id}</b>
                  <span style={{ font: `600 17px ${UI.mono}`, color: "#9fb6e8" }}>{tc}</span>
                  <Txt size={21} color={UI.text}>{d}</Txt>
                  <span style={{ font: `600 18px ${UI.sans}`, color: ALERT, textAlign: "right" }}>{type}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal at={1} step={s} style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 22, marginTop: 12 }}>
            <div style={{ padding: "12px 16px", borderLeft: `4px solid ${UI.cyan}`, background: "rgba(47,211,255,.06)", borderRadius: 8 }}>
              <Kicker>Cause → fix</Kicker>
              <Txt size={19} style={{ marginTop: 4 }}>The prototype's links and simulated data, not the intended design → one shared data source and corrected links.</Txt>
            </div>
            <div style={{ padding: "12px 16px", border: `1.5px dashed ${UI.muted}`, borderRadius: 8 }}>
              <Kicker color={UI.muted}>Also observed · not in the issue log</Kicker>
              <Txt size={19} style={{ marginTop: 4 }}>Reports “Total Water Saved: 12,560 L” equals Dashboard “Total Water Consumption: 12,560 L”.</Txt>
            </div>
          </Reveal>
          <Src>Report p.29; observation from the Dashboard and Reports screens (pp.20, 22)</Src>
        </Panel>
      );
    },
  },

  /* ===== Section 7 ===== */
  {
    id: "reflection", section: 7, title: "Reflection & Lessons Learned", clicks: 1, time: "0:30", stop: stops.reflection,
    say: "Looking back: four phases took us from a real problem to a tested prototype. Click: the four lessons we take with us.",
    render: (s) => (<>
      <Panel x={80} y={140} w={1760}>
        <Kicker>Reflection on the project</Kicker>
        <Big size={42}>From a real-world problem to a tested prototype, in four phases</Big>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 20 }}>
          {[["Phase 1", "Problem definition", "Problem, target users, proposed solution, scope"], ["Phase 2", "Requirements", "Functional and non-functional requirements, personas, use cases"], ["Phase 3", "System design", "Three-tier architecture, wireframes, UML sequence diagram, design decisions"], ["Phase 4", "Prototype & testing", "Figma prototype, five test cases, issue log, limitations"]].map(([p, n, t], i) => (
            <div key={p} style={{ background: "rgba(255,255,255,.04)", borderRadius: 14, padding: "16px 18px", borderTop: `4px solid ${["#5b8cff", "#a07bff", "#7fd0ff", UI.cyan][i]}` }}>
              <div style={{ font: `700 16px ${UI.mono}`, color: ["#5b8cff", "#a07bff", "#7fd0ff", UI.cyan][i] }}>{p.toUpperCase()}</div>
              <div style={{ font: `700 24px ${UI.sans}`, marginTop: 6 }}>{n}</div>
              <Txt size={18} style={{ marginTop: 6 }}>{t}</Txt>
            </div>
          ))}
        </div>
        <Src>Report pp.10, 32</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 80, top: 560, width: 1760 }}>
        <Panel x={0} y={0} w={1760} delay={0}>
          <Kicker>Lessons learned</Kicker>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 14 }}>
            {[["The full software life cycle", "From problem and requirements to architecture, UML, prototype and testing"], ["Traceability", "Linking TC01–TC05 to FR1–FR7 showed how clear requirements guide design and testing"], ["Consistent data, clear UI", "Keep data the same across screens and check workflows before building a backend"], ["Teamwork", "Tasks shared by five members, with regular peer reviews"]].map(([h, t], i) => (
              <div key={h}>
                <div style={{ font: `800 26px ${UI.sans}`, color: UI.cyan }}>{i + 1}</div>
                <div style={{ font: `700 22px ${UI.sans}`, marginTop: 4 }}>{h}</div>
                <Txt size={18} style={{ marginTop: 6 }}>{t}</Txt>
              </div>
            ))}
          </div>
          <Src>Report p.32</Src>
        </Panel>
      </Reveal>
    </>),
  },
  {
    id: "future", section: 7, title: "Challenges, Limitations & Future Improvements", clicks: 2, time: "0:40", stop: stops.future,
    say: "Three challenges and how we handled them, and the prototype's limitations. Click: five improvements for the future. Click: thank you.",
    render: (s) => (<>
      <Panel x={80} y={140} w={900}>
        <Kicker>Challenges · and how we handled them</Kicker>
        {[
          ["No real data-centre data", "Access was restricted by security and privacy policies", "Built realistic simulated data: 5 servers × 4 AI tasks"],
          ["Data differed between screens", "Found in TC03 and TC04", "Logged every defect (I-01 to I-05); plan one shared data source"],
          ["Some controls did nothing", "Filters, Acknowledge and the “Per Server” toggle", "Reported openly as limitations; full interactivity planned"],
        ].map(([h, p, f], i) => (
          <div key={h} style={{ marginTop: 16 }}>
            <div style={{ font: `700 24px ${UI.sans}` }}><span style={{ color: UI.cyan, font: `700 20px ${UI.mono}`, marginRight: 12 }}>{i + 1}</span>{h}</div>
            <Txt size={19} style={{ marginTop: 3 }}>{p}</Txt>
            <Txt size={19} color={UI.text} style={{ marginTop: 3 }}><span style={{ color: UI.pass }}>→ </span>{f}</Txt>
          </div>
        ))}
        <div style={{ font: `600 16px ${UI.mono}`, letterSpacing: 3, color: UI.muted, marginTop: 22 }}>LIMITATIONS OF THE PROTOTYPE</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
          {["Simulated data", "No hardware integration", "Simulated cooling adjustments", "Limited AI prediction", "Limited interactivity", "Limited scope"].map((t) => <Chip key={t} size={18}>{t}</Chip>)}
        </div>
        <Src>Report pp.31, 33</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 1010, top: 140, width: 830 }}>
        <Panel x={0} y={0} w={830} delay={0}>
          <Between><Kicker>Future improvements</Kicker><Label kind="FUTURE" /></Between>
          {[["Live sensors and a backend", "IoT sensors, water-flow meters, building management system, time-series database"], ["A trained prediction model", "Trained on historical workloads and Saudi climate data"], ["Full interactivity", "Working filters, Acknowledge, Per Server / Per AI Task views"], ["Role-based access and login", "For engineers, facility managers and sustainability officers"], ["Export and more metrics", "PDF / CSV reports; energy efficiency (PUE) next to water efficiency (WUE)"]].map(([h, t], i) => (
            <div key={h} style={{ display: "flex", gap: 14, marginTop: 14 }}>
              <span style={{ font: `800 22px ${UI.sans}`, color: UI.future, width: 22, flex: "none" }}>{i + 1}</span>
              <div><div style={{ font: `700 22px ${UI.sans}` }}>{h}</div><Txt size={18} style={{ marginTop: 2 }}>{t}</Txt></div>
            </div>
          ))}
          <Src>Report p.34</Src>
        </Panel>
      </Reveal>
      <Reveal at={2} step={s} style={{ position: "absolute", left: 1010, top: 790, width: 830 }}>
        <Panel x={0} y={0} w={830} delay={0} style={{ textAlign: "center", borderTop: `2px solid ${UI.pass}`, padding: "20px 24px" }}>
          <div style={{ font: `800 38px ${UI.sans}` }}>Hydro<span style={{ color: UI.cyan }}>Mind</span>: Measure · Control · Reduce</div>
          <div style={{ font: `600 28px ${UI.sans}`, color: "#c8d6f0", marginTop: 8 }}>Thank you · Questions?</div>
        </Panel>
      </Reveal>
    </>),
  },
];

export const TOTAL_CLICKS_V2 = SLIDES_V2.reduce((a, s) => a + s.clicks, 0);
