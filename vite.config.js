import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative paths so the built site works from any folder or sub-path.
  base: "./",
  // The compressed photos and videos are served as-is from here.
  publicDir: "assets/web",
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // Keep the 3D engine in its own file so the page shows before it loads.
        manualChunks(id) {
          if (id.includes("node_modules/three") || id.includes("@react-three")) return "three";
        },
      },
    },
  },
});
