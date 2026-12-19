import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// * Served from https://sandeep-jaiswar.github.io/ui/
export default defineConfig({
  base: "/ui/",
  plugins: [react()],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      // * Run against the library source so edits hot-reload without a rebuild.
      "@sandeep-jaiswar/ui/styles.css": fileURLToPath(new URL("../dist/styles.css", import.meta.url)),
      "@sandeep-jaiswar/ui": fileURLToPath(new URL("../src/index.ts", import.meta.url)),
    },
  },
})
