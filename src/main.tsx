import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./styles/index.css";

const container = document.getElementById("root");
if (!container)
  throw new Error("Root element #root was not found in index.html");

// HashRouter keeps routes working on GitHub Pages, which cannot rewrite unknown paths to index.html.
createRoot(container).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);