import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import { type UIConfig } from "@/cli/commands/init"
import { copyFiles, rewriteInternalImports } from "@/cli/utils/files"
import { write, writeError } from "@/cli/utils/logger"
import { loadRegistry, resolveComponentDeps } from "@/cli/utils/registry"

const CONFIG_FILE = "ui.config.json"

function loadConfig(): UIConfig {
  if (!fs.existsSync(CONFIG_FILE)) {
    writeError(`\n  ❌  ${CONFIG_FILE} not found. Run \`npx @sandeep-jaiswar/ui init\` first.\n`)
    process.exit(1)
  }
  return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8")) as UIConfig
}

export async function add(componentNames: string[]) {
  write("\n  📦  @sandeep-jaiswar/ui — Add components\n")

  const config = loadConfig()
  const registry = await loadRegistry()
  const allItems = new Map<string, { files: string[]; type: string }>()

  for (const name of componentNames) {
    const resolved = resolveComponentDeps(name, registry)
    if (!resolved) {
      writeError(
        `  ❌  Component "${name}" not found. Run \`npx @sandeep-jaiswar/ui list\` to see available components.`
      )
      process.exit(1)
    }
    for (const [key, val] of resolved.entries()) {
      allItems.set(key, val)
    }
  }
  const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
  const srcRoot = packageRoot
  let copied = 0

  for (const [name, { files, type }] of allItems.entries()) {
    const destDir = getDestDir(type, config)

    for (const file of files) {
      const srcPath = path.join(srcRoot, file)
      const destPath = path.join(destDir, path.basename(file))

      if (!fs.existsSync(srcPath)) {
        writeError(`  ❌  Source file not found: ${srcPath}`)
        process.exit(1)
      }

      const source = fs.readFileSync(srcPath, "utf-8")
      const rewritten = rewriteInternalImports(source, destPath, config)
      copyFiles(srcPath, destPath, false, rewritten)
      copied++
    }

    write(`  ✅  ${type}/${name}`)
  }

  write(`\n  🎉  Added ${allItems.size} item(s), ${copied} file(s) copied.\n`)
  write(
    "  Remember to import the component's CSS in your stylesheet, or use a CSS bundler that handles CSS imports.\n"
  )
}

function getDestDir(type: string, config: UIConfig): string {
  switch (type) {
    case "component":
      return config.componentsDir
    case "hook":
      return config.hooksDir
    case "utility":
      return config.utilsDir
    case "primitive":
      return config.primitivesDir
    default:
      return config.componentsDir
  }
}
