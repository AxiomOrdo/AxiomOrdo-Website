import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const container = document.getElementById("root")!;
if (import.meta.env.PROD && window.location.pathname === "/" && container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
