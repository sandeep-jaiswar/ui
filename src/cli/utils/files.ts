import fs from "fs"
import path from "path"
import { write } from "@/cli/utils/logger"

type ImportRoots = {
  componentsDir: string
  hooksDir: string
  utilsDir: string
  primitivesDir: string
}

/**
 * Copies a file from src to dest, creating parent directories if needed.
 * Skips if dest already exists (add --force flag to override).
 */
export function copyFiles(srcPath: string, destPath: string, force = false, contents?: string): void {
  const destDir = path.dirname(destPath)
  fs.mkdirSync(destDir, { recursive: true })

  if (!force && fs.existsSync(destPath)) {
    write(`  ⏭️   Skipped (already exists): ${destPath}`)
    return
  }

  if (contents === undefined) {
    fs.copyFileSync(srcPath, destPath)
  } else {
    fs.writeFileSync(destPath, contents)
  }
}

/**
 * Rewrites library aliases to paths that work in a copied consumer project.
 * The CLI flattens each registry item into its configured destination, so the
 * imported file is resolved by basename under the matching destination root.
 */
export function rewriteInternalImports(source: string, fromFile: string, roots: ImportRoots): string {
  const destinations: Record<string, string> = {
    components: roots.componentsDir,
    hooks: roots.hooksDir,
    utils: roots.utilsDir,
    primitives: roots.primitivesDir,
  }

  return source.replace(/(["'])@\/(components|hooks|utils|primitives)\/([^"']+)\1/g, (match, quote, kind, importedPath) => {
    const destinationRoot = destinations[kind]
    const target = path.join(destinationRoot, path.basename(importedPath))
    let relative = path.relative(path.dirname(fromFile), target).split(path.sep).join("/")
    if (!relative.startsWith(".")) relative = `./${relative}`
    return `${quote}${relative}${quote}`
  })
}
