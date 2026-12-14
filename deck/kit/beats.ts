"use client";
import { useEffect, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** marks: ms from the moment `owner` became the current step. Returns how many beats have fired. */
export function useBeats(step: number, owner: number, marks: readonly number[]) {
  const [n, setN] = useState(0);
  const key = marks.join(",");
  useEffect(() => {
    if (step !== owner) return;
    if (prefersReducedMotion()) { setN(marks.length); return; }
    setN(0);
    const timers = marks.map((ms, i) => window.setTimeout(() => setN(i + 1), ms));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, owner, key]);
  if (step < owner) return 0;
  if (step > owner) return marks.length;
  return n;
}
