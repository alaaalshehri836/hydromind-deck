"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Stage } from "@/deck/engine/Stage";
import { COVERS } from "@/covers/registry";

/** Full screen: ←/→ previous/next, R replay, F full screen, Esc back to the gallery. */
export default function Viewer({ id }: { id: string }) {
  const router = useRouter();
  const [epoch, setEpoch] = useState(0);
  const i = Math.max(0, COVERS.findIndex((c) => c.id === id));
  const c = COVERS[i];
  useEffect(() => {
    const go = (k: number) => router.replace(`/covers/${COVERS[(k + COVERS.length) % COVERS.length].id}`);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
      else if (e.key.toLowerCase() === "r") setEpoch((n) => n + 1);
      else if (e.key.toLowerCase() === "f") { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); }
      else if (e.key === "Escape" && !document.fullscreenElement) router.push("/covers");
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [i, router]);
  const Cover = c.Component;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black">
      <div className="w-[min(100vw,calc(100vh*16/9))]">
        <Stage><Cover key={epoch} /></Stage>
      </div>
      <div className="fixed bottom-3 left-4 text-xs text-white/40">{i + 1}/{COVERS.length} · {c.name} · ←/→ · R replay · F full screen · Esc gallery</div>
    </div>
  );
}
