"use client";
import { Fragment, type ReactNode } from "react";
import { STOPS, type Stop } from "./stops";
import { Label, UI } from "./panels";
import { Arrow, Body, Divider, Id, Item, Kicker, Panel, Reveal, Src, Tag, Title } from "./ui";
import { SequenceDiagram } from "./sequence";

/* The 13 slides of FLOW v3.1 in the 3D room. Every fact is from the project report (page numbers in Src lines). */

export type Media = { logo: string; dashboard: string; alerts: string; reports: string };
export type Slide3D = {
  id: string; section: number; title: string; clicks: number; time: string; stop: Stop;
  render: (step: number, m: Media) => ReactNode;
  say: string;
};

const S = (id: string) => STOPS.find((s) => s.id === id)!;
const TEAM = ["Bayader Alfaifi", "Maathr ALharthi", "Alaa Alshehri", "Rahaf Alharbi", "Ruwaida Alsubhi"];
const sim = <Tag color={UI.simulated}>SIMULATED</Tag>;
const fr = (t: string) => <Tag color="#9fb6e8">{t}</Tag>;

/* ---------- stops (camera positions); new ones follow the existing style ---------- */
const stops = {
  title: S("title"),
  problem: S("problem"),
  objectives: S("objectives"),
  users: { ...S("objectives"), id: "users", section: 3, cam: [-0.7, 1.8, 9.7], look: [1.4, 1.55, 1.2], heat: "cooled", flow: 0.8, labels: false } as Stop,
  requirements: { ...S("requirements"), cam: [-1.3, 1.7, 8.6], look: [0.2, 1.45, 3.2] } as Stop,
  architecture: { ...S("architecture"), tierNames: true, cam: [-8.5, 8.6, 12.5], look: [-3.4, 5.4, 1.2] } as Stop,
  sequence: { ...S("architecture"), id: "sequence", tierNames: true, cam: [-8.0, 9.4, 13.4], look: [-0.6, 5.6, 1.2] } as Stop,
  prototype: { ...S("prototype"), screen: "blank" } as Stop,
  matrix: { ...S("prototype"), id: "matrix", screen: "blank" } as Stop,
  testing: { ...S("testing"), screen: "blank" } as Stop,
  issues: { ...S("testing"), id: "issues", screen: "blank", cam: [-0.1, 1.7, 0.6] } as Stop,
  reflection: { ...S("title"), id: "reflection", section: 7, heat: "cooled", flow: 0.8, cam: [0.3, 1.6, 10.6], look: [0.7, 1.4, -3] } as Stop,
  future: { ...S("future"), hideSensorLabel: true } as Stop,
};

