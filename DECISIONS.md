# Decisions

Every decision that changes the design, the content, the structure, the tools or the rules of this deck.
Newest on top, numbered, never deleted: when a decision is replaced, add the new one and mark the old one
"Replaced by D-0NN". Write the owner's words in «» when they decided it.

Types: identity · design · content · structure · flow · tool · rule · rejected

## D-029 · 2026-12-15 · design, tool · all slides
**Decision:** one deck, one URL, two themes. Dark stays the default and unchanged; a sun/moon button beside the navigation arrows (and the `T` key) switches to Light Mode instantly; the choice is remembered on the device (localStorage `hydromind-theme`).
1. Every 2D colour is a CSS variable `--hm-*` defined in `deck/three/theme.ts` (`THEME_CSS`); dark values are exactly the previous colours (accent alphas via `color-mix`, identical in dark). `UI` tokens in `panels.tsx` now point to these variables; colour literals in `deck7.tsx`, `ui.tsx`, `sequence.tsx` (clean diagram), `panels.tsx` and `Deck3D.tsx` were replaced by tokens. No slide, text, layout, timing or animation changed.
2. Light palette: white glass panels, dark navy text, accents deepened for contrast (not inverted). Orange still means only «simulated in the prototype»; pink = alerts/issues; red/green = fail/pass.
3. 3D scene (`SCENE` in theme.ts, passed to `DataCenter`): light room (light floor and ceiling tiles, light walls, light fog and background, brighter ambient light), racks unchanged, softer bloom and vignette, heat plumes and cold air drawn with normal blending so they stay visible. Camera, stops and animations untouched.
4. Switching keeps slide, step and the open rack panel; panels are not re-created or re-animated; a camera move in progress continues.
5. Light only: a soft backing behind the Figma-screen caption on slide 5 (transparent in dark).
**Why / who:** owner: «add a Dark / Light Mode toggle… The current dark theme must remain the default and unchanged… one presentation, one URL, two themes».

## D-028 · 2026-12-15 · design · slide 4 (UML sequence diagram)
**Decision:** the UML diagram on slide 4 is drawn by a new presentation version, `SequenceDiagramClean` (`sequence.tsx`), built from the same ROWS data: same seven lifelines, messages, directions, order and alt frame. Visual changes only: the numbered markers on the left are removed (the 1–5 step overview above the diagram stays); more space between rows, extra space after each self-message, before, inside and after the alt frame; thinner, fainter lifeline guides; labels 17 px semibold with a dark halo, component names 18 px; colour hierarchy cyan = standard operations, orange = simulated (AI Prediction Model, Cooling Simulation and their messages), pink = conditional alert flow; the alt frame has two tinted branches split by a dashed line, each with its own guard tag. The SIMULATED markers and the disclaimer stay. The older `SequenceDiagram` is unchanged (unused versions still use it).
**Why / who:** owner: «Improve the visual readability of the existing UML Sequence Diagram slide… Do not remove technical information, invent new interactions, change the UML logic, or redesign other slides.»

## D-027 · 2026-12-15 · structure, content · all
**Decision:** the deck is restructured to exactly 7 slides, one per required section in the required order (`deck/three/deck7.tsx`, FLOW v5). Replaces the 14-screen structure of D-026; D-026's visual direction (3D room, camera stops, transitions, kit, orange = simulated only) is kept unchanged.
1. Times: 0:15 · 1:05 · 1:00 · 1:05 · 1:25 · 1:25 · 1:05 = 7:20 (limit 8:00). Clicks: 0 · 2 · 2 · 1 · 2 · 2 · 2 = 11 (at most 2 per slide, D-011). One camera stop per slide (reused stops: title, problem, requirements, layers, prototype, testing, future).
2. Slide 4: three layers on arrival; one click replaces them with the full UML sequence diagram (p.23) and a key of the five steps (3 and 4 simulated) and the alert decision. The separate "5 steps" screen is gone.
3. Slide 5: Figma screenshots kept at full size (1344 × 756, unaltered); features and implementation status in the side panel per screen (in the prototype / simulated / not working / not verified in testing). Export Report is «Not verified in testing», not "not working" (the report only says an export option is shown, TC05 p.28).
4. Slide 6: states the method on screen (interactive Figma prototype, simulated data; no live backend or physical hardware), 4 passed · 1 failed, why TC03 failed (values differ between screens, e.g. SVR-001, SVR-004; 31.2 °C "Elevated" vs "Normal"), notes on passed tests, issue log I-01…I-05, cause → fix, and the 12,560 L observation (not an issue, D-009).
5. Slide 3: NFR1–5 with the report's names: Performance, Usability, Reliability, Security, Availability (p.13).
6. Slide 7: reflection (four phases), four lessons; click: challenges and limitations ("what remains incomplete", red-pink); click: future improvements (FUTURE, dashed) and the closing line.
7. No presenter window and no reliance on speaker notes: the essential content is on screen.
**Why / who:** owner: «the instructor requires exactly 7 slides, not 14», approved the outline with adjustments 1–7 on 2026-12-15 («Keep the Figma screenshots as large and readable as possible», «Use "Not verified in testing"», «Do not create a presenter window or depend on speaker notes»).

