import "./global.css";

import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./routes";
import { startAnalytics } from "./lib/analytics";

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

// Segnala che JavaScript è attivo: le animazioni d'entrata (.reveal) partono nascoste solo in questo caso.
document.documentElement.classList.add("js");

// Le pagine arrivano già prerenderizzate (scripts/generate-static-routes.mjs): in quel caso React le idrata.
const root = document.getElementById("root")!;
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}

startAnalytics();
