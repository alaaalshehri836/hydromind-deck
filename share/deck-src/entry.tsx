import { createRoot } from "react-dom/client";
import Deck3D from "../../deck/three/Deck3D";
import { SLIDES_V2 } from "../../deck/three/deckV2";
declare const __MEDIA__: { logo: string; dashboard: string; alerts: string; reports: string };
createRoot(document.getElementById("root")!).render(<Deck3D media={__MEDIA__} slides={SLIDES_V2} />);
