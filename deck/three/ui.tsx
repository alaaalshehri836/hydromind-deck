"use client";
import type { CSSProperties, ReactNode } from "react";
import { UI } from "./panels";

/* Building blocks for the 2D information layer over the 3D room (1920×1080 stage units). */

export function Panel({ x, y, w, h, children, delay = 0.55, style }: { x: number; y: number; w: number; h?: number; children: ReactNode; delay?: number; style?: CSSProperties }) {
  return (
    <div className="d3-panel" style={{
      position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box",
      padding: "26px 30px", background: "rgba(var(--hm-bg1), 0.88)", backdropFilter: "blur(14px)",
      border: `1px solid ${UI.line}`, borderTop: `2px solid ${UI.cyan}`, borderRadius: 16,
      boxShadow: "0 20px 60px rgba(var(--hm-shade), calc(.45 * var(--hm-shade-k)))", animationDelay: `${delay}s`, ...style,
    }}>{children}</div>
  );
}

/** Revealed on a click: takes its space from the start, so nothing already visible moves. */
export function Reveal({ at, step, children, style }: { at: number; step: number; children: ReactNode; style?: CSSProperties }) {
  const on = step >= at;
  return <div className={on ? "d3-in" : ""} style={{ visibility: on ? "visible" : "hidden", ...style }}>{children}</div>;
}

export const Kicker = ({ children, color = UI.cyan }: { children: ReactNode; color?: string }) =>
  <div style={{ font: `600 15px ${UI.mono}`, letterSpacing: 3, color, textTransform: "uppercase" }}>{children}</div>;

export const Title = ({ children, size = 40 }: { children: ReactNode; size?: number }) =>
  <div style={{ font: `800 ${size}px ${UI.sans}`, letterSpacing: -0.5, lineHeight: 1.12, color: UI.text, marginTop: 8 }}>{children}</div>;

export const Body = ({ children, size = 21, color = "var(--hm-body)", style }: { children: ReactNode; size?: number; color?: string; style?: CSSProperties }) =>
  <div style={{ font: `400 ${size}px ${UI.sans}`, lineHeight: 1.4, color, ...style }}>{children}</div>;

export const Src = ({ children }: { children: ReactNode }) =>
  <div style={{ font: `400 14px ${UI.sans}`, color: UI.muted, marginTop: 12 }}>{children}</div>;

export const Divider = () => <div style={{ height: 1, background: "rgba(var(--hm-ink), .09)", margin: "16px 0" }} />;

export function Tag({ children, color = UI.cyan, dashed }: { children: ReactNode; color?: string; dashed?: boolean }) {
  return <span style={{ font: `700 12px ${UI.sans}`, letterSpacing: 1.2, color, border: `1.5px ${dashed ? "dashed" : "solid"} ${color}`, borderRadius: 999, padding: "2px 9px", whiteSpace: "nowrap" }}>{children}</span>;
}

export const Id = ({ children, color = UI.cyan, w = 64 }: { children: ReactNode; color?: string; w?: number }) =>
  <span style={{ display: "inline-block", width: w, flex: "none", font: `700 17px ${UI.mono}`, color }}>{children}</span>;

/** A row: bold lead on the left, text on the right. */
export function Item({ lead, children, leadW = 190, color = UI.cyan, size = 20, gap = 10, right }: { lead: ReactNode; children: ReactNode; leadW?: number; color?: string; size?: number; gap?: number; right?: ReactNode }) {
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "baseline", marginTop: gap }}>
      <div style={{ width: leadW, flex: "none", font: `700 ${size}px ${UI.sans}`, color, lineHeight: 1.3 }}>{lead}</div>
      <div style={{ flex: 1, font: `400 ${size}px ${UI.sans}`, color: "var(--hm-body)", lineHeight: 1.36 }}>{children}</div>
      {right && <div style={{ flex: "none" }}>{right}</div>}
    </div>
  );
}

export const Arrow = () => <span style={{ color: UI.cyan, margin: "0 10px", font: `700 22px ${UI.sans}` }}>→</span>;

export const deckCss = `
.d3-panel{animation:d3Panel .7s cubic-bezier(.2,.8,.2,1) both}
.d3-in{animation:d3In .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes d3Panel{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes d3In{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion: reduce){.d3-panel,.d3-in{animation:none}}
`;
