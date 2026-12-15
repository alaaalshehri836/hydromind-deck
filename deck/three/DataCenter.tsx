"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Edges, Html, Line, MeshReflectorMaterial, useTexture } from "@react-three/drei";
import { SERVERS, SERVER_SOURCE, type Server } from "../content/servers";
import { ceilingTexture, flowTexture, floorTexture, plumeTexture, rackTextures, rng, shimmerTexture } from "./textures";

let PLUME: { map: THREE.Texture; shimmer: THREE.Texture } | null = null;
const plume = () => (PLUME ??= { map: plumeTexture(), shimmer: shimmerTexture() });
import type { Stop } from "./stops";
import { InfoPanel, TierLabel, TestingWall, Tag } from "./panels";
import { SCENE, type Theme } from "./theme";
type Sc = (typeof SCENE)["dark"];

/* ---------- layout ---------- */
export const RACK = { w: 0.6, h: 2.15, d: 1.05 };
const AISLE = 1.45;                 // half-width of the cold aisle
const PER_ROW = 12, STEP = 0.64, Z0 = 5.6;
const END_WALL = -5.4;
const CEIL = 3.3;

type RackDef = { key: string; pos: [number, number, number]; rotY: number; side: -1 | 1; server?: Server; seed: number };
const RACKS: RackDef[] = [];
for (const side of [-1, 1] as const) for (let i = 0; i < PER_ROW; i++) {
  RACKS.push({
    key: `${side}-${i}`, side, seed: (i * 7 + (side + 2) * 13) % 3,
    pos: [side * (AISLE + RACK.d / 2), RACK.h / 2, Z0 - i * STEP],
    rotY: side === -1 ? Math.PI / 2 : -Math.PI / 2,
    server: side === 1 && i < SERVERS.length ? SERVERS[i] : undefined,
  });
}
export const rackTop = (id: string) => {
  const r = RACKS.find((x) => x.server?.id === id)!;
  return new THREE.Vector3(r.pos[0], RACK.h, r.pos[2]);
};

const damp = (a: number, b: number, k: number, dt: number) => THREE.MathUtils.damp(a, b, k, dt);

