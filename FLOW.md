# Flow — v5 · exactly 7 slides, one per required section (D-027) · 11 clicks, 7:20 (limit 8:00)

Built in `deck/three/deck7.tsx` (route `/deck`). Same 3D room, camera moves, transitions, kit and navigation as v4; orange (●) means only **simulated in the prototype**.

| # | Section | On arrival | Click 1 | Click 2 | Time |
|---|---|---|---|---|---|
| 1 | Project Title and Team Members | logo, title, team, course, instructor | – | – | 0:15 |
| 2 | Problem Definition and Project Objectives | problem chain + one line | why it matters (27 billion L, Saudi Arabia) + problem statement | objectives (Monitor, Predict ●, Alert), scope | 1:05 |
| 3 | Target Users and Key Functional & Non-functional Requirements | 3 user groups + 2 personas | FR1–7 in four groups (FR3–4 ●) | NFR1–5: Performance, Usability, Reliability, Security, Availability | 1:00 |
| 4 | System Architecture and Key Design Diagrams | three layers + how data moves | full UML sequence diagram (p.23) + 5-step key and alert decision | – | 1:05 |
| 5 | Prototype Demonstration and Main Features | Dashboard (full-size screenshot) + side panel: what it shows, FRs, implementation status | Alerts | Reports (Export: not verified in testing) | 1:25 |
| 6 | Testing and Results | method (Figma prototype, simulated data, no backend/hardware) + TC01–05 | results 4 passed · 1 failed, why TC03 failed, notes on passed tests | issue log I-01…I-05, cause → fix, 12,560 L observation | 1:25 |
| 7 | Reflection, Lessons Learned, and Future Improvements | four phases + four lessons | challenges + limitations (what remains incomplete) | future improvements (FUTURE) + thank you | 1:05 |

Facts: the fact sheet below still applies.

---

## Superseded: v4 (14 screens, D-026)

### v4 · simplified academic direction (D-026) · 7 sections, 14 screens, 15 clicks, 7:40

Built in `deck/three/deckV2.tsx` (route `/deck`). One idea per screen, large text, simple diagrams; same 3D room, camera moves, transitions and navigation.
Orange (●) means only one thing: **simulated in the prototype** (shown with sample data, not implemented or operational). Alerts, heat and issues use red-pink.

| # | Sec | Screen | One idea | Arrival | Clicks | Time |
|---|---|---|---|---|---|---|
| 01 | 1 | Title & team | who we are | title, team, course | 0 | 0:10 |
| 02 | 2 | The problem | cooling AI servers uses a lot of water | chain + cause | 2 (why it matters · problem statement) | 0:40 |
| 03 | 2 | Objectives | measure, control, reduce | 3 objectives | 1 (scope) | 0:30 |
| 04 | 3 | Target users | who will use HydroMind | 3 groups + 2 personas | 0 | 0:20 |
| 05 | 3 | Requirements | 7 FR in 4 groups | FR1–7 | 1 (NFR1–5) | 0:35 |
| 06 | 4 | Architecture | three layers, one job each | layer diagram, coloured 3D slabs | 1 (how data moves) | 0:35 |
| 07 | 4 | How the system works | sequence diagram in 5 steps | steps 1–5 | 1 (alert decision) | 0:25 |
| 08 | 4 | UML sequence diagram | the full design reference | redrawn p.23 diagram, steps numbered 1–5 | 0 | 0:15 |
| 09 | 5 | Prototype | the actual Figma screens | Dashboard | 2 (Alerts · Reports) | 1:05 |
| 10 | 5 | Main features | shown vs simulated | 2 columns | 1 (not working · future) | 0:20 |
| 11 | 6 | Testing & results | method, 5 TCs | method + TCs | 2 (results 4 passed · 1 failed · why TC03 failed) | 1:05 |
| 12 | 6 | Issues | I-01 … I-05 | I-01–03 | 1 (I-04, I-05, cause, also observed) | 0:30 |
| 13 | 7 | Reflection & lessons | four phases | phases | 1 (lessons) | 0:30 |
| 14 | 7 | Challenges, limitations & future | what we met, what comes next | challenges + limitations | 2 (future · thank you) | 0:40 |

Speaker notes: the `say` line of each screen in deckV2.tsx. Facts: the fact sheet below still applies.

---

## Superseded: v3.2 details (kept for the fact sheet and history)

