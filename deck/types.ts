import type { ComponentType } from "react";

/** One click-stage. `key` is for code; `label` is what the presenter sees. */
export type StepDef = { key: string; label: string };
export type SlideStatus = "ready" | "pending" | "placeholders";
export type SlideProps = { step: number; dev: boolean };
export type SlideDef = {
  id: string; no: number; title: string; steps: readonly StepDef[]; status: SlideStatus;
  Component: ComponentType<SlideProps>;
};

/** Read the step list by key, so adding a click never shifts the conditions by number. */
export function stepper(steps: readonly StepDef[], step: number) {
  const idx = (key: string) => {
    const i = steps.findIndex((s) => s.key === key);
    if (i < 0) throw new Error(`unknown step "${key}"`);
    return i;
  };
  return { idx, at: (k: string) => step >= idx(k), is: (k: string) => step === idx(k), past: (k: string) => step > idx(k) };
}
