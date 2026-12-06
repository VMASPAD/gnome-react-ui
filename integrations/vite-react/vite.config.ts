import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Tailwind v4 needs no tailwind.config.js: the plugin reads src/index.css.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
