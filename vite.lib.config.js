import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/crisp-mermaid-theme.js"),
      formats: ["es"],
      fileName: "crisp-mermaid",
    },
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      external: ["mermaid"],
    },
  },
});
