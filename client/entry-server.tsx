import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "./routes";

export { menuCategories } from "./data/menu";
export { OWNER_NAME, PRIVACY_EMAIL } from "./lib/business";

// Usato solo al build per scrivere l'HTML delle pagine: crawler e utenti vedono il contenuto prima del JavaScript.
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
}
