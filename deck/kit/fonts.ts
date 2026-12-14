import { Inter, Unbounded } from "next/font/google";

/** Thermal type: Unbounded for display titles, Inter for everything else. */
export const display = Unbounded({ subsets: ["latin"], weight: ["500", "700"] });
export const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
