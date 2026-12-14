import { createRoot } from "react-dom/client";
import Concept from "../../deck/three/Concept";
declare const __ASSETS__: { logo: string; dashboard: string; alerts: string; reports: string };
createRoot(document.getElementById("root")!).render(<Concept assets={__ASSETS__} />);