/* ---------- one rack ---------- */
function Rack({ def, tex, heatTarget, selected, hovered, sensors, onSelect, onHover, interactive, sc }: {
  def: RackDef; tex: { map: THREE.Texture; emissive: THREE.Texture }; heatTarget: number;
  selected: boolean; hovered: boolean; sensors: boolean; interactive: boolean;
  onSelect: (id: string) => void; onHover: (id: string | null) => void; sc: Sc;
}) {
  const face = useRef<THREE.MeshStandardMaterial>(null);
  const sensor = useRef<THREE.MeshStandardMaterial>(null);
  const heat = useRef<THREE.MeshBasicMaterial>(null);
  const shimmer = useMemo(() => { const t = plume().shimmer.clone(); t.needsUpdate = true; t.offset.x = def.seed * 0.31; return t; }, [def.seed]);
  const statusColor = def.server?.status === "Elevated" ? "#ff8a3d" : "#2fd3ff";
  useFrame((s, dt) => {
    shimmer.offset.y -= dt * 0.35;
    if (heat.current) { heat.current.opacity = damp(heat.current.opacity, heatTarget, 2.5, dt); heat.current.visible = heat.current.opacity > 0.01; }
    if (face.current) face.current.emissiveIntensity = damp(face.current.emissiveIntensity, selected ? 3.2 : hovered ? 2.4 : 1.5, 6, dt);
    if (sensor.current) sensor.current.emissiveIntensity = damp(sensor.current.emissiveIntensity, sensors ? 2.5 + Math.sin(s.clock.elapsedTime * 3 + def.seed) : 0, 3, dt);
  });
  const id = def.server?.id;
  const ev = interactive && id ? {
    onClick: (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect(id); },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); onHover(id); document.body.style.cursor = "pointer"; },
    onPointerOut: () => { onHover(null); document.body.style.cursor = ""; },
  } : {};
  const fw = RACK.w - 0.07, fh = RACK.h - 0.12;
  return (
    <group position={def.pos} rotation={[0, def.rotY, 0]}>
      {/* cabinet */}
      <mesh {...ev}>
        <boxGeometry args={[RACK.w, RACK.h, RACK.d]} />
        <meshStandardMaterial color="#0a0d14" metalness={0.85} roughness={0.38} />
        {(selected || hovered) && <Edges color={selected ? statusColor : "#7fb2ff"} lineWidth={selected ? 2.5 : 1.5} />}
      </mesh>
      {/* servers behind the glass */}
      <mesh position={[0, 0, RACK.d / 2 + 0.004]}>
        <planeGeometry args={[fw, fh]} />
        <meshStandardMaterial ref={face} map={tex.map} emissiveMap={tex.emissive} emissive="#ffffff" emissiveIntensity={1.5} roughness={0.6} />
      </mesh>
      {/* glass door */}
      <mesh position={[0, 0, RACK.d / 2 + 0.03]}>
        <planeGeometry args={[fw, fh]} />
        <meshStandardMaterial color="#9ab8ff" transparent opacity={0.08} metalness={0.9} roughness={0.05} depthWrite={false} />
      </mesh>
      {/* door frame */}
      {[[0, fh / 2 + 0.02, fw + 0.06, 0.05], [0, -fh / 2 - 0.02, fw + 0.06, 0.05], [fw / 2 + 0.015, 0, 0.035, fh], [-fw / 2 - 0.015, 0, 0.035, fh]].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, RACK.d / 2 + 0.03]}>
          <boxGeometry args={[w, h, 0.03]} />
          <meshStandardMaterial color="#151a24" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
      {/* status strip on top of the door: data racks only */}
      {def.server && (
        <mesh position={[0, fh / 2 + 0.02, RACK.d / 2 + 0.05]}>
          <boxGeometry args={[fw * 0.9, 0.012, 0.005]} />
          <meshStandardMaterial color={statusColor} emissive={statusColor} emissiveIntensity={selected ? 4 : 1.6} />
        </mesh>
      )}
      {/* heat plume above the rack */}
      <mesh position={[0, RACK.h / 2 + 0.5, RACK.d / 2 - 0.15]} renderOrder={2}>
        <planeGeometry args={[RACK.w * 0.85, 1.0]} />
        <meshBasicMaterial ref={heat} map={plume().map} alphaMap={shimmer} color={sc.plumeColor} transparent opacity={0} depthWrite={false} blending={sc.plumeAdd ? THREE.AdditiveBlending : THREE.NormalBlending} side={THREE.DoubleSide} toneMapped={false} fog={false} />
      </mesh>
      {/* future: a live sensor on every rack */}
      <mesh position={[0, RACK.h / 2 + 0.05, RACK.d / 2 - 0.08]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial ref={sensor} color="#0b2a33" emissive="#2fd3ff" emissiveIntensity={0} />
      </mesh>
    </group>
  );
}

