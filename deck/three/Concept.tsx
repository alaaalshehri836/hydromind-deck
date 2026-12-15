"use client";
import { Suspense, useCallback, useEffect, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { DataCenter } from "./DataCenter";
import { THEME_CSS } from "./theme";
import { STOPS, SECTIONS } from "./stops";
import { Label, UI } from "./panels";

/** Concept preview of the 3D data-centre direction. Not the deck: one stop per idea, content from FLOW v3. */

export type ConceptAssets = { logo: string; dashboard: string; alerts: string; reports: string };

const TEAM = ["Bayader Alfaifi", "Maathr ALharthi", "Alaa Alshehri", "Rahaf Alharbi", "Ruwaida Alsubhi"];

const H = ({ children }: { children: ReactNode }) => <div style={{ font: `800 44px ${UI.sans}`, letterSpacing: -0.5, lineHeight: 1.08 }}>{children}</div>;
const P = ({ children }: { children: ReactNode }) => <div style={{ font: `400 22px ${UI.sans}`, color: "#c3d2ee", lineHeight: 1.4, marginTop: 14 }}>{children}</div>;
const Row = ({ children }: { children: ReactNode }) => <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>{children}</div>;

function card(id: string): ReactNode {
  switch (id) {
    case "problem": return (<>
      <H>AI servers turn power into heat.<br /><span style={{ color: "#ff8a3d" }}>Cooling them uses water.</span></H>
      <div style={{ font: `800 64px ${UI.mono}`, color: UI.text, marginTop: 22 }}>≈ 27 billion L</div>
      <P>freshwater Google reported using in 2024 · Saudi Arabia: hot climate, limited water</P>
      <div style={{ marginTop: 14, font: `400 15px ${UI.sans}`, color: UI.muted }}>Source: Google Environmental Report 2025, cited in the project report p.5</div>
    </>);
    case "objectives": return (<>
      <H>HydroMind: cool only <span style={{ color: UI.cyan }}>as much as needed</span></H>
      <div style={{ display: "grid", gap: 10, marginTop: 20 }}>
        {[["Monitor", "temperature and water use, per server and per AI task"], ["Optimise", "predict each server's cooling need"], ["Alert", "flag thresholds and unusual patterns"]].map(([a, b]) => (
          <div key={a} style={{ display: "flex", gap: 14, alignItems: "baseline", font: `400 21px ${UI.sans}`, color: "#c3d2ee" }}><b style={{ color: UI.cyan, width: 120, font: `700 22px ${UI.sans}` }}>{a}</b>{b}</div>
        ))}
      </div>
      <Row><Label kind="PROPOSED" /></Row>
    </>);
    case "requirements": return (<>
      <H>7 functional · 5 non-functional requirements</H>
      <P>Selecting a rack opens its panel. Here SVR-004 is <b style={{ color: UI.warn }}>Elevated</b>, the case FR5 alerts on.</P>
      <P>Users: operations engineers (Nora, 28) and facility managers (Khaled, 35).</P>
      <Row><Label kind="IN PROTOTYPE" /><Label kind="SIMULATED DATA" /></Row>
    </>);
    case "architecture": return (<>
      <H>Three layers above the room</H>
      <P>The ceiling opens and the architecture rises from the racks: data layer, application layer, presentation layer.</P>
      <P>AI prediction and cooling run as <b style={{ color: UI.simulated }}>simulations</b>: no trained model, no hardware control.</P>
      <Row><Label kind="PROPOSED" /><Label kind="SIMULATED" /></Row>
    </>);
    case "prototype": return (<>
      <H>The Figma prototype on the wall</H>
      <P>Dashboard · Alerts · Reports, shown as the real screenshots, unchanged. No live demo.</P>
      <Row><Label kind="IN PROTOTYPE" /><Label kind="SIMULATED DATA" /></Row>
    </>);
    case "testing": return (<>
      <H>5 test cases · <span style={{ color: UI.pass }}>4 passed</span> · <span style={{ color: UI.fail }}>1 failed</span></H>
      <P>TC03 failed: server values differ between screens; 31.2 °C is "Elevated" on Dashboard but "Normal" in Reports.</P>
      <P>All five documented issues, I-01 … I-05, are on the wall as logged in the report.</P>
    </>);
    case "future": return (<>
      <H>Looking back, and ahead</H>
      <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
        {[
          ["Reflection", "four phases: problem → requirements → architecture & UML → prototype & testing"],
          ["Lessons", "end-to-end SDLC · requirements traceability · data consistency · teamwork"],
          ["Challenges", "no real telemetry · cross-screen inconsistencies · static prototype controls"],
          ["Future", "live IoT + backend · trained ML · full interactivity · RBAC · export & PUE"],
        ].map(([a, b]) => (
          <div key={a} style={{ display: "flex", gap: 14, alignItems: "baseline", font: `400 19px ${UI.sans}`, color: "#c3d2ee" }}><b style={{ color: UI.cyan, width: 130, flex: "none", font: `700 20px ${UI.sans}` }}>{a}</b>{b}</div>
        ))}
      </div>
      <Row><Label kind="FUTURE" /></Row>
    </>);
    default: return null;
  }
}

function TitleCard({ logo }: { logo: string }) {
  return (
    <div style={{ position: "absolute", left: 120, top: 150, width: 1100 }}>
      <img src={logo} alt="Umm Al-Qura University" style={{ height: 96, display: "block" }} />
      <div style={{ marginTop: 56, font: `600 18px ${UI.mono}`, letterSpacing: 4, color: UI.cyan }}>SE1201 · FINAL PROJECT</div>
      <div style={{ font: `800 132px ${UI.sans}`, letterSpacing: -4, lineHeight: 1, marginTop: 14, textShadow: "0 0 60px rgba(47,211,255,.25)" }}>Hydro<span style={{ color: UI.cyan }}>Mind</span></div>
      <div style={{ font: `400 34px ${UI.sans}`, color: "#c9d8f5", marginTop: 14 }}>Smart Water Cooling for AI Data Centers</div>
      <div style={{ height: 2, width: 520, margin: "40px 0 24px", background: `linear-gradient(90deg, #ff6b2c, ${UI.cyan})` }} />
      <div style={{ font: `500 22px ${UI.sans}`, color: UI.text, display: "flex", gap: 22, flexWrap: "wrap" }}>{TEAM.map((n) => <span key={n} style={{ whiteSpace: "nowrap" }}>{n}</span>)}</div>
      <div style={{ font: `400 19px ${UI.sans}`, color: UI.muted, marginTop: 14 }}>Software Engineering Fundamentals (SE1201) · Dr. Omaima A. Fallatah</div>
    </div>
  );
}

function useScale() {
  const [s, setS] = useState(1);
  useEffect(() => {
    const f = () => setS(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f);
  }, []);
  return s;
}

export default function Concept({ assets, initial = 0 }: { assets: ConceptAssets; initial?: number }) {
  const [i, setI] = useState(initial);
  const stop = STOPS[i];
  const [selected, setSelected] = useState<string | null>(stop.select ?? null);
  const scale = useScale();
  const go = useCallback((n: number) => {
    const k = Math.max(0, Math.min(STOPS.length - 1, n));
    setI(k); setSelected(STOPS[k].select ?? null);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(i + 1); }
      else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(i - 1); }
      else if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);
  useEffect(() => { (window as unknown as { __go?: (n: number) => void }).__go = go; }, [go]);

  const W = 1920 * scale, Hh = 1080 * scale;
  const btn = (label: string, on: () => void, disabled: boolean) => (
    <button onClick={on} disabled={disabled} style={{ pointerEvents: "auto", cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.3 : 1, font: `600 18px ${UI.sans}`, color: UI.text, background: "rgba(8,16,36,.8)", border: `1px solid ${UI.line}`, borderRadius: 10, padding: "10px 18px" }}>{label}</button>
  );

  return (
    <div style={{ position: "fixed", inset: 0, background: "#000", display: "grid", placeItems: "center", overflow: "hidden" }}>
      <div style={{ position: "relative", width: W, height: Hh }}>
        <Canvas dpr={[1, 1.5]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
          camera={{ fov: 50, position: [0, 1.5, 9.6], near: 0.1, far: 60 }} onPointerMissed={() => setSelected(null)}
          style={{ position: "absolute", inset: 0 }}>
          <Suspense fallback={null}>
            <DataCenter stop={stop} selected={selected} onSelect={setSelected} images={assets} />
            <EffectComposer multisampling={0}>
              <Bloom mipmapBlur intensity={0.85} luminanceThreshold={1} luminanceSmoothing={0.08} />
              <Vignette offset={0.25} darkness={0.75} />
            </EffectComposer>
          </Suspense>
        </Canvas>

        {/* 1920×1080 overlay */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: "0 0", pointerEvents: "none", color: UI.text, fontFamily: UI.sans }}>
          {stop.id === "title" ? <TitleCard logo={assets.logo} /> : (
            <>
              <div style={{ position: "absolute", left: 80, top: 56, display: "flex", alignItems: "center", gap: 18 }}>
                <img src={assets.logo} alt="Umm Al-Qura University" style={{ height: 52 }} />
                <div style={{ width: 1, height: 40, background: UI.line }} />
                <div style={{ font: `600 17px ${UI.mono}`, letterSpacing: 2, color: UI.cyan }}>SECTION {stop.section} / 7</div>
                <div style={{ font: `500 20px ${UI.sans}`, color: "#c9d8f5" }}>{stop.sectionTitle}</div>
              </div>
              <div key={stop.id} className="cc-card" style={{ position: "absolute", left: 80, bottom: 110, width: stop.screen ? 1100 : 700, padding: "30px 34px", background: "rgba(5,10,24,.72)", backdropFilter: "blur(14px)", border: `1px solid ${UI.line}`, borderLeft: `3px solid ${UI.cyan}`, borderRadius: 16 }}>
                {card(stop.id)}
              </div>
            </>
          )}

          {/* progress: seven sections */}
          <div style={{ position: "absolute", left: 80, right: 80, bottom: 52, display: "flex", alignItems: "center", gap: 10 }}>
            {SECTIONS.map((s, k) => (
              <div key={s} title={s} style={{ flex: 1, height: 5, borderRadius: 3, background: k + 1 < stop.section ? "#2a6fd6" : k + 1 === stop.section ? UI.cyan : "rgba(255,255,255,.12)", boxShadow: k + 1 === stop.section ? `0 0 12px ${UI.cyan}` : "none" }} />
            ))}
            <div style={{ display: "flex", gap: 10, marginLeft: 24 }}>
              {btn("←", () => go(i - 1), i === 0)}
              {btn("→", () => go(i + 1), i === STOPS.length - 1)}
            </div>
          </div>
          <div style={{ position: "absolute", right: 80, top: 62, font: `600 14px ${UI.mono}`, letterSpacing: 2, color: "#ffb020", border: "1px solid #ffb02088", borderRadius: 999, padding: "6px 14px" }}>CONCEPT PREVIEW · STOP {i + 1} / {STOPS.length}</div>
        </div>
      </div>
      <style>{THEME_CSS + `.cc-card{animation:ccIn .7s cubic-bezier(.2,.8,.2,1) both .35s}@keyframes ccIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion: reduce){.cc-card{animation:none}}`}</style>
    </div>
  );
}
