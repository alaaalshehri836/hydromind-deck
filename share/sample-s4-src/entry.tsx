import { createRoot } from "react-dom/client";
import Deck3D from "../../deck/three/Deck3D";
import { SAMPLE_S4 } from "../../deck/three/sampleS4";
declare const __MEDIA__: { logo: string; dashboard: string; alerts: string; reports: string };
createRoot(document.getElementById("root")!).render(<Deck3D media={__MEDIA__} slides={SAMPLE_S4} />);
