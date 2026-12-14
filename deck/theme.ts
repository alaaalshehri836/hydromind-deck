/** Identity tokens: direction "Thermal" (D-017). No imports: the references PDF script reads this file on its own. */
export const THEME = {
  name: "Thermal",
  lang: "en",
  dir: "ltr",
  colors: {
    bg: "#06070B", surface: "#0F1219", surface2: "#161A23",
    text: "#F4F6FA", muted: "#8C93A6", line: "rgba(140,170,210,0.14)",
    accent: "#2FD3FF",   // cool / HydroMind
    accent2: "#FF6B2C",  // heat
    proposed: "#8E8CFF", prototype: "#2FD3FF", simulated: "#FFB020",
    pass: "#2FE39A", fail: "#FF3B5C",
    hot: ["#FF4D2E", "#FF6B2C", "#FF8C3A", "#FFB347"],
    cool: ["#0F3B54", "#124A66", "#16597A", "#1D6F94"],
  },
  font: {
    family: "Inter",
    display: "Unbounded",
    css: "https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Inter:wght@400;500;600;700&display=swap",
  },
  radius: 12,
  toolbar: "left",
} as const;

/** Type scale, authored on the 1920×1080 stage. */
export const TYPE = { display: 150, title: 68, h2: 50, h3: 38, body: 32, small: 26, tiny: 20 } as const;
export const EASE = "cubic-bezier(.2,.8,.2,1)";
export const C = THEME.colors;