/* ---------- slides ---------- */
export const SLIDES: Slide3D[] = [
  /* 01 */ {
    id: "title", section: 1, title: "Project Title and Team Members", clicks: 0, time: "0:10", stop: stops.title,
    say: "One sentence of introduction: who we are and what we built.",
    render: (_s, m) => (
      <div className="d3-panel" style={{ position: "absolute", left: 80, top: 124, width: 1320, padding: "32px 40px", borderRadius: 24, background: "linear-gradient(90deg, rgba(3,7,18,.9) 0%, rgba(3,7,18,.86) 84%, rgba(3,7,18,0) 100%)", animationDelay: ".2s" }}>
        <img src={m.logo} alt="Umm Al-Qura University" style={{ height: 96, display: "block" }} />
        <div style={{ marginTop: 56, font: `600 18px ${UI.mono}`, letterSpacing: 4, color: UI.cyan }}>SE1201 · FINAL PROJECT</div>
        <div style={{ font: `800 132px ${UI.sans}`, letterSpacing: -4, lineHeight: 1, marginTop: 14, textShadow: "0 0 60px rgba(47,211,255,.25)" }}>Hydro<span style={{ color: UI.cyan }}>Mind</span></div>
        <div style={{ font: `400 34px ${UI.sans}`, color: "#c9d8f5", marginTop: 14 }}>Smart Water Cooling for AI Data Centers</div>
        <div style={{ height: 2, width: 520, margin: "40px 0 24px", background: `linear-gradient(90deg, #ff6b2c, ${UI.cyan})` }} />
        <div style={{ font: `500 23px ${UI.sans}`, color: UI.text, display: "flex", gap: 24, flexWrap: "wrap" }}>{TEAM.map((n) => <span key={n} style={{ whiteSpace: "nowrap" }}>{n}</span>)}</div>
        <div style={{ font: `400 20px ${UI.sans}`, color: UI.muted, marginTop: 14 }}>Software Engineering Fundamentals (SE1201) · Dr. Omaima A. Fallatah · Umm Al-Qura University</div>
      </div>
    ),
  },

  /* 02 */ {
    id: "problem", section: 2, title: "The Problem", clicks: 2, time: "0:40", stop: stops.problem,
    say: "Water cooling is essential but wasteful when it ignores workload; in a hot, water-scarce country this is a real cost.",
    render: (s) => (
      <Panel x={80} y={140} w={860}>
        <Kicker>Problem definition</Kicker>
        <Title>AI servers generate heat. Some cooling methods use large amounts of water.</Title>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", marginTop: 20, font: `700 21px ${UI.sans}` }}>
          <span>AI servers</span><Arrow /><span style={{ color: "#ff8a3d" }}>Heat</span><Arrow /><span>Water-based cooling</span><Arrow /><span style={{ color: "#ff8a3d" }}>Unnecessary water use</span>
        </div>
        <Body style={{ marginTop: 12 }}>Cooling may run continuously without adapting to computing workload or environmental conditions.</Body>
        <Reveal at={1} step={s}>
          <Divider />
          <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>
            <div style={{ flex: "none" }}>
              <div style={{ font: `800 54px ${UI.sans}`, color: UI.text, lineHeight: 1 }}>≈ 27 billion L</div>
              <Body size={17} color={UI.muted} style={{ marginTop: 6 }}>7.2 billion gallons of freshwater<br />used by Google in 2024</Body>
            </div>
            <Body size={20}><b style={{ color: UI.text }}>Saudi Arabia:</b> hot climate and limited water resources make water conservation essential. Excess cooling water also raises operating costs.</Body>
          </div>
        </Reveal>
        <Reveal at={2} step={s}>
          <div style={{ marginTop: 18, padding: "16px 20px", borderLeft: `3px solid #ff8a3d`, background: "rgba(255,138,61,.08)", borderRadius: 8 }}>
            <Kicker color="#ff8a3d">Problem statement</Kicker>
            <Body size={21} color={UI.text} style={{ marginTop: 6 }}>“The main problem is the lack of an effective software solution to monitor cooling water consumption, identify excessive usage, and optimize cooling operations based on actual needs.”</Body>
          </div>
        </Reveal>
        <Src>Report pp.4–6 · Google Environmental Report 2025, cited p.5</Src>
      </Panel>
    ),
  },

  /* 03 */ {
    id: "objectives", section: 2, title: "Project Objectives", clicks: 1, time: "0:30", stop: stops.objectives,
    say: "The three objectives answer the three verbs of the problem statement: monitor, identify, optimize.",
    render: (s) => (<>
      <Panel x={80} y={140} w={900}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Kicker>Proposed solution</Kicker><Label kind="PROPOSED" /></div>
        <Title size={36}>HydroMind: a web-based intelligent monitoring system for data-centre cooling</Title>
        <Item lead="1 · Monitor" leadW={170} gap={18}><b style={{ color: UI.text }}>Monitoring dashboard</b>: real-time temperature and water consumption for each server and AI task, so it is clear how much water each device or task uses.</Item>
        <Item lead="2 · Optimise" leadW={170} gap={14}><b style={{ color: UI.text }}>Predictive cooling model</b>: an AI model predicts each server's cooling needs from its workload and the outside temperature, so cooling runs only as much as needed.</Item>
        <Item lead="3 · Alert" leadW={170} gap={14}><b style={{ color: UI.text }}>Smart alerts</b>: notify engineers when water use exceeds normal levels or unusual patterns appear, for fast action against waste.</Item>
        <Divider />
        <Body size={20}><b style={{ color: UI.cyan }}>Goal:</b> measure, control and reduce the water used for cooling → lower costs, protect limited water resources.</Body>
        <Src>Report pp.7–8</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 1020, top: 620, width: 820 }}>
        <Panel x={0} y={0} w={820} delay={0}>
          <Kicker>Project scope</Kicker>
          <Item lead="✓ Included" leadW={150} color={UI.pass} size={19}>Real-time monitoring dashboard · predictive cooling optimisation · smart alert system</Item>
          <Item lead="✗ Excluded" leadW={150} color={UI.fail} size={19}>Physical cooling infrastructure (equipment, pipes, valves) · automatic server shutdown · data-centre electricity optimisation</Item>
        </Panel>
      </Reveal>
    </>),
  },

  /* 04 */ {
    id: "users", section: 3, title: "Target Users", clicks: 0, time: "0:20", stop: stops.users,
    say: "Nora and Khaled are our personas; the requirements on the next slide serve them.",
    render: () => (<>
      <Panel x={80} y={140} w={880}>
        <Kicker>Target users</Kicker>
        <Title size={36}>Built for the people who run cooling in AI data centres</Title>
        <Item lead={<>Operations engineers & cooling technicians<br /><Tag>PRIMARY</Tag></>} leadW={300} gap={20} size={19}>Monitor server temperatures and water use, identify unusual usage, respond to alerts.</Item>
        <Item lead={<>Data-centre & facility managers<br /><Tag color="#9fb6e8">SECONDARY</Tag></>} leadW={300} gap={16} size={19}>Manage operating costs, review consumption reports per server and per task, decide on cooling efficiency.</Item>
        <Item lead={<>Sustainability officers<br /><Tag color={UI.muted}>SUPPORTING</Tag></>} leadW={300} gap={16} size={19}>Track water-conservation efforts and progress toward sustainability goals.</Item>
        <Src>Report pp.5, 14</Src>
      </Panel>
      <Panel x={1000} y={560} w={840} delay={0.8}>
        <Kicker>User personas</Kicker>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 12 }}>
          {[
            ["Nora, 28", "Operations Engineer", "Real-time dashboard, automatic alerts, clear information on abnormal water use", "Watching many servers and spotting excessive use before it becomes waste"],
            ["Khaled, 35", "Facility Manager", "Consumption reports, historical usage data, AI predictions of cooling needs", "Planning resources without enough information on water use and future cooling needs"],
          ].map(([n, r, need, ch]) => (
            <div key={n}>
              <div style={{ font: `800 24px ${UI.sans}` }}>{n}</div>
              <div style={{ font: `500 16px ${UI.sans}`, color: UI.cyan }}>{r}</div>
              <Body size={17} style={{ marginTop: 8 }}><b style={{ color: UI.text }}>Needs:</b> {need}</Body>
              <Body size={17} style={{ marginTop: 6 }}><b style={{ color: UI.text }}>Challenge:</b> {ch}</Body>
            </div>
          ))}
        </div>
      </Panel>
    </>),
  },

  /* 05 */ {
    id: "requirements", section: 3, title: "Key Requirements", clicks: 1, time: "0:35", stop: stops.requirements,
    say: "The FR numbers matter: every test case traces back to them. The highlighted rack, SVR-004, is the Elevated case FR1 shows and FR5 alerts on.",
    render: (s) => (<>
      <Panel x={80} y={140} w={900}>
        <Kicker>7 functional requirements · the system shall…</Kicker>
        {[
          ["Monitor", "Engineer", [["FR1", "display the real-time temperature of each server on the monitoring dashboard"], ["FR2", "display the real-time water consumption of each server and each AI task"]]],
          ["Predict & adjust", "System", [["FR3", "predict each server's cooling needs from its workload and the outside temperature"], ["FR4", "automatically adjust the cooling level to the predicted needs"]]],
          ["Alert", "Engineer", [["FR5", "alert engineers when water consumption exceeds a predefined threshold"], ["FR6", "alert engineers when an unusual consumption pattern is detected"]]],
          ["Report", "Manager", [["FR7", "generate water consumption reports per server and per AI task"]]],
        ].map(([g, actor, rows]) => (
          <div key={g as string} style={{ marginTop: 14 }}>
            <div style={{ font: `700 17px ${UI.sans}`, color: UI.cyan, letterSpacing: 1 }}>{(g as string).toUpperCase()} <span style={{ color: UI.muted, fontWeight: 500 }}>· {actor as string}</span></div>
            {(rows as string[][]).map(([id, t]) => (
              <div key={id} style={{ display: "flex", gap: 12, alignItems: "baseline", marginTop: 5 }}>
                <Id>{id}</Id><Body size={19} style={{ flex: 1 }}>{t}</Body>{id === "FR4" && sim}
              </div>
            ))}
          </div>
        ))}
        <Src>Report p.12 · FR4 is simulated in the prototype (no hardware control)</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 80, top: 622, width: 900 }}>
        <Panel x={0} y={0} w={900} delay={0} style={{ padding: "20px 30px" }}>
          <Kicker>5 non-functional requirements</Kicker>
          {[["NFR1", "Performance", "shows temperatures, water data and alerts quickly"], ["NFR2", "Usability", "simple, easy dashboard for engineers and managers"], ["NFR3", "Reliability", "accurate monitoring data and cooling predictions"], ["NFR4", "Security", "protects data; authorized users only"], ["NFR5", "Availability", "available whenever monitoring is needed"]].map(([id, n, t]) => (
            <div key={id} style={{ display: "flex", gap: 12, alignItems: "baseline", marginTop: 6 }}>
              <Id w={70}>{id}</Id><b style={{ width: 140, flex: "none", font: `700 18px ${UI.sans}` }}>{n}</b><Body size={18}>{t}</Body>
            </div>
          ))}
          <Src>Report p.13</Src>
        </Panel>
      </Reveal>
    </>),
  },

  /* 06 */ {
    id: "architecture", section: 4, title: "System Architecture", clicks: 1, time: "0:40", stop: stops.architecture,
    say: "Three tiers make the system easier to maintain and update (design decision 2); web-based so no installation is needed (design decision 1).",
    render: (s) => (<>
      <Panel x={80} y={140} w={900}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Kicker>Three-tier architecture</Kicker><Label kind="PROPOSED" /></div>
        <Body size={19} style={{ marginTop: 8 }}>Users (Engineer · Manager · Sustainability Officer) reach it in a browser, with no installation. Separating interface, processing and storage makes it easier to maintain and update.</Body>
        <Divider />
        <Item lead="1 · Presentation" leadW={200} size={19} gap={0}>Web interface: <b style={{ color: UI.text }}>Dashboard · Alerts · Reports</b></Item>
        <div style={{ font: `700 19px ${UI.sans}`, color: UI.cyan, marginTop: 14 }}>2 · Application <span style={{ color: UI.muted, fontWeight: 500 }}>processes data and runs the main functions</span></div>
        {[["Data Monitoring", "processes temperature and water readings", false], ["AI Prediction Model", "predicts cooling needs from workload + outside temperature", true], ["Cooling Simulation", "simulates cooling adjustments from the predictions", true], ["Smart Alert System", "alerts on threshold breaches and unusual patterns", false], ["Report Generator", "reports per server and per AI task", false], ["Access Control", "only authorized users get in", false]].map(([n, t, isSim]) => (
          <div key={n as string} style={{ display: "flex", gap: 12, alignItems: "baseline", marginTop: 5, paddingLeft: 20 }}>
            <b style={{ width: 230, flex: "none", font: `600 18px ${UI.sans}`, color: UI.text }}>{n as string}</b><Body size={18} style={{ flex: 1 }}>{t as string}</Body>{isSim ? sim : null}
          </div>
        ))}
        <div style={{ font: `700 19px ${UI.sans}`, color: UI.cyan, marginTop: 14 }}>3 · Data <span style={{ color: UI.muted, fontWeight: 500 }}>stores and manages system data</span></div>
        <div style={{ display: "flex", gap: 12, alignItems: "baseline", marginTop: 5, paddingLeft: 20 }}>
          <b style={{ width: 230, flex: "none", font: `600 18px ${UI.sans}` }}>Database</b><Body size={18}>temperatures, water use, workloads, environment, server and AI-task IDs, alerts</Body>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "baseline", marginTop: 5, paddingLeft: 20 }}>
          <b style={{ width: 230, flex: "none", font: `600 18px ${UI.sans}` }}>Simulated Data Source</b><Body size={18} style={{ flex: 1 }}>feeds readings into the database (no real data-centre access)</Body>{sim}
        </div>
        <Src>Report pp.18–19, 24</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 1020, top: 800, width: 820 }}>
        <Panel x={0} y={0} w={820} delay={0} style={{ padding: "18px 24px" }}>
          <Kicker>How the components interact</Kicker>
          <Body size={18} style={{ marginTop: 6 }}>Simulated data source <Arrow />database <Arrow />application layer: monitor · predict · simulate · detect · report <Arrow />web interface for authorized users</Body>
        </Panel>
      </Reveal>
    </>),
  },

  /* 07 */ {
    id: "sequence", section: 4, title: "Sequence Diagram", clicks: 1, time: "0:30", stop: stops.sequence,
    say: "The use-case diagram is in the report (p.15); this sequence shows the same use cases in action, from opening the dashboard to the alert decision.",
    render: (s) => (
      <Panel x={80} y={140} w={1760}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div><Kicker>UML sequence diagram</Kicker><Title size={30}>An operations engineer opens the dashboard</Title></div>
          <Src>Redrawn from report p.23 · prediction and cooling are simulated</Src>
        </div>
        <SequenceDiagram step={s} />
      </Panel>
    ),
  },

  /* 08 */ {
    id: "prototype", section: 5, title: "Prototype Demonstration", clicks: 2, time: "1:05", stop: stops.prototype,
    say: "Walk Dashboard → Alerts → Reports with the callouts. No live demo: these are the actual Figma screens.",
    render: (s, m) => {
      const screens = [
        { name: "Dashboard", fig: "Figure 1 · p.20", src: m.dashboard, items: [
          [<>Main entry view for <b>operations engineers</b></>, null],
          [<>KPIs: <b>28.4 °C</b> average · <b>12,560 L</b> total water · <b>128</b> active servers · <b>3</b> active alerts</>, "FR1 FR2"],
          [<>Daily water-consumption trend chart</>, "FR2"],
          [<>Server table: temperature, water, cooling status; <b style={{ color: UI.warn }}>SVR-004 31.2 °C Elevated</b></>, "FR1 FR2"],
          [<>Recent alerts with Acknowledge; navigation bar to Alerts and Reports</>, "FR5"],
        ] },
        { name: "Alerts", fig: "Figure 2 · p.21", src: m.alerts, items: [
          [<>Filters: Severity · Status · Server ID</>, null],
          [<>Summary cards: 3 active · 2 threshold exceeded · 1 unusual pattern · 5 acknowledged today</>, null],
          [<>Threshold-exceeded and unusual-pattern alerts with <b>usage vs threshold</b>, e.g. AL-001 · SVR-004 · 1,560 L / 1,200 L</>, "FR5 FR6"],
          [<>“Cooling Thresholds & Simulated AI Cooling Adjustment” panel holds <b>filter fields only</b></>, null],
          [<>Testing found: card counts ≠ table (I-03); filters and Acknowledge open the Dashboard (I-04)</>, "issue"],
        ] },
        { name: "Reports", fig: "Figure 3 · p.22", src: m.reports, items: [
          [<>Per Server / Per AI Task views · Apr 2024 range · Export Report</>, "FR7"],
          [<>KPIs: 12,560 L water saved · 15,200 L peak demand · top task Model Training · 92 % efficiency</>, null],
          [<>Charts: water by AI task; <b>water usage vs predicted cooling need</b></>, "FR3 SIM"],
          [<>Table: workload, temperature, water and <b>predicted cooling adjustment</b> (Increase / Maintain / Decrease)</>, "FR4 SIM"],
          [<>Testing found: Per Server toggle not linked (I-05); “Total Water Saved” equals Dashboard total consumption</>, "issue"],
        ] },
      ];
      const sc = screens[Math.min(s, 2)];
      return (<>
        <div key={sc.name} className="d3-panel" style={{ position: "absolute", left: 80, top: 140, width: 1344, animationDelay: s === 0 ? "1.1s" : "0s" }}>
          <img src={sc.src} alt={`HydroMind ${sc.name} screen, Figma prototype`} style={{ width: 1344, height: 756, display: "block", borderRadius: 10, boxShadow: `0 0 0 1px ${UI.line}, 0 24px 70px rgba(0,0,0,.6), 0 0 80px rgba(47,211,255,.18)` }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, font: `400 16px ${UI.sans}`, color: UI.muted }}>
            <span>Actual Figma screen, unaltered · {sc.fig}</span>
            <span>{["Dashboard", "Alerts", "Reports"].map((n) => <b key={n} style={{ marginLeft: 18, color: n === sc.name ? UI.cyan : UI.muted }}>{n}</b>)}</span>
          </div>
        </div>
        <Panel x={1452} y={140} w={388} delay={s === 0 ? 1.3 : 0} style={{ padding: "22px 22px" }}>
          <Kicker>Figma · high fidelity</Kicker>
          <div style={{ font: `800 34px ${UI.sans}`, marginTop: 4 }}>{sc.name}</div>
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}><Label kind="IN PROTOTYPE" /><Label kind="SIMULATED DATA" /></div>
          {sc.items.map(([t, tag], i) => (
            <div key={`${sc.name}${i}`} className="d3-in" style={{ marginTop: 14, animationDelay: `${0.15 * i}s`, borderLeft: `2px solid ${tag === "issue" ? UI.fail : UI.line}`, paddingLeft: 12 }}>
              <Body size={17} color={tag === "issue" ? "#ffc2cc" : "#d4e0f5"}>{t}</Body>
              {tag && tag !== "issue" && <div style={{ display: "flex", gap: 6, marginTop: 5 }}>{(tag as string).split(" ").map((x) => x === "SIM" ? <span key={x}>{sim}</span> : <span key={x}>{fr(x)}</span>)}</div>}
            </div>
          ))}
        </Panel>
      </>);
    },
  },

  /* 09 */ {
    id: "matrix", section: 5, title: "Main Features: Proposed vs Simulated", clicks: 1, time: "0:25", stop: stops.matrix,
    say: "The prototype demonstrates the interface and the flow, not backend logic.",
    render: (s) => {
      const rows: [string, string, string, string][] = [
        ["Temperature & water monitoring (FR1–2)", "✓", "✓ Dashboard, Reports", "Simulated data"],
        ["AI cooling prediction (FR3)", "✓", "✓ predicted values and chart (Reports)", "Simulated, no trained model"],
        ["Automatic cooling adjustment (FR4)", "✓", "✓ Increase / Maintain / Decrease labels (Reports)", "Simulated, no hardware control"],
        ["Threshold & unusual-pattern alerts (FR5–6)", "✓", "✓ Alerts screen", "Simulated data"],
        ["Reports per server / AI task (FR7)", "✓", "✓ Reports screen", "Per Server toggle not working"],
        ["Filters, Acknowledge, Export", "✓", "Controls shown", "Not working / not implemented"],
        ["Access control, live sensors", "✓", "—", "Future work"],
      ];
      const head = { font: `700 15px ${UI.sans}`, letterSpacing: 1.5, color: UI.muted, textTransform: "uppercase" as const };
      return (
        <Panel x={160} y={150} w={1600}>
          <Kicker>Main features</Kicker>
          <Title size={34}>What is designed, what the prototype shows, what is only simulated</Title>
          <div style={{ display: "grid", gridTemplateColumns: "520px 170px 1fr 380px", columnGap: 20, rowGap: 0, marginTop: 22 }}>
            <div style={head}>Feature</div><div style={head}><Label kind="PROPOSED" /></div><div style={head}><Label kind="IN PROTOTYPE" /></div><div style={head}>Status in prototype</div>
            {rows.map(([f, p, inp, st]) => (<Fragment key={f}>
              <div style={{ font: `600 20px ${UI.sans}`, padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.08)" }}>{f}</div>
              <div key={f + "p"} style={{ font: `700 22px ${UI.sans}`, color: UI.proposed, padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.08)" }}>{p}</div>
              <div key={f + "i"} style={{ font: `400 19px ${UI.sans}`, color: "#d4e0f5", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.08)" }}>{inp}</div>
              <div key={f + "s"} style={{ padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.08)" }}>
                <Reveal at={1} step={s}><span style={{ font: `600 19px ${UI.sans}`, color: st === "Future work" ? UI.future : st.startsWith("Simulated") ? UI.simulated : UI.fail }}>{st}</span></Reveal>
              </div>
            </Fragment>))}
          </div>
          <Src>Report pp.9, 12, 24, 26, 28, 31, 34</Src>
        </Panel>
      );
    },
  },

  /* 10 */ {
    id: "testing", section: 6, title: "Testing Method & Results", clicks: 2, time: "1:05", stop: stops.testing,
    say: "Every test case traces to a requirement. Four passed, but the notes show what still needs work; TC03 failed because the same server shows different values on different screens.",
    render: (s) => {
      const tc = [
        ["TC01", "FR1", "Server temperatures are displayed", "Dashboard shows temperature readings for the sample servers clearly", "SVR-001 to SVR-005 and the 28.4 °C average shown on the Dashboard", true],
        ["TC02", "FR2", "Water consumption data is displayed", "Water consumption shown for each server and AI task", "Per server on the Dashboard; per AI task on the Reports screen", true],
        ["TC03", "FR3–4", "Cooling prediction and automatic adjustment (simulation)", "Predicted cooling needs and the matching simulated adjustment are demonstrated", "Increase / Maintain / Decrease and usage-vs-predicted chart shown on Reports, but server values differ between screens", false],
        ["TC04", "FR5–6", "Water consumption alerts are displayed", "Alerts for threshold breaches and unusual consumption patterns", "Both alert types on the Alerts screen, each server's usage against its threshold", true],
        ["TC05", "FR7", "Water consumption reports are displayed", "Reports organised by server and AI task", "Reports by server and AI task, with charts, a detailed table and an export option", true],
      ] as const;
      const cell = { padding: "10px 0", borderTop: "1px solid rgba(255,255,255,.08)", font: `400 17px ${UI.sans}`, color: "#d4e0f5", lineHeight: 1.3 } as const;
      return (
        <Panel x={80} y={140} w={1760}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div><Kicker>Testing method</Kicker>
              <Body size={18} style={{ marginTop: 6, maxWidth: 1180 }}>Five test cases, each linked to Phase 2 functional requirements · run on the interactive Figma prototype with simulated data · actual result compared with expected · checks displayed information, navigation and simulated behaviour · <b style={{ color: UI.text }}>no backend or hardware testing</b></Body>
            </div>
            <Reveal at={1} step={s}><div style={{ font: `800 40px ${UI.sans}`, whiteSpace: "nowrap" }}><span style={{ color: UI.pass }}>4 passed</span> · <span style={{ color: UI.fail }}>1 failed</span></div></Reveal>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "84px 80px 300px 410px 1fr 110px", columnGap: 18, marginTop: 16 }}>
            {["Test", "FR", "Scenario", "Expected result", "Actual result", "Status"].map((h) => <div key={h} style={{ font: `700 14px ${UI.sans}`, letterSpacing: 1.5, color: UI.muted, textTransform: "uppercase", paddingBottom: 6 }}>{h}</div>)}
            {tc.map(([id, f, sc, ex, act, pass]) => (<Fragment key={id}>
              <div style={{ ...cell, font: `700 18px ${UI.mono}`, color: pass || s < 1 ? UI.text : UI.fail }}>{id}</div>
              <div key={id + "f"} style={{ ...cell, font: `600 16px ${UI.mono}`, color: "#9fb6e8" }}>{f}</div>
              <div key={id + "s"} style={cell}>{sc}</div>
              <div key={id + "e"} style={cell}>{ex}</div>
              <div key={id + "a"} style={cell}><Reveal at={1} step={s}>{act}</Reveal></div>
              <div key={id + "r"} style={cell}><Reveal at={1} step={s}><span style={{ font: `800 18px ${UI.sans}`, color: pass ? UI.pass : UI.fail, ...(pass ? {} : { background: "rgba(255,59,92,.15)", border: `1.5px solid ${UI.fail}`, borderRadius: 6, padding: "2px 8px" }) }}>{pass ? "✓ PASS" : "✗ FAIL"}</span></Reveal></div>
            </Fragment>))}
          </div>
          <Reveal at={2} step={s} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 14 }}>
            <div style={{ padding: "12px 16px", borderLeft: `3px solid ${UI.fail}`, background: "rgba(255,59,92,.08)", borderRadius: 8 }}>
              <Kicker color={UI.fail}>Why TC03 failed</Kicker>
              <Body size={18} color={UI.text} style={{ marginTop: 4 }}>Server values differ between screens (e.g. SVR-001, SVR-004): 31.2 °C is “Elevated” on the Dashboard but “Normal” in Reports.</Body>
            </div>
            <div style={{ padding: "12px 16px", borderLeft: `3px solid ${UI.simulated}`, background: "rgba(255,176,32,.06)", borderRadius: 8 }}>
              <Kicker color={UI.simulated}>Notes on passed tests</Kicker>
              <Body size={16} style={{ marginTop: 4 }}>TC01 only 5 of 128 active servers listed · TC02 AI-task data only in Reports · TC04 summary counts ≠ table; filters and Acknowledge open the Dashboard · TC05 Per Server toggle not interactive; date range shows 2024</Body>
            </div>
          </Reveal>
          <Src>Report pp.27–28</Src>
        </Panel>
      );
    },
  },

  /* 11 */ {
    id: "issues", section: 6, title: "Issues Found", clicks: 1, time: "0:30", stop: stops.issues,
    say: "These come from the prototype's links and simulated data, not from the system design.",
    render: (s) => {
      const issues = [
        ["I-01", "TC03", "The same servers show different temperature and water consumption values on the Dashboard, Alerts and Reports screens.", "Data inconsistency", 0],
        ["I-02", "TC03", "A temperature of 31.2 °C is marked “Elevated” on the Dashboard but “Normal” on the Reports screen.", "Data inconsistency", 0],
        ["I-03", "TC04", "The alert summary cards show incorrect counts: Threshold Exceeded 2 vs 3 in the table · Unusual Pattern 1 vs 2 · Acknowledged Today 5 vs 2.", "Data inconsistency", 0],
        ["I-04", "TC04", "The filters and the Acknowledge button navigate to the Dashboard instead of performing their action.", "Navigation defect", 1],
        ["I-05", "TC05", "The “Per Server” toggle is not linked and does not change the report view.", "Non-functional element", 1],
      ] as const;
      return (
        <Panel x={120} y={140} w={1680}>
          <Kicker>Issue log</Kicker>
          <Title size={34}>Five documented issues, as recorded during testing</Title>
          <div style={{ marginTop: 14 }}>
            {issues.map(([id, tc, d, type, at]) => (
              <Reveal key={id} at={at} step={s}>
                <div style={{ display: "grid", gridTemplateColumns: "80px 80px 1fr 250px", gap: 18, alignItems: "center", padding: "13px 0", borderTop: "1px solid rgba(255,255,255,.08)" }}>
                  <b style={{ font: `700 20px ${UI.mono}`, color: UI.fail }}>{id}</b>
                  <span style={{ font: `600 17px ${UI.mono}`, color: "#9fb6e8" }}>{tc}</span>
                  <Body size={20} color={UI.text}>{d}</Body>
                  <span style={{ font: `600 17px ${UI.sans}`, color: UI.simulated, textAlign: "right" }}>{type}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal at={1} step={s} style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 22, marginTop: 12 }}>
            <div style={{ padding: "12px 16px", borderLeft: `3px solid ${UI.cyan}`, background: "rgba(47,211,255,.06)", borderRadius: 8 }}>
              <Kicker>Root cause → fix</Kicker>
              <Body size={18} style={{ marginTop: 4 }}>The prototype's linking and simulated data, not the system's intended design → one shared data source and corrected prototype links.</Body>
            </div>
            <div style={{ padding: "12px 16px", border: `1.5px dashed ${UI.muted}`, borderRadius: 8 }}>
              <Kicker color={UI.muted}>Also observed · not in the issue log</Kicker>
              <Body size={18} style={{ marginTop: 4 }}>Reports “Total Water Saved: 12,560 L” equals Dashboard “Total Water Consumption: 12,560 L”.</Body>
            </div>
          </Reveal>
          <Src>Report p.29; observation from the Dashboard and Reports screens (pp.20, 22)</Src>
        </Panel>
      );
    },
  },

  /* 12 */ {
    id: "reflection", section: 7, title: "Reflection & Lessons Learned", clicks: 1, time: "0:30", stop: stops.reflection,
    say: "Each phase built on the last; testing the prototype taught us the most.",
    render: (s) => (<>
      <Panel x={80} y={140} w={860}>
        <Kicker>Reflection on the project's development</Kicker>
        <Title size={34}>Across four phases, we turned a real-world sustainability challenge into a structured software engineering solution.</Title>
        <div style={{ marginTop: 20, display: "grid", gap: 10 }}>
          {[["Phase 1", "Problem definition", "problem, target users, proposed solution, scope"], ["Phase 2", "Requirements analysis", "FR / NFR, user personas, use-case diagram and descriptions"], ["Phase 3", "System design", "three-tier architecture, wireframes, UML sequence diagram, design decisions"], ["Phase 4", "Prototype & testing", "Figma prototype, five test cases, issue log, limitations"]].map(([p, n, t], i) => (
            <div key={p} style={{ display: "flex", gap: 16, alignItems: "baseline" }}>
              <span style={{ font: `700 16px ${UI.mono}`, color: ["#ff8a3d", "#f2b03a", "#7fd0ff", UI.cyan][i], width: 80, flex: "none" }}>{p}</span>
              <b style={{ width: 240, flex: "none", font: `700 20px ${UI.sans}` }}>{n}</b>
              <Body size={18}>{t}</Body>
            </div>
          ))}
        </div>
        <Src>Report pp.10, 32</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 980, top: 440, width: 860 }}>
        <Panel x={0} y={0} w={860} delay={0}>
          <Kicker>Lessons learned by the team</Kicker>
          <Item lead="End-to-end SDLC" leadW={250} size={18}>From problem definition and requirements to architecture, UML, prototyping and structured testing</Item>
          <Item lead="Requirements traceability" leadW={250} size={18}>Mapping TC01–TC05 to FR1–FR7 showed how clear specifications guide design and validation</Item>
          <Item lead="Data consistency & UI/UX" leadW={250} size={18}>Keep data unified across screens and verify workflows before building the backend</Item>
          <Item lead="Teamwork & integration" leadW={250} size={18}>Tasks split across five members, with regular peer reviews and shared formatting checks</Item>
          <Src>Report p.32</Src>
        </Panel>
      </Reveal>
    </>),
  },

  /* 13 */ {
    id: "future", section: 7, title: "Challenges & Future Improvements", clicks: 2, time: "0:40", stop: stops.future,
    say: "Each future step answers a challenge or limitation we met.",
    render: (s) => (<>
      <Panel x={80} y={140} w={880}>
        <Kicker>Challenges encountered · and how we overcame them</Kicker>
        {[
          ["No real data-centre telemetry", "Live data from Saudi AI data centres was restricted by security and privacy policies.", "Realistic simulated datasets: SVR-001 to SVR-005 × Model Training, Inference, Data Processing, Model Tuning."],
          ["Cross-screen data inconsistencies", "Found in TC03 and TC04: different readings per screen; summary cards ≠ table.", "Every defect logged (I-01 to I-05); a standard data schema so future versions use one central data source."],
          ["Static prototype controls", "Filters, Acknowledge and the Per Server toggle redirected to the Dashboard or did nothing.", "Documented openly as system limitations; full interactivity planned for the next phase."],
        ].map(([h, p, f], i) => (
          <div key={h} style={{ marginTop: 16 }}>
            <div style={{ font: `700 21px ${UI.sans}` }}><span style={{ color: "#ff8a3d", font: `700 17px ${UI.mono}`, marginRight: 10 }}>{i + 1}</span>{h}</div>
            <Body size={17} style={{ marginTop: 3 }}>{p}</Body>
            <Body size={17} color={UI.text} style={{ marginTop: 3 }}><span style={{ color: UI.pass }}>→ </span>{f}</Body>
          </div>
        ))}
        <Divider />
        <Kicker color={UI.muted}>Current limitations (p.31)</Kicker>
        <Body size={16} style={{ marginTop: 6 }}>Simulated data · no hardware integration · simulated cooling adjustments · limited AI prediction · limited interactivity · limited scope</Body>
        <Src>Report pp.31, 33</Src>
      </Panel>
      <Reveal at={1} step={s} style={{ position: "absolute", left: 1000, top: 140, width: 840 }}>
        <Panel x={0} y={0} w={840} delay={0}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Kicker>Future improvements · prototype → production</Kicker><Label kind="FUTURE" /></div>
          {[["Live IoT + backend", "sensors, smart water-flow meters, BMS, time-series database (e.g. InfluxDB or PostgreSQL)"], ["Trained ML prediction", "a validated model (e.g. time-series forecasting or Gradient Boosting) on historical workloads and Saudi climate data"], ["Full interactivity", "search, severity and status filters, live Acknowledge, Per Server / Per AI Task switching"], ["RBAC & authentication", "permissions for engineers, facility managers and sustainability officers"], ["Export + more metrics", "one-click PDF / CSV reports; PUE alongside WUE"]].map(([h, t], i) => (
            <div key={h} style={{ display: "flex", gap: 14, alignItems: "baseline", marginTop: 12 }}>
              <span style={{ font: `700 17px ${UI.mono}`, color: UI.cyan, width: 20, flex: "none" }}>{i + 1}</span>
              <b style={{ width: 230, flex: "none", font: `700 19px ${UI.sans}` }}>{h}</b>
              <Body size={17}>{t}</Body>
            </div>
          ))}
          <Src>Report p.34</Src>
        </Panel>
      </Reveal>
      <Reveal at={2} step={s} style={{ position: "absolute", left: 1000, top: 740, width: 840 }}>
        <Panel x={0} y={0} w={840} delay={0} style={{ textAlign: "center", borderTop: `2px solid ${UI.pass}` }}>
          <div style={{ font: `800 40px ${UI.sans}` }}>Hydro<span style={{ color: UI.cyan }}>Mind</span>: Measure · Control · Reduce</div>
          <div style={{ font: `600 28px ${UI.sans}`, color: "#c8d6f0", marginTop: 10 }}>Thank you · Questions?</div>
        </Panel>
      </Reveal>
    </>),
  },
];

export const TOTAL_CLICKS = SLIDES.reduce((a, s) => a + s.clicks, 0);
