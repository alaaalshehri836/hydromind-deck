import { createRoot } from "react-dom/client";
import Deck3D from "../../deck/three/Deck3D";
import { SLIDES_7 } from "../../deck/three/deck7";
declare const __MEDIA__: { logo: string; dashboard: string; alerts: string; reports: string };
createRoot(document.getElementById("root")!).render(<Deck3D media={__MEDIA__} slides={SLIDES_7} />);
