"use client";
import { useState, useEffect } from "react";
import { Stage } from "@/deck/engine/Stage";
import Cover from "@/deck/slides/Cover";

/** Temporary: the cover alone, for approval before the engine exists. R replays. */
export default function CoverPreview() {
  const [k, setK] = useState(0);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key.toLowerCase() === "r") setK((n) => n + 1); };
    addEventListener("keydown", on); return () => removeEventListener("keydown", on);
  }, []);
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black">
      <div className="w-[min(100vw,calc(100vh*16/9))]"><Stage><Cover key={k} step={0} dev={false} /></Stage></div>
    </div>
  );
}
