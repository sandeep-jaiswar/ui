/** *
 * Post-build steps, run after tsup:
 *   0. prepend "use client" to the JS entries. tsup drops module directives when
 *      bundling, and the Next.js App Router needs it for hooks and portals.
 *   1. emit dist/styles.css:
 *   1. design tokens, generated from src/core/theme.ts so there is one source of truth
 *   2. src/styles/base.css
 *   3. every component stylesheet under src/components, in path order
 *
 * Zero runtime cost for consumers: they import one file and override CSS variables.
 */
import { build } from "esbuild"
import { mkdtemp, readFile, readdir, writeFile, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = path.resolve(import.meta.dirname, "..")
const srcDir = path.join(root, "src")
const outDir = path.join(root, "dist")
const outFile = path.join(outDir, "styles.css")

async function loadThemeModule() {
  const tempDir = await mkdtemp(path.join(tmpdir(), "theme-provider-"))
  const outfile = path.join(tempDir, "theme.mjs")
  try {
    await build({
      entryPoints: [path.join(srcDir, "core/theme.ts")],
      bundle: true,
      format: "esm",
      platform: "node",
      outfile,
      logLevel: "silent",
    })
    return await import(pathToFileURL(outfile).href)
  } finally {
    await rm(tempDir, { recursive: true, force: true })
  }
}

/** * Walks a directory and returns every .css file path, sorted for deterministic output. */
async function collectCss(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await collectCss(full)))
    else if (entry.name.endsWith(".css")) files.push(full)
  }
  return files.sort()
}

function renderTokens(variables, selector = ":root,\n.theme-provider") {
  const lines = Object.entries(variables).map(([name, value]) => `  ${name}: ${value};`)
  return `${selector} {\n${lines.join("\n")}\n}\n`
}

const CLIENT_DIRECTIVE = '"use client";\n'

async function addClientDirective(file) {
  const source = await readFile(file, "utf8")
  if (!source.startsWith(CLIENT_DIRECTIVE)) await writeFile(file, CLIENT_DIRECTIVE + source)
}

async function main() {
  await Promise.all(["index.js", "index.cjs"].map((name) => addClientDirective(path.join(outDir, name))))

  const { defaultTheme, darkTheme, themeToCssVariables } = await loadThemeModule()
  const tokens = [
    renderTokens(themeToCssVariables(defaultTheme), ":root,\n.theme-provider"),
    renderTokens(
      themeToCssVariables(darkTheme),
      '[data-color-scheme="dark"],\n.theme-provider[data-color-scheme="dark"]',
    ),
  ].join("\n")

  const base = await readFile(path.join(srcDir, "styles/base.css"), "utf8")
  const componentFiles = await collectCss(path.join(srcDir, "components"))
  const components = await Promise.all(
    componentFiles.map(async (file) => `/* * ${path.relative(srcDir, file)} */\n${await readFile(file, "utf8")}`),
  )

  const banner = "/* * @sandeep-jaiswar/ui styles. Override tokens with CSS variables or the ThemeProvider. */\n"
  await writeFile(outFile, [banner, tokens, base, ...components].join("\n"))
  process.stdout.write(`Wrote ${path.relative(root, outFile)} (${componentFiles.length} component stylesheets)\n`)
}

main().catch((error) => {
  process.stderr.write(`${error?.stack ?? error}\n`)
  process.exit(1)
})
