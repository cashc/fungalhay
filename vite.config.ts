import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Custom domain (fungalhay.com) serves from the root, so base stays "/".
export default defineConfig({
  plugins: [react()],
  base: "/",
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3's Sass still uses @import and older color functions; hide those warnings.
        quietDeps: true,
        silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
      },
    },
  },
});
