
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },

  tanstackStart: {
    srcDirectory: "src/components",

    start: {
      entry: "start",
    },

    router: {
      entry: "router",
      routesDirectory: "hooks/lib/roots",
      generatedRouteTree: "routeTree.gen.ts",
    },

    server: {
      entry: "server",
    },
  },
});
