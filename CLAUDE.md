# CLAUDE.md

HydroMind – Smart Water Cooling: a live presentation in code (`/deck`), Next.js + React + Tailwind + Motion, English, LTR.
Built with the `presentation-builder` skill. Read `DECISIONS.md` (all of it) and the top entry of `progress.md`
before changing anything; `FLOW.md` is the slide plan (v5: exactly 7 slides, one per section, 11 clicks, 7:20, hard limit 8:00).

## Run and check
- `npm run dev` for work; check visuals on the production build: `npm run build && npx next start -p 3200`.
- Deck `/deck#N.step` (3D, built; `share/deck-3d.html` standalone) · no presenter window (owner, D-027) · identity gallery `/covers`.
- `share/covers.html` is a standalone copy of the gallery; `share/concept-3d.html` (built by `node share/concept-src/build.mjs`) is the 3D concept, `/concept` in the app. Both published as artifacts (the concept page is now shared publicly by the owner).

## Map
- `covers/` the five identity directions (`registry.ts`, one folder each, `kit.tsx` with the logo and token type)
- `deck/engine/Stage.tsx` the 1920×1080 stage · `deck/kit/beats.ts` timed beats
- `deck/content/copy.ts` every word on screen (approved wording only)
- `public/deck/brand/uqu-logo.png` university logo (cropped from the report, not recoloured)
- 3D deck: `deck/three/Deck3D.tsx` engine · `deck7.tsx` the deck in use (7 slides: text, clicks, times) · `deckV2.tsx` previous 14-screen version, unused · `slides3d.tsx` previous version, unused · `sampleS4.tsx` approved sample (`/sample-s4`) · `sequence.tsx` · `ui.tsx` panel kit · `DataCenter.tsx` scene · `stops.ts` camera stops · `panels.tsx` tags and info panels · `theme.ts` dark/light tokens (`--hm-*`) and 3D scene palette (D-029)
- `public/deck/media/*.webp` the owner's original Figma screens (never edit)
- Older plan, not used by the 3D deck: `deck/theme.ts`, `registry.ts`, `engine/Deck.tsx`, `slides/`, `media/media.ts`, `content/references.ts`

## Presentation rules
- A live talk, not a website: no links, URL text or "open" hints on screen. The Figma link goes in the references PDF.
- Only facts from the report (page numbers are in FLOW.md's fact sheet). Charts are screenshots, never redrawn with guessed values.
- Every capability carries PROPOSED / IN PROTOTYPE / SIMULATED. Orange means only «simulated in the prototype» (D-026). Test results: 4 passed, 1 failed (TC03). Issues I-01 … I-05 shown;
  "Total Water Saved = Total Water Consumption" is an extra observation, not an issue (D-009). No claim of interactive cooling adjustment on Alerts (D-010).
- At most 2 clicks per slide (D-011); nothing depends on hover; nothing already visible moves.
- New visual elements: 4 options (skill `references/components.md`), then wait for the owner's pick.
- Colours: use the `--hm-*` tokens (theme.ts), never new literals, so both themes stay in step; Dark is the default and must not change.
- Keep the owner's wording exactly. Record every design, content or structure decision in `DECISIONS.md`.

## Ask the owner before
Changing the identity or approved text, adding a dependency, installing large tools, deleting work (it goes to ~/.Trash),
pushing or publishing.

## End of session
Add an entry at the top of `progress.md` (what changed, evidence, open questions, **Next**).
