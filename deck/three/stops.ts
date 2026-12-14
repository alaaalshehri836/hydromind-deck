/** Camera stops through the data centre: one or more per required section (FLOW v3). */
export type Stop = {
  id: string; section: number; sectionTitle: string;
  cam: [number, number, number]; look: [number, number, number];
  heat: "off" | "all" | "cooled" | "alert";
  flow: number;            // coolant pipe activity 0..1
  ceiling: number;         // 1 = closed ceiling, 0 = x-ray view from above
  tiers?: boolean;         // architecture layers above the room
  tierPlain?: boolean;     // layers in colour, no 3D labels (the 2D diagram explains them)
  tierNames?: boolean;     // layers show only their names (details in the 2D panel)
  screen?: "prototype" | "testing" | "images" | "blank";   // images: screenshots without wall labels · blank: glow only
  hideSensorLabel?: boolean; // the deck shows the FUTURE label in its own panel
  sensors?: boolean;       // future: live IoT sensors on every rack
  select?: string;         // a server the stop highlights on its own (so nothing depends on the pointer)
  labels: boolean;         // SVR tags on the five data racks
};

export const SECTIONS = [
  "Project Title and Team Members",
  "Problem Definition and Project Objectives",
  "Target Users and Key Functional & Non-functional Requirements",
  "System Architecture and Key Design Diagrams",
  "Prototype Demonstration and Main Features",
  "Testing and Results",
  "Reflection, Lessons Learned, and Future Improvements",
] as const;

export const STOPS: Stop[] = [
  { id: "title", section: 1, sectionTitle: SECTIONS[0], cam: [0, 1.5, 9.6], look: [0, 1.35, -3], heat: "off", flow: 0.15, ceiling: 1, labels: false },
  { id: "problem", section: 2, sectionTitle: SECTIONS[1], cam: [-1.0, 1.75, 8.4], look: [1.4, 1.75, 2.4], heat: "all", flow: 0.05, ceiling: 1, labels: false },
  { id: "objectives", section: 2, sectionTitle: SECTIONS[1], cam: [-0.9, 1.65, 9.0], look: [1.0, 1.45, 2.0], heat: "cooled", flow: 1, ceiling: 1, labels: true },
  { id: "requirements", section: 3, sectionTitle: SECTIONS[2], cam: [-0.9, 1.65, 7.9], look: [1.5, 1.4, 3.4], heat: "alert", flow: 0.6, ceiling: 1, labels: true, select: "SVR-004" },
  { id: "architecture", section: 4, sectionTitle: SECTIONS[3], cam: [-7.5, 8.4, 11.5], look: [0.6, 4.6, 1.2], heat: "off", flow: 0.6, ceiling: 0, tiers: true, labels: false },
  { id: "prototype", section: 5, sectionTitle: SECTIONS[4], cam: [0, 1.65, -0.4], look: [0, 1.12, -5.4], heat: "off", flow: 0.3, ceiling: 1, screen: "prototype", labels: false },
  { id: "testing", section: 6, sectionTitle: SECTIONS[5], cam: [0.08, 1.65, -0.3], look: [0, 1.12, -5.4], heat: "off", flow: 0.3, ceiling: 1, screen: "testing", labels: false },
  { id: "future", section: 7, sectionTitle: SECTIONS[6], cam: [-0.5, 2.3, 10.8], look: [0.3, 1.4, 0], heat: "off", flow: 0.8, ceiling: 1, sensors: true, labels: false },
];