## D-026 · 2026-12-14 · design, content, structure · all
**Decision:** owner approved the simplified academic direction from the Section 4 sample, and the full deck is rebuilt in it (`deckV2.tsx`, FLOW v4). Kept exactly: 3D room, camera stops, transitions, navigation.
1. One idea per screen; headings 42–48 px, text 19–25 px; simple diagrams instead of long lists; plain academic English. All report facts kept (FR1–7, NFR1–5, all components, 5 TCs, 4 passed · 1 failed, I-01 … I-05, the extra observation, limitations, lessons, future).
2. Section 4 is three screens: three layers (0:35) → five-step flow (0:25) → the full UML sequence diagram, redrawn from p.23 with markers 1–5 linking it to the steps (0:15). The five steps and their component names were checked against the original figure (extracted from the PDF); one correction to the redraw: "Display Monitoring Results" is a dashed return, as in the original.
3. Orange is reserved for «Simulated in the prototype»: a dot on the item plus one key, "shown with sample data · not implemented or operational". Alerts, heat and issues moved to red-pink; phase and challenge colours to blue/violet; the UML alt frame to red-pink.
4. Requirements no longer auto-opens the SVR-004 3D info panel (less floating detail); racks stay clickable.
5. 14 screens, 15 clicks, 7:40. The previous 13-slide version stays in `slides3d.tsx` (unused).
**Why / who:** owner: «My priority is understanding, not visual complexity» · «I approve this simplified direction.»

## D-025 · 2026-12-14 · content, design · all 13 slides
**Decision:** the full 13-slide deck is built on the approved 3D environment (`/deck`), with the content deepened from the report and Section 4 relaid out. Environment, camera moves, transitions, rack interaction, thermal and cooling visuals, dark identity and navigation kept.
1. **Content** (report pages on every panel): problem chain, ≈ 27 billion L (7.2 bn gal, p.5) and the problem statement (p.6); three objectives with their components and goal (pp.7–8) plus scope; users and personas (pp.5, 14); FR1–7 grouped by actor and NFR1–5 (pp.12–13); three tiers with each component's role and how they interact (pp.18–19, 24); the p.23 sequence diagram redrawn with the alt frame; prototype callouts per screen; feature matrix; testing method, all five TCs with expected/actual and status, 4 passed · 1 failed (TC03) and why (pp.27–28); I-01 … I-05 with root cause and fix (p.29), plus the Total Water Saved observation kept separate (D-009); reflection on four phases and lessons (pp.10, 32); three challenges and how each was handled, limitations (pp.31, 33); five future improvements (p.34). PROPOSED / IN PROTOTYPE / SIMULATED / FUTURE tags kept on every capability.
2. **Section 4 overlap fixed:** tier names sit in 3D to the right of the slabs; component roles moved to one 2D panel; sequence diagram on a full-width panel, labels spaced so none collide.
3. **Screenshots:** the owner's original Figma exports (1920×1080 webp) are used as delivered, byte-identical (sha256 checked), shown at 1344×756 with aspect ratio kept and captioned «Actual Figma screen, unaltered». No redrawing of the interface.
4. **Alerts figure:** 1,560 L / 1,200 L, as on the Figma Alerts screen (FLOW said 1,500 L).
5. **Clicks:** slide 08 gets 2 clicks (Dashboard → Alerts → Reports), total 15. Times unchanged: 7:40.
6. Small 3D adjustments for legibility only: close-up particles fixed in screen size; FUTURE sensor label hidden on slide 13; 3D wall screens blank where the 2D screenshot or table is shown; rack info panel lowered; dark backing behind the section header and the title text.
**Why / who:** owner: «Academic content accuracy and readability first, while preserving the excellent 3D experience.»

