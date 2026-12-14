/* eslint-disable @next/next/no-img-element */
/** Official Umm Al-Qura University logo, cropped from the project report (p.1), not recoloured.
 *  On dark grounds it sits on a white plate (D-014). */
export function UquLogo({ height = 72, plate = false, radius = 14 }: { height?: number; plate?: boolean; radius?: number }) {
  const img = <img src="/deck/brand/uqu-logo.png" alt="Umm Al-Qura University" style={{ height, width: "auto", display: "block" }} />;
  if (!plate) return img;
  return <div style={{ background: "#fff", padding: `${height * 0.22}px ${height * 0.34}px`, borderRadius: radius, display: "inline-block" }}>{img}</div>;
}

/** Tokens a direction fixes; the gallery previews them under each cover. */
export type CoverTokens = {
  bg: string; surface: string; text: string; muted: string; line: string;
  accent: string; accent2: string;
  /** status colours for the honesty labels and test results */
  proposed: string; prototype: string; simulated: string; pass: string; fail: string;
  fontClass: string; fontName: string; radius: number;
};
