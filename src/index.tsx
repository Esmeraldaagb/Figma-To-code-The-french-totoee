import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TheFrenchTototte } from "./screens/TheFrenchTototte/TheFrenchTototte";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <TheFrenchTototte />
  </StrictMode>,
);
