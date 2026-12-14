"use client";
import dynamic from "next/dynamic";
import { SLIDES_V2 } from "@/deck/three/deckV2";
const Deck3D = dynamic(() => import("@/deck/three/Deck3D"), { ssr: false });
const MEDIA = {
  logo: "/deck/brand/uqu-logo.png",
  dashboard: "/deck/media/dashboard.webp",
  alerts: "/deck/media/alerts.webp",
  reports: "/deck/media/reports.webp",
};
export default function DeckClient() { return <Deck3D media={MEDIA} slides={SLIDES_V2} />; }
