"use client";
import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export const STAGE_W = 1920;
export const STAGE_H = 1080;
const ScaleContext = createContext(1);
/** CSS pixels per authored pixel. */
export const useStageScale = () => useContext(ScaleContext);

/** Slides are authored on 1920×1080 and scaled to fit the container width. */
export function Stage({ children, dir = "ltr" }: { children: ReactNode; dir?: "rtl" | "ltr" }) {
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = host.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / STAGE_W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <ScaleContext.Provider value={scale || 1}>
      <div ref={host} dir="ltr" className="relative aspect-video w-full overflow-hidden">
        <div
          dir={dir}
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale || 0.0001})`, visibility: scale ? "visible" : "hidden" }}
        >
          {children}
        </div>
      </div>
    </ScaleContext.Provider>
  );
}