The approved plan: every slide, its one idea, what shows on arrival and what each click adds.
Change it only with the owner, and record the change in `DECISIONS.md`.

**Talk:** HydroMind – Smart Water Cooling · **Audience:** SE1201 instructor (Dr. Omaima A. Fallatah) and class, projector · **Length:** 7 min 40 s target, 8 min hard limit (20 s buffer) · **Sections:** 7 (required) · **Slides:** 13 · **Clicks:** 15 · **Language:** English, LTR · **Identity:** Interactive 3D data centre (D-021)

**Source:** `Copy of SWE Project (2).pdf` (34 pages). Every fact below comes from it, with page numbers (p.NN). Nothing has been invented.
**Replaces:** v2 (11 slides, approved D-012), archived in `~/.Trash/hydromind-deck-flow-v2-11slides-2026-12-14/`.

---

## Rules for this version

- The seven required sections, in order, each clearly labelled on screen.
- One main message per slide; **at most 2 clicks** per slide.
- Whatever can be read together arrives together. No paragraphs.
- **Status labels** on every capability: `PROPOSED` · `IN PROTOTYPE` · `SIMULATED`.
- **Section marker** on every slide: small tag top left, "Section 4 / 7 · System Architecture", plus a thin 7-segment progress bar (heat → cool gradient), so the instructor can always see which section is on screen.
- **Say:** each slide has a short speaker-notes line for the presenter window. It's spoken, not shown.

---

## Sections and timing

| Section | Slides | Time |
|---|---|---|
| 1 · Project Title and Team Members | 01 | 0:10 |
| 2 · Problem Definition and Project Objectives | 02, 03 | 1:10 |
| 3 · Target Users and Key Functional & Non-functional Requirements | 04, 05 | 0:55 |
| 4 · System Architecture and Key Design Diagrams | 06, 07 | 1:10 |
| 5 · Prototype Demonstration and Main Features | 08, 09 | 1:30 |
| 6 · Testing and Results | 10, 11 | 1:35 |
| 7 · Reflection, Lessons Learned, and Future Improvements | 12, 13 | 1:10 |
| **Total** | **13** | **7:40** (+0:20 buffer) |

## Slide overview

| # | Sec | Slide | Main message | Arrival | Clicks | Time |
|---|---|---|---|---|---|---|
| 01 | 1 | Project Title & Team | who we are | 3D cover in the data-centre aisle | 0 | 0:10 |
| 02 | 2 | The Problem | AI cooling wastes water; Saudi Arabia can't afford it | heat → water chain | 2 | 0:40 |
| 03 | 2 | Project Objectives | HydroMind's three objectives, within a clear scope | definition + 3 objectives | 1 | 0:30 |
| 04 | 3 | Target Users | three user groups, two personas | 3 user cards | 0 | 0:20 |
| 05 | 3 | Key Requirements | 7 functional + 5 non-functional | FR groups | 1 | 0:35 |
| 06 | 4 | System Architecture | three tiers | full diagram | 1 | 0:40 |
| 07 | 4 | Sequence Diagram | one dashboard visit, step by step | lifelines + first steps | 1 | 0:30 |
| 08 | 5 | Prototype Demonstration | Figma prototype, three real screens | Dashboard screenshot (original, unaltered) | 2 | 1:05 |
| 09 | 5 | Main Features: Proposed vs Simulated | what's designed, shown, simulated | matrix, 2 columns | 1 | 0:25 |
| 10 | 6 | Testing Method & Results | 5 test cases: 4 passed, 1 failed | method + 5 grey tiles | 2 | 1:05 |
| 11 | 6 | Issues Found | the five documented issues, as logged | I-01, I-02, I-03 (data inconsistency) | 1 | 0:30 |
| 12 | 7 | Reflection & Lessons Learned | four phases, four lessons | reflection + 4-phase rail | 1 | 0:30 |
| 13 | 7 | Challenges & Future Improvements | three challenges and how we met them; prototype → production | 3 challenges | 2 | 0:40 |

---

## Section 1 · Project Title and Team Members

## 01 · Project Title & Team · 0:10
**Main message:** who we are and what we built.
**Content on screen:** HydroMind · Smart Water Cooling for AI Data Centers · Bayader Alfaifi · Maathr ALharthi · Alaa Alshehri · Rahaf Alharbi · Ruwaida Alsubhi · Software Engineering Fundamentals (SE1201) · Dr. Omaima A. Fallatah · "SE1201 · Final project" label.
**Visual elements:** the 3D data-centre aisle with title, team and course on a dark backdrop (D-025); university logo top left, transparent, not recoloured (D-018). No section marker on the cover.
**Clicks:** none.
**Say:** one sentence of introduction.
**Source:** p.2–3.

