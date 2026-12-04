import path from "node:path"
import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(dirname, "src"),
      "@base-ui/react/button": path.resolve(dirname, "src/test-stubs/base-ui-button.tsx"),
      "@base-ui/react/input": path.resolve(dirname, "src/test-stubs/base-ui-input.tsx"),
      "@base-ui/react/accordion": path.resolve(dirname, "src/test-stubs/base-ui-accordion.tsx"),
    },
  },
})