/* ---------- coolant pipes ---------- */
function Pipes({ flow }: { flow: number }) {
  const tex = useMemo(() => { const t = flowTexture(); t.repeat.set(1, 14); return t; }, []);
  const drop = useMemo(() => { const t = tex.clone(); t.repeat.set(1, 1); t.needsUpdate = true; return t; }, [tex]);
  const mats = useRef<THREE.MeshStandardMaterial[]>([]);
  const level = useRef(flow);
  useFrame((_, dt) => {
    level.current = damp(level.current, flow, 2, dt);
    tex.offset.y -= dt * 0.9 * level.current; drop.offset.y -= dt * 1.6 * level.current;
    mats.current.forEach((m) => m && (m.emissiveIntensity = 0.25 + level.current * 2.4));
  });
  const len = PER_ROW * STEP + 0.6, zc = Z0 - ((PER_ROW - 1) * STEP) / 2;
  let k = 0;
  const mat = (t: THREE.Texture) => <meshStandardMaterial ref={(m) => { if (m) mats.current[k++] = m; }} map={t} emissiveMap={t} emissive="#ffffff" emissiveIntensity={0.5} metalness={0.4} roughness={0.3} />;
  return (
    <group>
      {[-1, 1].map((side) => {
        const x = side * (AISLE + RACK.d / 2);
        return (
          <group key={side}>
            <mesh position={[x, CEIL - 0.55, zc]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.06, 0.06, len, 16, 1, true]} />{mat(tex)}
            </mesh>
            {Array.from({ length: PER_ROW }, (_, i) => (
              <mesh key={i} position={[x, (RACK.h + CEIL - 0.55) / 2, Z0 - i * STEP]}>
                <cylinderGeometry args={[0.022, 0.022, CEIL - 0.55 - RACK.h, 8, 1, true]} />{mat(drop)}
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

/* ---------- cold air rising from the perforated floor ---------- */
function ColdAir({ flow, sc }: { flow: number; sc: Sc }) {
  const N = 380;
  const geo = useMemo(() => {
    const r = rng(7), p = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { p[i * 3] = (r() - 0.5) * AISLE * 1.7; p[i * 3 + 1] = r() * 2.6; p[i * 3 + 2] = Z0 + 0.5 - r() * (PER_ROW * STEP + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); return g;
  }, []);
  const mat = useRef<THREE.PointsMaterial>(null);
  useFrame((_, dt) => {
    const a = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) { let y = a.getY(i) + dt * (0.25 + (i % 5) * 0.05); if (y > 2.6) y = 0; a.setY(i, y); }
    a.needsUpdate = true;
    if (mat.current) mat.current.opacity = damp(mat.current.opacity, flow * 0.55, 2, dt);
  });
  return (
    <points geometry={geo}>
      <pointsMaterial ref={mat} color={sc.air} size={2.2} sizeAttenuation={false} transparent opacity={0} depthWrite={false} blending={sc.airAdd ? THREE.AdditiveBlending : THREE.NormalBlending} />
    </points>
  );
}

/* ---------- room shell ---------- */
function Room({ ceiling, sc }: { ceiling: number; sc: Sc }) {
  const floor = useMemo(() => { const t = floorTexture(sc.light); t.repeat.set(14 / 2.4, 24 / 2.4); return t; }, [sc.light]);
  const ceil = useMemo(() => { const t = ceilingTexture(sc.light); t.repeat.set(14 / 0.6, 24 / 0.6); return t; }, [sc.light]);
  const ceilMat = useRef<THREE.MeshStandardMaterial>(null);
  const panels = useRef<THREE.Group>(null);
  const level = useRef(ceiling);
  useFrame((_, dt) => {
    level.current = damp(level.current, ceiling, 2.2, dt);
    if (ceilMat.current) { ceilMat.current.opacity = level.current; ceilMat.current.visible = level.current > 0.02; }
    if (panels.current) panels.current.visible = level.current > 0.3;
  });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.6]}>
        <planeGeometry args={[14, 24]} />
        <MeshReflectorMaterial map={floor} resolution={512} mirror={sc.mirror} mixStrength={sc.mix} mixBlur={1} blur={[260, 90]} roughness={0.42} metalness={0.55} depthScale={0} color={sc.floor} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, CEIL, 0.6]}>
        <planeGeometry args={[14, 24]} />
        <meshStandardMaterial ref={ceilMat} map={ceil} transparent color={sc.ceiling} roughness={0.9} />
      </mesh>
      <group ref={panels}>
        {[-2.9, 0, 2.9].flatMap((x) => [6.4, 4, 1.6, -0.8, -3.2].map((z) => (
          <mesh key={`${x}${z}`} position={[x, CEIL - 0.01, z]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[x === 0 ? 0.5 : 1.15, x === 0 ? 1.15 : 0.5]} />
            <meshStandardMaterial color="#e8f0ff" emissive="#dbe7ff" emissiveIntensity={1.25} />
          </mesh>
        )))}
      </group>
      {[-6, 6].map((x) => (
        <mesh key={x} position={[x, CEIL / 2, 0.6]} rotation={[0, -Math.sign(x) * Math.PI / 2, 0]}>
          <planeGeometry args={[24, CEIL]} /><meshStandardMaterial color={sc.wall} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, CEIL / 2, END_WALL]}>
        <planeGeometry args={[14, CEIL]} /><meshStandardMaterial color={sc.endWall} roughness={0.7} metalness={0.3} />
      </mesh>
    </group>
  );
}

/* ---------- the wall screen at the end of the aisle ---------- */
function WallScreen({ mode, images }: { mode?: Stop["screen"]; images: { dashboard: string; alerts: string; reports: string } }) {
  const tex = useTexture([images.dashboard, images.alerts, images.reports]);
  tex.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  const imgs = useRef<THREE.MeshBasicMaterial[]>([]);
  useFrame((_, dt) => {
    const on = mode ? 1 : 0;
    if (glow.current) glow.current.emissiveIntensity = damp(glow.current.emissiveIntensity, 0.3 + on * 0.5, 3, dt);
    imgs.current.forEach((m) => m && (m.opacity = damp(m.opacity, mode === "prototype" || mode === "images" ? 1 : 0, 4, dt)));
  });
  const W = 2.05, H = (W * 486) / 864;
  return (
    <group position={[0, 1.62, END_WALL + 0.04]}>
      <mesh><planeGeometry args={[7.0, 2.55]} /><meshStandardMaterial ref={glow} color="#03050a" emissive="#0a2a6b" emissiveIntensity={0.4} /></mesh>
      <mesh position={[0, -1.33, 0.01]}><planeGeometry args={[7.0, 0.03]} /><meshStandardMaterial color="#2fd3ff" emissive="#2fd3ff" emissiveIntensity={2} /></mesh>
      {tex.map((t, i) => (
        <mesh key={i} position={[(i - 1) * (W + 0.18), 0.05, 0.02]}>
          <planeGeometry args={[W, H]} />
          <meshBasicMaterial ref={(m) => { if (m) imgs.current[i] = m; }} map={t} transparent opacity={0} toneMapped={false} />
        </mesh>
      ))}
      {mode === "prototype" && (
        <Html position={[0, 1.02, 0.03]} center transform distanceFactor={2.2} zIndexRange={[10, 0]}>
          <div style={{ display: "flex", gap: 260, font: "600 15px Inter, system-ui", color: "#cfe6ff", letterSpacing: 1 }}>
            {["DASHBOARD", "ALERTS", "REPORTS"].map((n) => <span key={n}>{n}</span>)}
          </div>
        </Html>
      )}
      {mode === "testing" && (
        <Html position={[0, 0.02, 0.03]} center transform distanceFactor={2.2} zIndexRange={[10, 0]}><TestingWall /></Html>
      )}
    </group>
  );
}

/* ---------- architecture layers above the room (x-ray view) ---------- */
const TIERS = [
  { y: 7.6, name: "Presentation layer", items: ["Dashboard", "Alerts", "Reports"], sim: [] as string[] },
  { y: 6.0, name: "Application layer", items: ["Data Monitoring", "AI Prediction Model", "Cooling Simulation", "Smart Alert System", "Report Generator", "Access Control"], sim: ["AI Prediction Model", "Cooling Simulation"] },
  { y: 4.4, name: "Data layer", items: ["Database", "Simulated Data Source"], sim: ["Simulated Data Source"] },
];
export const TIER_COLORS = ["#2fd3ff", "#5b8cff", "#a07bff"];
function Tiers({ on, names, plain, sc }: { on: boolean; names: boolean; plain?: boolean; sc: Sc }) {
  const g = useRef<THREE.Group>(null);
  const lines = useRef<{ material: THREE.LineDashedMaterial }[]>([]);
  useFrame((_, dt) => {
    if (!g.current) return;
    const s = damp(g.current.scale.y, on ? 1 : 0.001, 3, dt);
    g.current.scale.set(1, s, 1); g.current.visible = s > 0.01;
    lines.current.forEach((l) => l && ((l.material as unknown as { dashOffset: number }).dashOffset -= dt * 0.6));
  });
  return (
    <group ref={g} position={[0, 0, 2.2]}>
      {TIERS.map((t, i) => (
        <group key={t.name} position={[0, t.y, 0]}>
          <mesh>
            <boxGeometry args={[5.4, 0.05, 2.6]} />
            <meshStandardMaterial color={sc.slab} transparent opacity={sc.slabOpacity} emissive={plain ? TIER_COLORS[i] : "#1340a8"} emissiveIntensity={plain ? 0.35 : 0.5} />
            <Edges color={plain ? TIER_COLORS[i] : "#5fa8ff"} />
          </mesh>
          {on && !names && !plain && <Html position={[0, 0.18, 0]} center distanceFactor={9} zIndexRange={[20, 0]}><TierLabel name={t.name} items={t.items} simulated={t.sim} /></Html>}
          {on && names && !plain && (
            <Html position={[2.75, 0.02, 1.3]} center distanceFactor={11} zIndexRange={[20, 0]}>
              <div style={{ pointerEvents: "none", whiteSpace: "nowrap", font: "700 17px Inter, system-ui", letterSpacing: 2, color: "#cfe3ff", background: "rgba(5,12,30,.85)", border: "1px solid #5fa8ff", borderRadius: 6, padding: "4px 10px", transform: "translateX(55%)" }}>{i + 1} · {t.name.toUpperCase()}</div>
            </Html>
          )}
          {i < TIERS.length - 1 && <Line points={[[0, 0, 0], [0, -1.6, 0]]} color="#5fa8ff" lineWidth={2} />}
        </group>
      ))}
      {/* data from the five data racks rises into the data layer */}
      {SERVERS.map((s, i) => {
        const p = rackTop(s.id);
        return <Line key={s.id} ref={(l) => { if (l) lines.current[i] = l as unknown as { material: THREE.LineDashedMaterial }; }} points={[[p.x, p.y + 0.05, p.z - 2.2], [-1.2 + i * 0.6, 4.4, 0.3]]} color="#2fd3ff" lineWidth={1.5} dashed dashSize={0.18} gapSize={0.12} />;
      })}
    </group>
  );
}

/* ---------- camera rig ---------- */
function CameraRig({ stop }: { stop: Stop }) {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(...stop.look));
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const [x, y, z] = stop.cam;
    camera.position.x = damp(camera.position.x, x + Math.sin(t * 0.25) * 0.06, 1.8, dt);
    camera.position.y = damp(camera.position.y, y + Math.sin(t * 0.33) * 0.03, 1.8, dt);
    camera.position.z = damp(camera.position.z, z, 1.8, dt);
    look.current.x = damp(look.current.x, stop.look[0], 2.2, dt);
    look.current.y = damp(look.current.y, stop.look[1], 2.2, dt);
    look.current.z = damp(look.current.z, stop.look[2], 2.2, dt);
    camera.lookAt(look.current);
  });
  return null;
}

/* ---------- the whole scene ---------- */
export function DataCenter({ stop, selected, onSelect, images, theme = "dark" }: {
  stop: Stop; selected: string | null; onSelect: (id: string | null) => void;
  images: { dashboard: string; alerts: string; reports: string }; theme?: Theme;
}) {
  const sc = SCENE[theme];
  const gl = useThree((s) => s.gl);
  useEffect(() => { gl.toneMappingExposure = sc.exposure; }, [gl, sc.exposure]);
  const [hovered, setHovered] = useState<string | null>(null);
  const tex = useMemo(() => [0, 1, 2].map((s) => rackTextures(s + 3)), []);
  useEffect(() => () => { document.body.style.cursor = ""; }, []);
  const heatFor = (d: RackDef, i: number) => {
    const r = rng(i + 11)();
    if (stop.heat === "all") return 0.45 + r * 0.4;
    if (stop.heat === "cooled") return d.server?.status === "Elevated" ? 0.5 : 0.08 + r * 0.08;
    if (stop.heat === "alert") return d.server?.status === "Elevated" ? 0.75 : 0;
    return 0;
  };
  const sel = selected ? RACKS.find((r) => r.server?.id === selected) : undefined;
  const interactive = !stop.tiers && !stop.screen;
  return (
    <>
      <color attach="background" args={[sc.bg]} />
      <fog attach="fog" args={[sc.bg, sc.fog[0], sc.fog[1]]} />
      <ambientLight intensity={sc.ambient[0]} color={sc.ambient[1]} />
      <hemisphereLight args={sc.hemi} />
      {[6, 1.5, -3].map((z) => <pointLight key={z} position={[0, 3.0, z]} intensity={7} distance={9} color="#d6e4ff" />)}
      {[-1, 1].map((x) => <pointLight key={x} position={[x * 1.2, 0.4, 2]} intensity={2.5} distance={6} color="#2a5cff" />)}

      <Room ceiling={stop.ceiling} sc={sc} />
      {RACKS.map((d, i) => (
        <Rack key={d.key} def={d} tex={tex[d.seed]} heatTarget={heatFor(d, i)} sensors={!!stop.sensors}
          selected={!!d.server && d.server.id === selected} hovered={!!d.server && d.server.id === hovered}
          interactive={interactive} onSelect={(id) => onSelect(id === selected ? null : id)} onHover={setHovered} sc={sc} />
      ))}
      <Pipes flow={stop.flow} />
      <ColdAir flow={stop.flow} sc={sc} />
      <WallScreen mode={stop.screen} images={images} />
      <Tiers on={!!stop.tiers} names={!!stop.tierNames} plain={!!stop.tierPlain} sc={sc} />

      {/* SVR tags on the five data racks */}
      {stop.labels && SERVERS.map((s) => {
        const p = rackTop(s.id);
        return (
          <Html key={s.id} position={[p.x - RACK.d / 2 - 0.05, p.y + 0.12, p.z]} center distanceFactor={3.6} zIndexRange={[15, 0]}>
            <Tag id={s.id} status={s.status} showTemp={stop.id === "requirements"} tempC={s.tempC} />
          </Html>
        );
      })}
      {stop.sensors && !stop.hideSensorLabel && (
        <Html position={[0, 2.75, 3]} center distanceFactor={7} zIndexRange={[15, 0]}>
          <div style={{ font: "700 13px Inter, system-ui", letterSpacing: 2, color: "#9cf0ff", border: "1.5px dashed #9cf0ff", borderRadius: 999, padding: "4px 12px", whiteSpace: "nowrap", background: "#03050acc" }}>FUTURE · live IoT sensor on every rack</div>
        </Html>
      )}

      {/* the floating information panel */}
      {sel?.server && (
        <Html position={[sel.pos[0] - sel.side * (RACK.d / 2 + 0.55), 1.22, sel.pos[2] + 0.2]} center distanceFactor={4.4} zIndexRange={[30, 0]}>
          <InfoPanel server={sel.server} source={SERVER_SOURCE} onClose={() => onSelect(null)} />
        </Html>
      )}
      <CameraRig stop={stop} />
    </>
  );
}