## D-024 · 2026-12-14 · content · Sections 3, 6, 7
**Decision:** owner approved the 3D environment and the seven-section order, and asked for three content corrections only (no change to the 3D environment, camera moves, interactions or identity):
1. Section 3 renamed «Target Users and Key Functional & Non-functional Requirements» (FLOW + 3D section marker).
2. Section 7 now names all four parts: slide 12 **Reflection & Lessons Learned** (reflection on the four phases, p.32; four lessons, p.32), slide 13 **Challenges & Future Improvements** (three challenges with how each was overcome, p.33; limitations strip, p.31; five future steps, p.34; conclusion). Times 0:30 + 0:40 = 1:10, unchanged; slide 13 has 2 clicks. Total still 7:40, 14 clicks.
3. Issues I-01 … I-05 shown with test case, description and type exactly as the issue log (p.29), including I-03's labels (Threshold Exceeded 2 vs 3 · Unusual Pattern 1 vs 2 · Acknowledged Today 5 vs 2) and the report's types (Data inconsistency ×3, Navigation defect, Non-functional element). In the 3D concept they are on the testing wall under the test results; the card no longer points to a stop that doesn't exist.
**Why / who:** owner: «Only make these corrections; do not redesign the presentation.»

## D-023 · 2026-12-14 · content · concept
**Decision:** 3D panels show only the Dashboard screen's Server Monitoring values (SVR-001 27.8 °C 1,240 L · SVR-002 29.1 °C 1,560 L · SVR-003 28.4 °C 980 L · SVR-004 31.2 °C 2,100 L Elevated · SVR-005 26.9 °C 870 L), each panel labelled SIMULATED DATA · IN PROTOTYPE with its source. Reports-table values are not mixed in (they differ: I-01). Checked against the screenshot; a first draft had SVR-002 at 28.1 °C, corrected to 29.1 °C.
**Why / who:** owner: «Do not present simulated features as real hardware or live AI functionality.»

## D-022 · 2026-12-14 · tool · all
**Decision:** dependencies added for the 3D direction: three, @react-three/fiber, @react-three/drei, @react-three/postprocessing (runtime); @types/three, esbuild (dev; esbuild bundles the standalone share page).
**Why / who:** owner asked for «Next.js with Three.js / React Three Fiber».

## D-021 · 2026-12-14 · identity · all · PROPOSED
**Decision:** new direction "Interactive 3D Data Center" replaces the Thermal identity, pending the owner's approval of the concept (share/concept-3d.html, private artifact). Reference: the owner's photo (black glass-door racks, dense blue LED columns, drop ceiling with bright panels, glossy reflective floor with perforated tiles, cold blue air). Palette deep navy / black / electric blue / cyan; heat in orange; status colours kept (proposed, prototype, simulated, future, pass, fail). One camera stop per idea; 8 stops cover the 7 sections. Rack selection also happens on its own at the requirements stop, so nothing depends on pointer or hover. No slides rebuilt.
**Why / who:** owner: «Show me a visual concept first … Do not start rebuilding the entire presentation until I approve this direction.»

## D-020 · 2026-12-14 · tool · all
**Decision:** Three.js reference skills added at the owner's request. (1) FreekHeijting/Three.js-Claude-Skill-Package cloned to /home/user/vendor/ (24 Markdown skills, MIT; not registered with Claude Code). (2) `npx skills add cloudai-x/threejs-skills` installed 13 Markdown skills as project skills in .claude/skills/ (skills-lock.json written). Both were read first: documentation only, no scripts. The `three` package itself is NOT a dependency yet: adding it and choosing where 3D appears needs the owner's go-ahead (skill rule).
**Why / who:** owner ran «git clone …Three.js-Claude-Skill-Package.git» and «npx skills add cloudai-x/threejs-skills».