---

## Section 2 · Problem Definition and Project Objectives

## 02 · The Problem · 0:40
**Main message:** AI data centres use water to cool servers, cooling doesn't adapt to need, and in Saudi Arabia water is scarce.
**Content on screen:**
- Arrival: chain **AI servers → Heat → Water-based cooling → Wasted water**; caption: "Cooling runs the same way, whatever the workload or weather."
- Click 1: **≈ 27 billion litres**, "freshwater Google reported using in 2024"; beside it, **Saudi Arabia: hot climate · limited water**.
- Click 2: problem statement bar: **"No software to monitor cooling water, detect excessive use, and optimise cooling to actual need."**
**Visual elements:** chain draws on arrival, the chain's links glowing from hot (orange) to cool (cyan); litres counter; outline of Saudi Arabia.
**Clicks:** 2.
**Say:** water cooling is essential but wasteful when it ignores workload; in a hot, water-scarce country this is a real cost.
**References PDF:** Google Environmental Report, 2025 (cited p.5).
**Source:** p.4–6.

## 03 · Project Objectives · 0:30
**Main message:** HydroMind sets out to measure, control and reduce the water used for cooling.
**Content on screen:**
- Arrival: **HydroMind** · "Web-based intelligent monitoring for data-centre cooling" · `PROPOSED`, and three objectives, each paired with the component that delivers it:
  1. **Monitor**: real-time temperature and water use, per server and per AI task → *Monitoring dashboard*
  2. **Optimise**: predict each server's cooling need from workload and outside temperature; cool only as needed → *Predictive cooling model*
  3. **Alert**: notify engineers about threshold breaches and unusual patterns → *Smart alerts*
  Footer goal: **Measure · Control · Reduce: lower costs, protect limited water.**
- Click 1: scope strip: ✓ **In:** dashboard · predictive cooling · smart alerts · ✗ **Out:** physical cooling equipment · automatic server shutdown · electricity optimisation.
**Visual elements:** three objective cards (icon, verb, one line), the component name as a small tag under each.
**Clicks:** 1.
**Say:** the objectives answer the three verbs of the problem statement.
**Note:** the report has no section titled "Objectives". They are taken word for word from the problem statement (p.6), the proposed solution (p.7) and the scope (p.8).
**Source:** p.6–8.

---

## Section 3 · Target Users and Key Functional & Non-functional Requirements

## 04 · Target Users · 0:20
**Main message:** built for three user groups.
**Content on screen:**
- **Operations engineers & cooling technicians** · primary · persona *Nora, 28*: needs real-time data and instant alerts
- **Facility managers** · secondary · persona *Khaled, 35*: needs reports and cooling predictions
- **Sustainability officers** · supporting: track water-saving goals
**Visual elements:** three cards with role icons; persona chips on the first two.
**Clicks:** none.
**Say:** Nora and Khaled are our personas; the requirements on the next slide serve them.
**Source:** p.5, p.14.

## 05 · Key Requirements · 0:35
**Main message:** 7 functional requirements in four jobs, plus 5 quality requirements.
**Content on screen:**
- Arrival: four FR groups, each with its actor:
  - **Monitor** (Engineer): FR1 server temperature · FR2 water per server and AI task
  - **Predict & adjust** (System): FR3 predict cooling need · FR4 auto-adjust cooling (`SIMULATED` in prototype)
  - **Alert** (Engineer): FR5 threshold exceeded · FR6 unusual pattern
  - **Report** (Manager): FR7 reports per server and AI task
- Click 1: NFR strip: **Performance · Usability · Reliability · Security · Availability** (icon + one word + a 3–5-word line each)
**Visual elements:** four quadrant cards with FR badges (they return on slide 10); five-icon strip.
**Clicks:** 1.
**Say:** the FR numbers matter: every test case traces back to them.
**Source:** p.12–13.

---

## Section 4 · System Architecture and Key Design Diagrams

