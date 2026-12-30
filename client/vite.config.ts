import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import open, { apps } from "open";
const clientRoot = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(clientRoot);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "");
  const apiPort = Number(process.env.PORT || env.PORT || 3000);
  const api = "http://127.0.0.1:" + apiPort;
  const port = Number(process.env.CLIENT_PORT || env.CLIENT_PORT || 5173);
  const browserURL = "http://localhost:" + port + "/de";
  return {
    root: clientRoot,
    envDir: root,
    plugins: [
      react(),
      {
        name: "veronika-open-browser",
        configureServer(server) {
          if (
            process.env.VV_NO_OPEN === "1" ||
            process.env.CI ||
            process.env.VV_SSR_DEV === "1"
          )
            return;
          server.httpServer?.once("listening", () => {
            // Open Chrome only after BOTH Vite and Express are ready.
            void (async () => {
              for (let attempt = 0; attempt < 120; attempt++) {
                try {
                  const response = await fetch(api + "/health", {
                    signal: AbortSignal.timeout(1000),
                  });
                  if (response.ok) {
                    try {
                      await open(browserURL, { app: { name: apps.chrome } });
                    } catch {
                      try {
                        await open(browserURL);
                      } catch {
                        console.info("Open manually: " + browserURL);
                      }
                    }
                    return;
                  }
                } catch {
                  /* backend still starting */
                }
                await new Promise((resolve) => setTimeout(resolve, 750));
              }
              console.warn(
                "Backend not ready; open " +
                  browserURL +
                  " after fixing server startup.",
              );
            })();
          });
        },
      },
    ],
    server: {
      host: "localhost",
      port,
      strictPort: true,
      fs: {
        allow: [
          clientRoot,
          path.join(root, "shared"),
          path.join(root, "node_modules"),
        ],
      },
      proxy: Object.fromEntries(
        ["/api", "/media", "/health", "/robots.txt", "/sitemap.xml"].map(
          (prefix) => [prefix, { target: api, changeOrigin: false }],
        ),
      ),
    },
    build: {
      target: "es2022",
      sourcemap: false,
      outDir: path.join(root, "dist/client"),
      emptyOutDir: true,
    },
  };
});
