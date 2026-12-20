import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

// El mock se inicia tambien en produccion porque Gh pages no tiene backend.
async function iniciar() {
  const { worker } = await import("./mocks/browser");
  await worker.start({
    serviceWorker: { url: import.meta.env.BASE_URL + "mockServiceWorker.js" },
    onUnhandledRequest: "bypass",
  });
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <HashRouter>
        <App />
      </HashRouter>
    </StrictMode>,
  );
}

iniciar().catch((error) => {
  console.error(error);
  document.getElementById("root").textContent =
    "No se pudo iniciar el servicio simulado. Recarga la página.";
});