## D-019 · 2026-12-14 · structure · all · PROPOSED (awaiting owner)
**Decision:** FLOW v3 follows the seven required sections: 1 Title & Team (01) · 2 Problem & Objectives (02–03) · 3 Users & Requirements (04–05) · 4 Architecture & Design Diagrams (06–07) · 5 Prototype & Main Features (08–09) · 6 Testing & Results (10–11) · 7 Reflection, Lessons & Future (12–13). 13 slides, 13 clicks, 7:40 (section times 0:10 · 1:10 · 0:55 · 1:10 · 1:30 · 1:35 · 1:10). Every slide carries a section marker and a 7-segment progress bar. Objectives are taken from p.6–8 (the report has no "Objectives" heading). Limitations move from the issues slide to Section 7; lessons learned now appear on screen. v2 archived in ~/.Trash/hydromind-deck-flow-v2-11slides-2026-12-14/.
**Why / who:** owner: «follow these seven required sections exactly… Move limitations, lessons learned, and future improvements into the final section… within 7 minutes and 40 seconds».
**Replaces (on approval):** D-007 (11-slide structure). D-006 timing total and D-011 click limit still hold.

## D-018 · 2026-12-14 · design · 01
**Decision:** the university logo sits directly on the dark ground with no plate. Transparency was rebuilt from the report's page-1 image: solid pixels keep their original colour, and edge pixels are separated from the white background, so there is no light fringe. Same proportions and details, not recoloured; shown 108 px high, top left. The original teal is dark on near-black; the official white/mono version would raise contrast if the team has one.
**Why / who:** owner: «Removing the white background and making it transparent… Do not distort, recolor, or redesign the logo.»
**Replaces:** the white-plate part of D-014.

