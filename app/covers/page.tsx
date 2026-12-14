"use client";
import Link from "next/link";
import { Stage } from "@/deck/engine/Stage";
import { COVERS, type CoverDef } from "@/covers/registry";

function Preview({ c }: { c: CoverDef }) {
  const t = c.tokens;
  const chip = (label: string, color: string) => (
    <span key={label} style={{ border: `1.5px solid ${color}`, color, borderRadius: t.radius > 10 ? 999 : t.radius, padding: "3px 10px", fontSize: 11, fontWeight: 600, letterSpacing: 1 }}>{label}</span>
  );
  return (
    <div className={t.fontClass} style={{ background: t.bg, color: t.text, borderRadius: 10, padding: "12px 14px", display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
      <span style={{ fontSize: 12, color: t.muted, marginRight: 4 }}>Labels</span>
      {chip("PROPOSED", t.proposed)}{chip("IN PROTOTYPE", t.prototype)}{chip("SIMULATED", t.simulated)}
      <span style={{ width: 10 }} />
      {chip("✓ PASS", t.pass)}{chip("✗ FAIL", t.fail)}
    </div>
  );
}

export default function CoversGallery() {
  return (
    <main className="min-h-screen bg-[#101114] px-10 py-12 text-[#e9eaee]">
      <header className="mx-auto mb-10 max-w-[1800px]">
        <p className="text-sm uppercase tracking-[0.25em] text-[#8a8f98]">HydroMind · Phase 3 · visual identity</p>
        <h1 className="mt-2 text-4xl font-semibold">Five cover directions</h1>
        <p className="mt-3 max-w-3xl text-[#a9adb6]">Each cover is live code on the 1920×1080 stage. The one you pick becomes slide 01 and sets the palette, type and motion for all 11 slides. Click a cover to see it full screen.</p>
      </header>
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-10 xl:grid-cols-2">
        {COVERS.map((c, i) => {
          const Cover = c.Component;
          return (
            <section key={c.id}>
              <Link href={`/covers/${c.id}`} className="block overflow-hidden rounded-xl ring-1 ring-white/10 transition hover:ring-white/40">
                <Stage><Cover /></Stage>
              </Link>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-semibold"><span className="mr-3 text-[#6b707a]">{String(i + 1).padStart(2, "0")}</span>{c.name}</h2>
                <span className="text-xs uppercase tracking-widest text-[#8a8f98]">{c.ground} · {c.motion} motion · from the content</span>
              </div>
              <p className="mt-1 text-[#b4b8c0]">{c.idea}</p>
              <div className="mt-3 flex items-center gap-2">
                {[c.tokens.bg, c.tokens.surface, c.tokens.text, c.tokens.accent, c.tokens.accent2].map((col, k) => (
                  <span key={k} title={col} className="h-6 w-6 rounded-full ring-1 ring-white/20" style={{ background: col }} />
                ))}
                <span className="ml-2 text-sm text-[#8a8f98]">{c.tokens.fontName}</span>
              </div>
              <div className="mt-3"><Preview c={c} /></div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
