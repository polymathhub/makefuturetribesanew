import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import pageRoutes from "./src/routes.js";

const appPaths = new Set(
  pageRoutes.flatMap(({ path }) => path === "/" ? [path] : [path, `${path}.html`]),
);

const appRouteFallback = {
  name: "app-route-fallback",
  configureServer(server) {
    server.middlewares.use((request, _response, next) => {
      const requestUrl = new URL(request.url ?? "/", "http://localhost");
      if (appPaths.has(requestUrl.pathname)) {
        request.url = `/${requestUrl.search}`;
      }
      next();
    });
  },
};

export default defineConfig({
  appType: "spa",
  plugins: [react(), appRouteFallback],
});
