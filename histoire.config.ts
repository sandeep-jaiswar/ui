import path from "node:path"
import { fileURLToPath } from "node:url"
import { HstReact } from "@histoire/plugin-react"
import { defineConfig } from "histoire"

const dirname = path.dirname(fileURLToPath(import.meta.url))

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1]
const base = repositoryName ? `/${repositoryName}/` : "/"

export default defineConfig({
  plugins: [HstReact()],
  outDir: "docs",
  routerMode: "hash",
  setupFile: "/src/histoire.setup.tsx",
  tree: {
    groups: [
      { id: "Getting Started", title: "Getting Started" },
      { id: "Components", title: "Components" },
    ],
  },
  theme: {
    title: "Sandeep UI",
    logo: {
      square: "./public/logo-manager.png",
      light: "./public/logo.png",
      dark: "./public/logo.png",
    },
    logoHref: "https://github.com/sandeep-jaiswar/ui",
    favicon: "logo.png",
    defaultColorScheme: "light",
  },
  vite: {
    base,
    resolve: {
      alias: {
        "@": path.resolve(dirname, "src"),
      },
    },
  },
})

