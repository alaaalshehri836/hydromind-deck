"use client";
import dynamic from "next/dynamic";
const Concept = dynamic(() => import("@/deck/three/Concept"), { ssr: false });
const ASSETS = {
  logo: "/deck/brand/uqu-logo.png",
  dashboard: "/deck/media/dashboard-report.jpg",
  alerts: "/deck/media/alerts-report.jpg",
  reports: "/deck/media/reports-report.jpg",
};
export default function ConceptClient() { return <Concept assets={ASSETS} />; }
