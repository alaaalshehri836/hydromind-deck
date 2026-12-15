/* Two visual themes for the one HydroMind deck (D-029).
   Every colour of the 2D layer is a CSS variable (--hm-*). Dark values are exactly the colours the deck used before,
   so Dark Mode is unchanged; Light Mode only overrides the variables. The 3D scene reads `SCENE[theme]`. */

export type Theme = "dark" | "light";
export const THEME_KEY = "hydromind-theme";

/** Accent colour at a given opacity (identical to the old rgba() values in dark mode). */
export const mix = (c: string, a: number) => `color-mix(in srgb, ${c} ${+(a * 100).toFixed(1)}%, transparent)`;

type Vars = Record<string, string>;
const DARK: Vars = {
  // text
  text: "#eaf2ff", label: "#e8f1ff", body: "#c8d6f0", body2: "#dde7f8", head2: "#d4e0f5", sub: "#c9d8f5", muted: "#8fa3c7", id: "#9fb6e8",
  simtext: "#e8d6b0", ontint: "#04101f", "ontint-warm": "#1a0a02", "ontint-cool": "#02161c", "ontint-alert": "#1a0610", halo: "#050b1a",
  // accents
  cyan: "#2fd3ff", sim: "#ffb020", alert: "#ff6b8b", "alert-text": "#ffb3c4", pass: "#2fe39a", fail: "#ff3b5c",
  future: "#9cf0ff", proposed: "#9aa6ff", blue: "#3d7bff", warn: "#ff8a3d", blue2: "#5b8cff", violet: "#a07bff", sky: "#7fd0ff",
  tier1: "#2fd3ff", tier2: "#5b8cff", tier3: "#a07bff", prog: "#2a6fd6",
  // surfaces (rgb triples, used as rgba(var(--hm-x), a))
  line: "rgba(110,170,255,0.35)", glass: "rgba(8,16,36,0.78)", navy: "#050a18", stage: "#000",
  ink: "255,255,255", shade: "0,0,0", "shade-k": "1", guide: "160,200,255",
  bg1: "4,9,22", bg2: "3,7,18", bg3: "8,16,36", bg4: "6,20,44", bg5: "40,24,4",
  "logo-shadow": "drop-shadow(0 0 6px rgba(0,0,0,.8))", "caption-bg": "transparent",
};
/* Light: a bright, cool-grey control room. Accents are deepened so they read on white (not inverted);
   orange still means only "simulated in the prototype". */
const LIGHT: Vars = {
  text: "#0c1a33", label: "#0c1a33", body: "#33425f", body2: "#24324d", head2: "#22304b", sub: "#3a4a68", muted: "#5d6d8a", id: "#3a5896",
  simtext: "#6b4800", ontint: "#ffffff", "ontint-warm": "#ffffff", "ontint-cool": "#ffffff", "ontint-alert": "#ffffff", halo: "#ffffff",
  cyan: "#0279b3", sim: "#c06a00", alert: "#cf2f5d", "alert-text": "#ad1f4a", pass: "#0a8a55", fail: "#cf1f3f",
  future: "#0e6f8a", proposed: "#4a55cf", blue: "#2a5cd4", warn: "#bf5210", blue2: "#3460d2", violet: "#6c43c6", sky: "#1b7fbf",
  tier1: "#0279b3", tier2: "#3460d2", tier3: "#6c43c6", prog: "#8fb0e6",
  line: "rgba(40,90,170,0.26)", glass: "rgba(255,255,255,0.92)", navy: "#eef3fa", stage: "#dfe6f1",
  ink: "20,45,95", shade: "35,55,95", "shade-k": "0.32", guide: "60,90,150",
  bg1: "255,255,255", bg2: "250,252,255", bg3: "255,255,255", bg4: "241,247,255", bg5: "255,246,228",
  "logo-shadow": "none", "caption-bg": "rgba(255,255,255,.88)",
};
const block = (sel: string, v: Vars) => `${sel}{${Object.entries(v).map(([k, x]) => `--hm-${k}:${x}`).join(";")}}`;
/** Dark on :root too, so anything outside the deck (other routes) keeps the old colours. */
export const THEME_CSS = block(':root,[data-hm-theme="dark"]', DARK) + block('[data-hm-theme="light"]', LIGHT);

/** 3D scene palette per theme. Dark = the values the scene used before. */
export const SCENE = {
  dark: {
    bg: "#03050a", fog: [7, 26] as [number, number], ambient: [0.35, "#6f86c9"] as [number, string], hemi: ["#9fb6ff", "#05070d", 0.5] as [string, string, number],
    floor: "#9fb2d6", mirror: 0.55, mix: 3.2, ceiling: "#c8d4ee", wall: "#070a12", endWall: "#080b14",
    plumeAdd: true, plumeColor: [1.7, 1.7, 1.7] as [number, number, number], air: "#7fe3ff", airAdd: true,
    slab: "#0b1a3a", slabOpacity: 0.55, bloom: 0.85, vignette: 0.75, exposure: 1.05, light: false,
  },
  light: {
    bg: "#dfe6f1", fog: [10, 34] as [number, number], ambient: [1.15, "#ffffff"] as [number, string], hemi: ["#ffffff", "#aab6cc", 1.1] as [string, string, number],
    floor: "#ffffff", mirror: 0.35, mix: 1.4, ceiling: "#ffffff", wall: "#e4e9f2", endWall: "#d9e0eb",
    plumeAdd: false, plumeColor: [1, 0.82, 0.72] as [number, number, number], air: "#1597c9", airAdd: false,
    slab: "#ffffff", slabOpacity: 0.5, bloom: 0.35, vignette: 0.28, exposure: 1.0, light: true,
  },
};
