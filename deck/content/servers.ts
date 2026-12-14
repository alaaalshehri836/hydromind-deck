/** The five servers shown on the prototype's Dashboard (report p.20). SIMULATED data from the Figma prototype,
 *  not live readings. Only these racks carry data in the 3D room; every other rack is decorative. */
export type Server = { id: string; tempC: number; waterL: number; status: "Normal" | "Elevated" };
export const SERVERS: Server[] = [
  { id: "SVR-001", tempC: 27.8, waterL: 1240, status: "Normal" },
  { id: "SVR-002", tempC: 29.1, waterL: 1560, status: "Normal" },
  { id: "SVR-003", tempC: 28.4, waterL: 980, status: "Normal" },
  { id: "SVR-004", tempC: 31.2, waterL: 2100, status: "Elevated" },
  { id: "SVR-005", tempC: 26.9, waterL: 870, status: "Normal" },
];
export const SERVER_SOURCE = "Simulated data · Figma prototype, Dashboard screen";