## 06 · System Architecture · 0:40
**Main message:** a three-tier architecture separates interface, logic and data.
**Content on screen:**
- Arrival: the full diagram, redrawn cleanly:
  - **Users**: Engineer · Manager · Sustainability Officer
  - **Presentation layer**: Dashboard · Alerts · Reports
  - **Application layer**: Data Monitoring · AI Prediction Model · Cooling Simulation · Smart Alert System · Report Generator · Access Control
  - **Data layer**: Database ← Simulated Data Source
- Click 1: `SIMULATED` tags light up on **Simulated Data Source**, **AI Prediction Model** and **Cooling Simulation**; the rest is tagged `PROPOSED`.
**Visual elements:** layered diagram, the layers stacked like a server rack; data particles flow upward in a slow loop.
**Clicks:** 1.
**Say:** three tiers make the system easier to maintain and update (design decision 2); we chose a web-based system so no install is needed (design decision 1).
**Source:** p.18–19, p.24.

## 07 · Sequence Diagram · 0:30
**Main message:** what happens when an engineer opens the dashboard.
**Content on screen:**
- Arrival: lifelines **Engineer · Dashboard · Data Monitoring · Data Layer · AI Prediction · Cooling Simulation · Smart Alerts**, and the first three steps:
  1. Open dashboard → request data → retrieve temperature, water use, workload
  2. Predict cooling needs
  3. Simulate cooling adjustment
- Click 1: the alert part:
  4. Check water consumption → detect threshold or unusual usage
  5. **alt** frame: excessive → send alert → display alert · normal → no alert needed
  6. Display monitoring results
**Visual elements:** the report's sequence diagram redrawn in the 3D deck's colours, on a full-width panel over the architecture view (D-025); the alt frame outlined in heat orange.
**Clicks:** 1.
**Say:** the use-case diagram (p.15) is in the report; this sequence shows the same use cases in action.
**Source:** p.23.

---

## Section 5 · Prototype Demonstration and Main Features

## 08 · Prototype Demonstration · 1:05 (largest visual space)
**Main message:** we built a high-fidelity, clickable Figma prototype of the three screens.
**Content on screen:**
- Arrival: the **three real Figma screenshots** large, side by side, joined by navigation lines: **Dashboard · Alerts · Reports**. Header: "Figma · high-fidelity · clickable navigation" + `IN PROTOTYPE · SIMULATED DATA`.
- Click 1: one callout per screen:
  - **Dashboard**: 28.4 °C avg · 12,560 L · 128 servers · 3 alerts; SVR-004 31.2 °C "Elevated"
  - **Alerts**: threshold and unusual-pattern alerts, *usage vs threshold* (e.g. 1,560 L / 1,200 L, as on the Figma screen)
  - **Reports**: per AI task; predicted adjustment **Increase / Maintain / Decrease** (`SIMULATED`)
