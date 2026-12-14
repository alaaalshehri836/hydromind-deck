"use client";
import { Suspense, useCallback, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { DataCenter } from "./DataCenter";
import { SECTIONS } from "./stops";
import { UI } from "./panels";
import { SLIDES as ALL, type Media, type Slide3D } from "./slides3d";
import { deckCss } from "./ui";

/** The HydroMind presentation: 13 slides as camera stops in the 3D data centre, with a 2D information layer on top. */

function useScale() {
  const [s, setS] = useState(1);
  useEffect(() => {
    const f = () => setS(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f);
  }, []);
  return s;
}

function fromHash(SLIDES: Slide3D[]): [number, number] {
  if (typeof window === "undefined") return [0, 0];
  const m = /^#(\d+)(?:\.(\d+))?$/.exec(window.location.hash);
  if (!m) return [0, 0];
  const i = Math.max(0, Math.min(SLIDES.length - 1, Number(m[1]) - 1));
  return [i, Math.min(SLIDES[i].clicks, Number(m[2] ?? 0))];
}

export default function Deck3D({ media, slides = ALL }: { media: Media; slides?: Slide3D[] }) {
  const SLIDES = slides;
  const [[i, step], setPos] = useState<[number, number]>(() => fromHash(SLIDES));
  const slide = SLIDES[i];
  const [selected, setSelected] = useState<string | null>(slide.stop.select ?? null);
  const scale = useScale();

  const go = useCallback((n: number, st = 0) => {
    const k = Math.max(0, Math.min(SLIDES.length - 1, n));
    setPos([k, Math.min(st, SLIDES[k].clicks)]);
    setSelected(SLIDES[k].stop.select ?? null);
  }, [SLIDES]);
  const next = useCallback(() => { if (step < slide.clicks) setPos([i, step + 1]); else if (i < SLIDES.length - 1) go(i + 1); }, [i, step, slide.clicks, go, SLIDES]);
  const prev = useCallback(() => { if (step > 0) setPos([i, step - 1]); else if (i > 0) go(i - 1, SLIDES[i - 1].clicks); }, [i, step, go, SLIDES]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); next(); }
      else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); prev(); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(SLIDES.length - 1, SLIDES[SLIDES.length - 1].clicks);
      else if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, SLIDES]);
  useEffect(() => { history.replaceState(null, "", `#${i + 1}${step ? "." + step : ""}`); }, [i, step]);
  useEffect(() => { (window as unknown as { __go?: (n: number, s?: number) => void }).__go = go; }, [go]);

  const W = 1920 * scale, H = 1080 * scale;
  const btn = (label: string, on: () => void, disabled: boolean, aria: string) => (
    <button onClick={on} disabled={disabled} aria-label={aria} style={{ pointerEvents: "auto", cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.3 : 1, font: `600 18px ${UI.sans}`, color: UI.text, background: "rgba(8,16,36,.85)", border: `1px solid ${UI.line}`, borderRadius: 10, padding: "8px 16px" }}>{label}</button>
  );

  return (
    <div style={{ position: "fixed", inset: 0, background: "#000", display: "grid", placeItems: "center", overflow: "hidden" }}>
      <div style={{ position: "relative", width: W, height: H }}>
        <Canvas dpr={[1, 1.5]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
          camera={{ fov: 50, position: [0, 1.5, 9.6], near: 0.1, far: 60 }} onPointerMissed={() => setSelected(null)}
          style={{ position: "absolute", inset: 0 }}>
          <Suspense fallback={null}>
            <DataCenter stop={slide.stop} selected={selected} onSelect={setSelected} images={media} />
            <EffectComposer multisampling={0}>
              <Bloom mipmapBlur intensity={0.85} luminanceThreshold={1} luminanceSmoothing={0.08} />
              <Vignette offset={0.25} darkness={0.75} />
            </EffectComposer>
          </Suspense>
        </Canvas>

        {/* 1920×1080 information layer; above the 3D labels, transparent to the pointer so racks stay clickable */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: "0 0", pointerEvents: "none", color: UI.text, fontFamily: UI.sans, zIndex: 100 }}>
          {slide.id !== "title" && (
            <div style={{ position: "absolute", left: 66, top: 40, display: "flex", alignItems: "center", gap: 18, padding: "8px 22px 8px 14px", background: "rgba(3,7,18,.82)", backdropFilter: "blur(8px)", border: `1px solid ${UI.line}`, borderRadius: 14 }}>
              <img src={media.logo} alt="Umm Al-Qura University" style={{ height: 50, filter: "drop-shadow(0 0 6px rgba(0,0,0,.8))" }} />
              <div style={{ width: 1, height: 40, background: UI.line }} />
              <div style={{ font: `600 16px ${UI.mono}`, letterSpacing: 2, color: UI.cyan, whiteSpace: "nowrap" }}>SECTION {slide.section} / 7</div>
              <div style={{ font: `500 20px ${UI.sans}`, color: "#d4e0f5", whiteSpace: "nowrap", textShadow: "0 1px 8px #000" }}>{SECTIONS[slide.section - 1]}</div>
            </div>
          )}
          <div key={slide.id} style={{ position: "absolute", inset: 0 }}>{slide.render(step, media)}</div>

          <div style={{ position: "absolute", left: 80, right: 80, bottom: 46, display: "flex", alignItems: "center", gap: 10 }}>
            {SECTIONS.map((s, k) => (
              <div key={s} style={{ flex: 1, height: 5, borderRadius: 3, background: k + 1 < slide.section ? "#2a6fd6" : k + 1 === slide.section ? UI.cyan : "rgba(255,255,255,.12)", boxShadow: k + 1 === slide.section ? `0 0 12px ${UI.cyan}` : "none" }} />
            ))}
            <div style={{ font: `600 16px ${UI.mono}`, color: UI.muted, marginLeft: 18, whiteSpace: "nowrap" }}>{String(i + 1).padStart(2, "0")} / {SLIDES.length}</div>
            <div style={{ display: "flex", gap: 10, marginLeft: 12 }}>
              {btn("←", prev, i === 0 && step === 0, "Previous")}
              {btn("→", next, i === SLIDES.length - 1 && step === slide.clicks, "Next")}
            </div>
          </div>
        </div>
      </div>
      <style>{deckCss}</style>
    </div>
  );
}