## D-017 · 2026-12-14 · identity · all · cover PENDING owner approval
**Decision:** direction "Thermal" picked. Cover (deck/slides/Cover.tsx) refined: deeper background (#06070B) with a faint floor grid and soft cool/heat glows; ember hot palette (#FF4D2E→#FFB347) and deep-cyan cool palette (#0F3B54→#1D6F94); a cyan cooling front sweeps across the cell grid; "SE1201 · Final project" label in heat orange; Mind in cyan with a soft glow; heat→cool gradient rule above the team. Type: Unbounded (display) + Inter. Tokens in deck/theme.ts; toolbar proposal "left" (LTR, to confirm in Phase 4). Gallery copy in covers/thermal left as shown.
**Why / who:** owner: «select the fifth design direction: Thermal… dark… sophisticated, technology-focused… data centers, heat, thermal monitoring, and cooling… clear contrast and readability». Rest of the deck waits for cover approval.

## D-016 · 2026-12-14 · design · all · picked: Thermal (D-017)
**Decision:** five cover directions shown in the `/covers` gallery (also published as a private page): Coolant Flow (dark, quiet), Telemetry Console (dark, medium), Ripple (light, quiet, teal/gold from the university identity), Blueprint (light, medium, the real three-tier architecture), Thermal (dark, bold). Each fixes a palette, type, motion style, and colours for the status labels (PROPOSED / IN PROTOTYPE / SIMULATED) and for PASS / FAIL.
**Why / who:** skill Phase 3; the owner asked for «consistent, professional, modern, technology-focused… readability and visual storytelling over excessive animations».

## D-015 · 2026-12-14 · tool · all
**Decision:** scaffolded Next.js 16.5.1 (App Router, TypeScript, Tailwind 4) with motion and Hugeicons, as the skill specifies. Fonts come from next/font/google, one family (or pair) per direction.
**Why / who:** D-005 approved (owner: «Technology: Next.js»).

## D-014 · 2026-12-14 · design · 01
**Decision:** the Umm Al-Qura University logo appears on the cover only. The file is cropped from the report (p.1) with its white background made transparent; it is not recoloured. On dark covers it sits on a white plate. If the team has the official SVG, or a white version, it replaces this crop.
**Why / who:** owner: «Cover only».

## D-013 · 2026-12-14 · design · all
**Decision:** no external visual reference, so five directions drawn from the content (water, cooling, data centres, monitoring, the architecture).
**Why / who:** owner: «No reference».

## D-012 · 2026-12-14 · flow · all
**Decision:** FLOW.md v2 approved: 11 slides, 7 min 40 s, 8 min hard limit. English, interactive web presentation. FLOW statuses become "approved 2026-12-14".
**Why / who:** owner: «Approved. You can proceed with Phase 3… Presentation structure: Approved (11 slides).» Confirms D-005 (Next.js) and D-008 (no live demo).

## D-011 · 2026-12-14 · flow · all
**Decision:** at most 2 clicks per slide (13 in total). Content that can be read together arrives together; no long paragraphs; spoken detail goes into each slide's "Say" line for the presenter window.
**Why / who:** owner: «Keep animations meaningful and limited to one or two clicks per slide… Do not use long paragraphs.»

## D-010 · 2026-12-14 · content · 07, 08
**Decision:** no slide claims that cooling adjustments are demonstrated interactively. The Alerts screen's "Cooling Thresholds & Simulated AI Cooling Adjustment" panel holds only filter fields; simulated adjustments appear only as Increase / Maintain / Decrease labels in the Reports table.
**Why / who:** owner correction: «Do not claim that actual cooling adjustments are interactively demonstrated there.»

## D-009 · 2026-12-14 · content · 10
**Decision:** Reports "Total Water Saved: 12,560 L" = Dashboard "Total Water Consumption: 12,560 L" is shown on slide 10 as an additional observed UI inconsistency, labelled "Also observed (not in issue log)", separate from I-01 to I-05.
**Why / who:** owner: «Treat this as an additional observed UI inconsistency, not as one of the five formally documented issues.»

## D-008 · 2026-12-14 · structure · 07 · APPROVED 2026-12-14 (D-012)
**Decision:** no live Figma demo within the 8 minutes; the prototype is shown through its three real screenshots on slide 07, and the Figma link goes in the references PDF.
**Why / who:** proposed by Claude: a live switch would not fit in 65 s. Not final until the owner approves.

## D-007 · 2026-12-14 · structure · all
**Decision:** 11 slides in the owner's order: Cover & Team · Problem & Why It Matters · Meet HydroMind · Users & Scope · Requirements · Architecture & How It Works · Prototype · Proposed vs Simulated · Testing & Results · Issues & Limitations · Future Work & Conclusion. Dropped from v1: roadmap, use-case diagrams, design-decisions slide, live demo, separate lessons slide (key points move to speaker notes). v1 archived in ~/.Trash/hydromind-deck-flow-v1-32slides-2026-12-14/.
**Why / who:** owner's proposed structure, 2026-12-14.
**Replaces:** the 32-slide draft v1.

## D-006 · 2026-12-14 · structure · all
**Decision:** length is 7 min 40 s (hard limit 8 min, 20 s buffer). Time per slide: 0:10 · 0:45 · 0:35 · 0:25 · 0:35 · 0:55 · 1:05 · 0:25 · 1:05 · 0:55 · 0:45.
**Why / who:** owner: «our actual presentation time is strictly limited to 8 minutes».

## D-005 · 2026-12-14 · tool · all · APPROVED 2026-12-14 (D-012)
**Decision:** build with Next.js + React + Tailwind + Motion (references/engine.md), not plain HTML.
**Why / who:** proposed by Claude. The owner asked for interactive diagrams, rich animation, a presenter mode, and a deck that adapts to smaller screens; Next.js fits that better. Not final until the owner approves.

## D-004 · 2026-12-14 · content · all
**Decision:** every capability shown carries a status label: PROPOSED · IN PROTOTYPE · SIMULATED. Prototype screens are labelled "simulated data".
**Why / who:** owner: «accurately distinguish between proposed system capabilities, features demonstrated in the Figma prototype, features that are simulated».

## D-003 · 2026-12-14 · content · all
**Decision:** only facts from the 34-page report appear; numbers are listed with page numbers in FLOW.md's fact sheet. Charts are shown as screenshots, not redrawn, because the report gives no exact chart values. Test results are shown as 4 passed, 1 failed, and the issues I-01 to I-05 are shown in full.
**Why / who:** owner: «Preserve all actual facts… Do not invent missing information… Do not hide the issues discovered during testing.»

## D-002 · 2026-12-14 · rule · all
**Decision:** no visual identity or cover, and no code, until FLOW.md is approved. The report is read-only.
**Why / who:** owner: «Do not start coding the final presentation yet… Do NOT modify the original report.»

## D-001 · 2026-12-14 · content · all
**Decision:** English, LTR; an interactive web presentation built with the Presentation Builder skill; source = the HydroMind project report (34 pages).
**Why / who:** owner's confirmed decisions, 2026-12-14.
