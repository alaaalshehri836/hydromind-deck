# Progress

Newest entry on top. Keep each entry short: what changed, evidence, open questions, next step.

## 2026-12-15: Dark / Light Mode in Production

- Owner approved the preview. `main` fast-forwarded 0231d20 → 39441cf (the exact preview commit); live at https://hydromind-deck.vercel.app.
- Evidence (public URL, no login, Chrome/SwiftShader 1920×1080): opens in Dark at /deck#1; switching keeps slide, step and the open rack panel, does not re-animate panels or stop a camera move, Space still navigates after the button, theme remembered after reload; full keyboard run, rack click and Esc, buttons and routes pass in both themes; no failed requests, no console errors; screens match the approved preview.
- Open: twice, in Light Mode only, one screenshot frame showed the 3D background black in the software renderer (slide 3 locally, slide 2 on the preview); it did not repeat when re-shot and Production showed it correctly. Check Light Mode on the presenting laptop.
- **Next:** rehearse once in each theme on the presenting laptop and projector.

## 2026-12-15: Dark / Light Mode toggle (D-029), preview for review

- One deck, two themes: `deck/three/theme.ts` (CSS variables + 3D palette), sun/moon button and `T` key in Deck3D, choice remembered. Dark is the default and unchanged.
- Evidence (local production build, Chrome/SwiftShader 1920×1080): dark screens match Production (panel areas: 0 differing pixels on slides 4, 5, 6; elsewhere only the moving 3D background and the new button); all 18 states in both themes inside the safe area, no overlap, no overflow, no console errors; keyboard run with camera motion, rack click and Esc, buttons and routes pass in both themes; switching keeps slide, step and the open rack panel, does not re-animate panels, does not stop a camera move; Space/Enter still navigate after clicking the button; theme remembered after reload; /concept and /sample-s4 keep the dark tokens.
- Open: the standalone files (share/*.html) and the private artifact are not rebuilt; light palette is a first proposal (all values in theme.ts).
- **Next:** owner reviews the preview of branch `claude/theme-toggle`; on approval, fast-forward `main` (Production).

## 2026-12-15: UML diagram readability (D-028), preview for review

- Slide 4's UML diagram redrawn for reading at a distance (SequenceDiagramClean): no left step markers, more spacing, quieter lifelines, larger labels, cyan / orange / pink hierarchy, alt branches clearly separated. Same lifelines, messages, directions and alt logic (same ROWS data). No other slide changed.
- Evidence: production build; slide 4 both states inside the safe area, no overlap, no overflow, no console errors; checked by eye.
- **Next:** owner reviews the preview of branch `claude/uml-readability`; on approval, fast-forward `main` to that commit.

## 2026-12-15: 7-slide deck in Production

- Owner approved the preview. `main` fast-forwarded 4a660f3 → 4f88838 (the exact preview commit); Production dpl_ARv39GFWPQkThUSg6U6PZtRxsVzF READY at https://hydromind-deck.vercel.app.
- Evidence (public URL, no login, Chrome/SwiftShader 1920×1080): opens at /deck#1, first screen ≈1.5 s, fonts from /fonts, 18 states by keyboard with camera motion, rack click and Esc, buttons, routes, no failed requests, no console errors; screens match the approved preview (mean RMSE 1.8 %, moving 3D background only).
- **Next:** rehearse once on the presenting laptop and projector (real-GPU smoothness not measurable here).

## 2026-12-15: deck restructured to exactly 7 slides (D-027), preview for review

- Instructor requires exactly 7 slides. New `deck/three/deck7.tsx` (one slide per required section, 11 clicks, 7:20); /deck and share/deck-src use it. deckV2.tsx kept, unused. No change to the 3D scene, camera stops, transitions, kit or identity.
- Owner's adjustments applied: full-size Figma screenshots with status in the side panel; Export = "Not verified in testing"; NFR names from p.13 incl. Availability; testing method stated (Figma prototype, simulated data, no backend or hardware); TC03 explained from p.28; challenges and limitations kept, separate from FUTURE; no presenter window.
- Every number, label and result re-checked against the report text (pp.4–34).
- Evidence (local production build, Chrome/SwiftShader 1920×1080): all 18 states inside the safe area, no panel overlap, no text overflow, no console errors; keyboard run beginning to end, camera moves on every slide change; rack click (slide 3) and Esc; buttons; routes; fonts from /fonts.
- **Next:** owner reviews the preview of branch `claude/seven-slides`; on approval, fast-forward `main` to that exact commit (Production). share/deck-3d.html and the private artifact still hold the 14-screen version.

## 2026-12-14: Production deployment (approved preview, same commit)

- Owner approved the preview. `main` fast-forwarded ce8b22f → 4a660f3 (the exact preview commit, 0 files differ) and pushed; Production dpl_4oNrvmWNppVy9TrWiTDfYfKUkLvG READY, sha 4a660f3, no visual or animation change.
- Public URL: https://hydromind-deck.vercel.app (opens without Vercel login, "/" → /deck#1). The team aliases (hydromind-deck-alaaalshehri836…, …-git-main-…) still ask for Vercel login under Deployment Protection.
- Evidence (Chrome/SwiftShader, 1920×1080, no share link): first screen canvas 1453 ms, title 1474 ms; Inter and JetBrains Mono from /fonts (200); 29 states by keyboard, camera moves on every transition; rack click opens SVR-001, Esc closes; Next/Previous buttons; routes 200, unknown route 404; no failed requests, no console errors. Production vs local screens: mean RMSE 3.4 %, max 7.3 % (moving 3D background only); side-by-side identical.
- Open: real-GPU smoothness not measurable here; check once on the presentation laptop and projector.
- **Next:** presenter window and reduced-motion 3D if wanted; any change goes through a preview branch first (a push to `main` deploys Production).

## 2026-12-14: GitHub + Vercel, preview deployment (awaiting owner review)

- Repo: github.com/alaaalshehri836/hydromind-deck (private), branches `main` (ce8b22f) and `preview` (4a660f3, an empty commit on top: same files). Vercel project `hydromind-deck` (team alaaalshehri836), production branch `main`.
- The first Vercel build (from `main`) was a Production build: cancelled before it finished. The preview is dpl_EakBAWWZ9y6FTgCWXyfzDsrNDrHB, hydromind-deck-qpcsoelrx-alaaalshehri836.vercel.app (alias hydromind-deck-git-preview-…).
- Production-only fixes, no visual change: self-hosted Inter and JetBrains Mono (public/fonts, OFL) because nothing loaded them in the app (the container had them installed); "/" redirects to /deck; long cache for fonts.
- Evidence (Chrome/SwiftShader, 1920×1080): local production build and the live preview both run all 29 states with the keyboard, camera moves on every transition, rack click and Esc work, buttons and routes work, fonts load from /fonts, no failed requests and no console errors from the app (only Vercel's preview toolbar, vercel.live, blocked here). Live vs local screens: mean RMSE 3.9 % (moving 3D background only).
- Open: Vercel Deployment Protection is on for all *.vercel.app URLs (production too): decide before Production. Real-GPU smoothness not measurable here.
- **Next:** on the owner's approval, fast-forward `main` to 4a660f3 (same commit as the preview) → Production build; rerun the live checks on the production URL. This entry is not committed yet (a push to `main` deploys Production).

## 2026-12-14: full deck rebuilt in the simplified direction (D-026)

- Changed: deck/three/deckV2.tsx (14 screens), sequence.tsx (step markers, dashed return, alert colour), DataCenter.tsx/stops.ts (`tierPlain`), Deck3D.tsx (`slides` prop); /deck and share/deck-3d.html now use deckV2. FLOW v4, D-026.
- Evidence: build passes; all 29 states (14 screens + 15 clicks) inside the safe area, no panel overlap, no overflow, no console errors; every state viewed; standalone file runs offline; UML steps checked against the figure extracted from the PDF (p.23).
- Published: private artifact "HydroMind – Smart Water Cooling (3D deck)" updated to this version at the owner's request (version 1797257850-0f16).
- Open: owner may send further Figma exports (current ones are their 1920×1080 originals); presenter window and reduced-motion 3D still not done.
- **Next:** owner review; presenter window and reduced-motion 3D if wanted.

## 2026-12-14: simplified direction, Section 4 sample (awaiting approval)

- Owner: academic presentation first; keep the 3D room, camera, transitions and navigation, simplify everything else (large text, one idea per screen, simple diagrams).
- Built a sample only: deck/three/sampleS4.tsx (2 screens: three layers with plain-language jobs; sequence diagram as 5 steps + alert decision), route /sample-s4, share/sample-s4.html. Deck3D takes an optional `slides` prop; new stop flag `tierPlain` (coloured layer slabs, no 3D labels). The 13-slide deck is unchanged.
- Evidence: build passes; all 4 states inside the safe area, no overlaps, no console errors; standalone file runs offline.
- **Next:** on approval, rebuild all seven sections in this style and record the decision (D-026).

## 2026-12-14: full 3D deck with deepened content (D-025)

- Changed: new `/deck` route (app/deck), deck/three/Deck3D.tsx (engine: keys, hash `#N.step`, progress), slides3d.tsx (13 slides, 15 clicks), sequence.tsx (p.23 diagram), ui.tsx (panel kit); stops.ts, DataCenter.tsx and panels.tsx tweaked for legibility; public/deck/media/{dashboard,alerts,reports}.webp = owner's originals. FLOW v3.2 details, D-025.
- Evidence: `npm run build` passes; Playwright (SwiftShader) run of all 28 states (13 slides + 15 clicks): every panel inside the safe area, no panel overlap, no text overflow, no console errors; every state viewed by eye.
- Not verified: speed on a real GPU/projector; reduced motion in 3D (camera sway, flow, plumes still animate).
- Published: share/deck-3d.html as a private artifact «HydroMind – Smart Water Cooling (3D deck)» (slug aa9da2cb-02c9-4225-8b92-6830d965129d, version 1797255711-db97), at the owner's request.
- Open: presenter window not built; references PDF not built; public concept page unchanged (still the 8-stop concept).
- **Next:** owner review of `/deck`; then presenter window and reduced-motion still frames.

## 2026-12-14: content corrections (D-024)

- Changed: FLOW.md v3.1 (Section 3 name; slide 11 issues as logged; slides 12–13 reflection, lessons, challenges, future); deck/three/stops.ts (section name), panels.tsx (IssueLog on the testing wall), Concept.tsx (testing and final cards). share/concept-3d.html rebuilt. No change to scene, camera or interactions.
- Evidence: standalone renders stops 4, 7, 8 with no page errors; wording checked against report pp.29, 31–34.
- Published: the public concept page was updated with these corrections at the owner's request (version 1797252501-f7f1). FLOW still mentions Thermal on slides 01 and 07 (to update when the deck is built in 3D).
- **Next:** build the deck on the 3D direction, in batches.

## 2026-12-14: 3D data-centre concept

- Changed: deck/three/ (DataCenter scene, panels, stops, textures, Concept overlay), deck/content/servers.ts, app/concept (route /concept), share/concept-src + share/concept-3d.html (standalone, published privately: "HydroMind – 3D data-centre concept"). D-021 (proposed), D-022, D-023.
- Evidence: build passes; Playwright (SwiftShader) screenshots of all 8 stops, hover and click on a rack (panel opens with Dashboard values); standalone file runs with no page errors.
- Known: screenshots on the wall are the 864 px report extracts (soft); bloom is off for them. Reduced motion not yet handled in 3D (camera sway, flow, plumes).
- Open: approval of the 3D direction; FLOW v3 approval; 2× Figma exports.
- **Next:** on approval, map the 13 FLOW slides onto camera stops and clicks (≤ 2 per slide), add the presenter window, reduced-motion still frames, then build in batches.

## 2026-12-14: FLOW v3, seven required sections

- Changed: FLOW.md rewritten to 13 slides in 7 sections (v2 archived). D-019 proposed. No slide code changed; the Thermal cover stays as is.
- Open: approval of FLOW v3; cover approval (the owner called Thermal "approved"; confirm the cover itself); 2× Figma exports; official white logo (optional).

**Next:** on approval → update CLAUDE.md + copy.ts, then Phase 4 engine and slides in batches.

## 2026-12-14: Thermal picked; cover refined for approval

- Changed: deck/theme.ts (Thermal tokens), deck/types.ts, deck/kit/fonts.ts, deck/slides/Cover.tsx, temporary route /preview/cover, logo transparency rebuilt (public/deck/brand/uqu-logo.png). share/cover-thermal.html published privately. D-017, D-018.
- Evidence: build passes; /preview/cover screenshotted at 1920×1080 mid-wave and at full heat, plus a reduced-motion still; no console errors; standalone page tested.
- Open: owner approval of the cover; official white logo (optional); 2× Figma exports; toolbar side.

**Next:** on approval → Phase 4 engine (Deck, registry, presenter window), then slides in batches.

## 2026-12-14: Phase 3, five live cover directions

- Changed: scaffolded the Next.js app (project now in /home/user/hydromind-deck); built the /covers gallery with 5 directions (covers/*), the Stage and beats engine parts, COVER copy, and the logo crop. Standalone gallery share/covers.html published as a private artifact. D-013 … D-016.
- Evidence: `npm run build` passes; production server on port 3200; each cover screenshotted at 1920×1080 after its intro, with no console errors; layout fixes made (names wrapping, Thermal grid behind the title, Blueprint spacing). Shared page tested locally (no errors, full-screen view works).
- Not verified: prefers-reduced-motion still frames (CSS rule present, not screenshotted).
- Open: owner's pick + changes; official logo SVG (optional); 2× Figma exports of the three screens; toolbar side (Phase 4; proposal: left, for LTR).

**Next:** owner picks a direction → tokens into deck/theme.ts, cover becomes slide 01 → Phase 4 engine.

## 2026-12-14: FLOW.md v2, cut to 8 minutes

- Changed: rewrote FLOW.md to 11 slides, 13 clicks, 7:40 (v1 archived in ~/.Trash/hydromind-deck-flow-v1-32slides-2026-12-14/). Added D-006 … D-011.
- Applied owner corrections: Total Water Saved = Total Water Consumption shown as an extra observation (D-009); no claim of interactive cooling adjustment on Alerts (D-010).
- Open: approve FLOW v2; tech stack (D-005); no live demo (D-008); high-resolution Figma exports of Dashboard / Alerts / Reports.

**Next:** owner approves FLOW v2 → scaffold (after stack approval) → Phase 3 identity.

## 2026-12-14: read the report, drafted FLOW.md v1

- Changed: created FLOW.md (32-slide draft + 15-min cut + fact sheet), DECISIONS.md (D-001…D-005), this file. No code, no identity.
- Evidence: read all 34 pages (text + figure pages 15, 19–23, 26, 28, 30). Embedded prototype screenshots are 864×486 px: too small for 1920×1080.
- Open: talk length; tech stack (D-005); live-demo method; high-resolution Figma exports; optional slides 09, 14, 30; second statistic for slide 04 (optional).

**Next:** owner reviews FLOW.md → approve or correct → Phase 1 scaffold (after stack approval) → Phase 3 identity.
