import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Menu from "./pages/Menu";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";

// Rotte condivise dal browser (App.tsx) e dal prerender al build (entry-server.tsx).
export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/menu" element={<Menu />} />
    <Route path="/privacy" element={<Privacy />} />
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);
