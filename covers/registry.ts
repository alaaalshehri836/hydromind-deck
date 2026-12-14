import type { ComponentType } from "react";
import type { CoverTokens } from "./kit";
import Coolant, { tokens as coolant } from "./coolant/Coolant";
import Telemetry, { tokens as telemetry } from "./telemetry/Telemetry";
import Ripple, { tokens as ripple } from "./ripple/Ripple";
import Blueprint, { tokens as blueprint } from "./blueprint/Blueprint";
import Thermal, { tokens as thermal } from "./thermal/Thermal";

export type CoverDef = {
  id: string; name: string; idea: string; ground: "dark" | "light"; motion: "quiet" | "medium" | "bold";
  source: "content"; tokens: CoverTokens; Component: ComponentType;
};

/** No reference from the owner (D-013): five directions drawn from the content. */
export const COVERS: CoverDef[] = [
  { id: "coolant", name: "Coolant Flow", idea: "Glowing coolant lines run through a server rack, only where cooling is needed.", ground: "dark", motion: "quiet", source: "content", tokens: coolant, Component: Coolant },
  { id: "telemetry", name: "Telemetry Console", idea: "The deck as a monitoring console: typed title, live trace, every slide a readout.", ground: "dark", motion: "medium", source: "content", tokens: telemetry, Component: Telemetry },
  { id: "ripple", name: "Ripple", idea: "One drop, spreading rings: every litre matters. Teal and gold from the university's own identity.", ground: "light", motion: "quiet", source: "content", tokens: ripple, Component: Ripple },
  { id: "blueprint", name: "Blueprint", idea: "A software engineering drawing: grid paper, dimension lines and the real three-tier architecture.", ground: "light", motion: "medium", source: "content", tokens: blueprint, Component: Blueprint },
  { id: "thermal", name: "Thermal", idea: "A grid of server cells; a cooling wave turns heat into calm, again and again.", ground: "dark", motion: "bold", source: "content", tokens: thermal, Component: Thermal },
];
