import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  ssr: {
    // gnome-ui ships extensionless relative imports in dist/ (valid for bundlers,
    // not for Node's native ESM resolver), so it must be bundled for SSR.
    noExternal: ["gnome-ui"],
  },
});
