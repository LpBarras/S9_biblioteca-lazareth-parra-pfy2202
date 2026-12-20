import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// La instrumentación solo se activa para medir la cobertura de las pruebas E2E.
export default defineConfig(({ mode, command, isPreview }) => ({
  base:
    command === "build" || isPreview
      ? "/S9_biblioteca-lazareth-parra-pfy2202/"
      : "/",
  plugins: [
    react({
      babel:
        mode === "e2e"
          ? {
              plugins: [
                [
                  "babel-plugin-istanbul",
                  {
                    include: ["src/**/*.{js,jsx}"],
                    exclude: ["src/main.jsx", "src/mocks/browser.js"],
                  },
                ],
              ],
            }
          : {},
    }),
    tailwindcss(),
  ],
  optimizeDeps: { include: ["graphql"] },
}));