**Visual elements:** screenshots fill most of the stage on a dark surface; thin callout lines.
**Clicks:** 2 (Dashboard → Alerts → Reports; original 1920×1080 Figma screenshots, unaltered, D-025).
**Say:** walk Dashboard → Alerts → Reports with the callouts. No live demo (D-008).
**Kept from D-010:** nothing claims cooling adjustments are demonstrated on the Alerts screen; its "Cooling Thresholds & Simulated AI Cooling Adjustment" panel holds only filter fields.
**Media:** 2× exports of the three Figma frames: **needed** (the report's copies are 864×486 px).
**Source:** p.20–22, p.26, p.30.

## 09 · Main Features: Proposed vs Simulated · 0:25
**Main message:** what is designed, what the prototype shows, what is only simulated.
**Content on screen:**
- Arrival: columns **Feature | Proposed | In Figma prototype**.
- Click 1: column **Status in prototype** fills in.

| Feature | Proposed | In Figma prototype | Status in prototype |
|---|---|---|---|
| Temperature & water monitoring (FR1–2) | ✓ | ✓ Dashboard, Reports | Simulated data |
| AI cooling prediction (FR3) | ✓ | ✓ values shown | Simulated, no trained model |
| Automatic cooling adjustment (FR4) | ✓ | ✓ Increase / Maintain / Decrease labels (Reports) | Simulated, no hardware control |
| Threshold & unusual alerts (FR5–6) | ✓ | ✓ Alerts screen | Simulated data |
| Reports per server / AI task (FR7) | ✓ | ✓ Reports screen | Per Server toggle not working |
| Filters, Acknowledge, Export | ✓ | Controls shown | Not working / not implemented |
| Access control, live sensors | ✓ | — | Future work |

**Clicks:** 1.
**Say:** the prototype demonstrates the interface and flow, not backend logic.
**Source:** p.9, p.12, p.24, p.26–28, p.31, p.34.

---

## Section 6 · Testing and Results

## 10 · Testing Method & Results · 1:05
**Main message:** five test cases, each traced to a requirement: 4 passed, 1 failed.
**Content on screen:**
- Arrival:
  - Method strip: **Run on the Figma prototype · simulated data · checks displayed info, navigation, simulated behaviour · no backend or hardware testing**
  - Five grey tiles: **TC01 → FR1** temperatures · **TC02 → FR2** water consumption · **TC03 → FR3–4** cooling prediction & adjustment · **TC04 → FR5–6** alerts · **TC05 → FR7** reports
- Click 1: tiles show results: TC01 ✓ · TC02 ✓ · **TC03 ✗ FAIL** (red, enlarged) · TC04 ✓ · TC05 ✓; tally **4 passed · 1 failed**.
- Click 2: TC03 callout: **"Server values differ between screens; 31.2 °C is 'Elevated' on Dashboard but 'Normal' in Reports."**
**Visual elements:** five large tiles; the tally large; TC03 in the fail colour (#FF3B5C), the passes in green.
**Clicks:** 2.
**Say:** the four passed tests still had notes: only 5 of 128 servers listed; AI-task data only in Reports; alert counts and controls; Per Server toggle and 2024 date range.
**Source:** p.27–28.

## 11 · Issues Found · 0:30
**Main message:** testing documented five issues; we show all five exactly as logged.
**Content on screen:** five issue rows, each with its ID, related test, description and type, wording from the issue log (p.29):
- Arrival, **Data inconsistency** (3):
  - **I-01 · TC03**: the same servers show different temperature and water consumption values on the Dashboard, Alerts and Reports screens.
  - **I-02 · TC03**: 31.2 °C is marked "Elevated" on the Dashboard but "Normal" on the Reports screen.
  - **I-03 · TC04**: the alert summary cards show incorrect counts: Threshold Exceeded 2 vs 3 in the table · Unusual Pattern 1 vs 2 · Acknowledged Today 5 vs 2.
- Click 1:
  - **I-04 · TC04 · Navigation defect**: the filters and the Acknowledge button go to the Dashboard instead of performing their action.
  - **I-05 · TC05 · Non-functional element**: the "Per Server" toggle is not linked and does not change the report view.
  - Root cause → fix (p.29): *the prototype's linking and simulated data, not the intended design → one shared data source + corrected prototype links.*
  - Set apart in a dashed outline, **"Also observed (not in issue log)"**: Reports "Total Water Saved 12,560 L" equals Dashboard "Total Water Consumption 12,560 L" (D-009).
**Visual elements:** in the 3D room, the testing wall's lower band. Five issue rows; ID badge, test-case tag and type label on each. Types are the report's own: Data inconsistency ×3 · Navigation defect · Non-functional element.
**Clicks:** 1.
**Say:** these come from the prototype's links and data, not from the system design.
**Source:** p.29, p.20, p.22.

---

## Section 7 · Reflection, Lessons Learned, and Future Improvements

## 12 · Reflection & Lessons Learned · 0:30
**Main message:** looking back on how we built HydroMind, and what it taught us.
**Content on screen:**
- Arrival, **Reflection on the project's development**: "Over four phases, we turned a real-world sustainability challenge into a structured software engineering solution." (p.32). Under it, a four-phase rail: **Phase 1** problem definition → **Phase 2** requirements engineering → **Phase 3** architecture & UML modelling → **Phase 4** prototyping & structured testing.
- Click 1, **Lessons learned by the team** (p.32):
  - **End-to-end SDLC**: practical experience from problem definition to tested prototype
  - **Requirements traceability**: every test case TC01–TC05 mapped to FR1–FR7
  - **Data consistency & UI/UX evaluation**: keep data unified across screens and check workflows before backend development
  - **Teamwork & integration**: tasks split across five members, with regular peer reviews and shared formatting checks
**Visual elements:** the four phases as the 3D room's progress rail lighting up in order; four lesson rows with check marks.
**Clicks:** 1.
**Say:** each phase built on the last; the testing phase taught us the most.
**Source:** p.32.

## 13 · Challenges & Future Improvements · 0:40
**Main message:** what was hard, how we dealt with it, and what comes next.
**Content on screen:**
- Arrival, **Challenges encountered during development** (p.33), each with how we overcame it:
  1. **No access to real data-centre telemetry**: live data from Saudi AI data centres was restricted by security and privacy policies → realistic simulated datasets (SVR-001 to SVR-005 × Model Training, Inference, Data Processing, Model Tuning)
  2. **Cross-screen data inconsistencies** (TC03, TC04) → all defects logged as I-01 to I-05; a standard data schema so future versions use one central data source
  3. **Static prototype controls**: filters, Acknowledge, Per Server → documented transparently as system limitations; full interactivity planned for the next phase
  - Small strip under the challenges, **Current limitations** (p.31): simulated data · no hardware integration · simulated cooling adjustments · limited AI prediction · limited interactivity · limited scope
- Click 1, **Future improvements** (p.34), a rail from **Prototype** to **Production**:
  1. **Live IoT + backend**: sensors, water flow meters, BMS, time-series DB (e.g. InfluxDB / PostgreSQL)
  2. **Trained ML prediction**: on historical workloads and Saudi climate data
  3. **Full interactivity**: search, filters, Acknowledge, Per Server / Per AI Task
  4. **RBAC & authentication**
  5. **One-click PDF / CSV export + PUE alongside WUE**
- Click 2: conclusion: **"HydroMind: Measure · Control · Reduce"** · **Thank you · Questions?**
**Visual elements:** the 3D future stop: a live sensor appears on every rack (`FUTURE`). The challenges are shown as three rows (problem → solution); the rail glows from prototype to production.
**Clicks:** 2.
**Say:** each future step answers a challenge or limitation we met.
**Source:** p.31, p.33, p.34.

---

## What changed from v2

| v2 | v3 |
|---|---|
| 03 Meet HydroMind (solution) | → 03 **Project Objectives** (same three components, framed as objectives; scope moved here) |
| 04 Users & Scope | → 04 **Target Users** (scope moved to 03) |
| 06 Architecture & How It Works | → split: 06 **Architecture** + 07 **Sequence Diagram** ("key design diagrams") |
| 10 Issues & Limitations | → split: 11 **Issues Found** (Section 6) + limitations to 12 (Section 7) |
| 11 Future Work & Conclusion | → 12 **Reflection & Lessons Learned** + 13 **Challenges & Future Improvements** (v3.1, D-024) |
| no lessons on screen | → lessons learned now on slide 12 (required by Section 7) |
| — | section marker + 7-segment progress bar on every slide |

All approved content stays: real problem and Saudi relevance, three components, FR1–FR7 and NFR1–NFR5, three-tier architecture, three real screenshots, proposed / in-prototype / simulated, all five test cases, 4 passed / 1 failed with TC03, I-01 to I-05 plus the separate observation, limitations, future work.

---

## Fact sheet (every number on screen)

| Fact | Value | Page |
|---|---|---|
| Google freshwater use, 2024 | ≈ 7.2 billion gallons ≈ 27 billion litres (Google Environmental Report 2025) | 5 |
| Requirements | 7 functional · 5 non-functional | 12–13 |
| Personas | Nora, 28 · Khaled, 35 | 14 |
| Dashboard (simulated) | 28.4 °C · 12,560 L · 128 servers · 3 alerts · SVR-004 31.2 °C Elevated | 20 |
| Alerts (simulated) | AL-001 · SVR-004 · 1,560 L / 1,200 L (Figma screen; D-025) · cards 3 / 2 / 1 / 5 | 21 |
| Reports (simulated) | Total Water Saved 12,560 L · peak 15,200 L · Model Training · 92 % | 22 |
| Tests | TC01–TC05 · 4 passed · 1 failed (TC03) | 28 |
| Issues | I-01, I-02 (TC03) · I-03 (TC04): Threshold Exceeded 2 vs 3, Unusual Pattern 1 vs 2, Acknowledged Today 5 vs 2 · I-04 (TC04) navigation defect · I-05 (TC05) non-functional element | 29 |
| Reflection, lessons | four phases; four lessons | 32 |
| Challenges | no real telemetry · cross-screen inconsistencies · static prototype controls (each with how it was overcome) | 33 |
| Extra observation | Total Water Saved 12,560 L = Total Water Consumption 12,560 L | 20, 22 |
| Simulated dataset | SVR-001 to SVR-005 · Model Training, Inference, Data Processing, Model Tuning | 33 |
