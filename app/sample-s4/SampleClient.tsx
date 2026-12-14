"use client";
import dynamic from "next/dynamic";
import { SAMPLE_S4 } from "@/deck/three/sampleS4";
const Deck3D = dynamic(() => import("@/deck/three/Deck3D"), { ssr: false });
const MEDIA = { logo: "/deck/brand/uqu-logo.png", dashboard: "/deck/media/dashboard.webp", alerts: "/deck/media/alerts.webp", reports: "/deck/media/reports.webp" };
export default function SampleClient() { return <Deck3D media={MEDIA} slides={SAMPLE_S4} />; }
