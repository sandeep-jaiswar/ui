import fs from "fs"
import path from "path"
import readline from "readline"
import { fileURLToPath } from "url"
import { write, writeWarning } from "@/cli/utils/logger"

const CONFIG_FILE = "ui.config.json"

export interface UIConfig {
  componentsDir: string
  hooksDir: string
  utilsDir: string
  tokensPath: string
  primitivesDir: string
  typescript: boolean
}

const defaults: UIConfig = {
  componentsDir: "src/components/ui",
  hooksDir: "src/hooks",
  utilsDir: "src/utils",
  primitivesDir: "src/primitives",
  tokensPath: "src/styles/ui-tokens.css",
  typescript: true,
}

function prompt(question: string, fallback: string): Promise<string> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  return new Promise((resolve) => {
    rl.question(`${question} (${fallback}): `, (answer) => {
      rl.close()
      resolve(answer.trim() || fallback)
    })
  })
}

export async function init() {
  write("\n  🎨  @sandeep-jaiswar/ui — Initialize\n")

  if (fs.existsSync(CONFIG_FILE)) {
    write(`  ✅  ${CONFIG_FILE} already exists. Skipping init.\n`)
    return
  }

  write("  Configure your project (press Enter to accept defaults):\n")

  const componentsDir = await prompt("  Components directory", defaults.componentsDir)
  const hooksDir = await prompt("  Hooks directory", defaults.hooksDir)
  const utilsDir = await prompt("  Utils directory", defaults.utilsDir)
  const primitivesDir = await prompt("  Primitives directory", defaults.primitivesDir)
  const tokensPath = await prompt("  Tokens CSS path", defaults.tokensPath)

  const config: UIConfig = {
    componentsDir,
    hooksDir,
    utilsDir,
    primitivesDir,
    tokensPath,
    typescript: true,
  }
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2) + "\n")
  write(`\n  ✅  Created ${CONFIG_FILE}`)
  const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
  const tokensSrc = path.join(packageRoot, "src/tokens/tokens.css")
  if (fs.existsSync(tokensSrc)) {
    fs.mkdirSync(path.dirname(tokensPath), { recursive: true })
    fs.copyFileSync(tokensSrc, tokensPath)
    write(`  ✅  Copied tokens.css → ${tokensPath}`)
  } else {
    writeWarning(`  ⚠️   Could not find tokens.css at ${tokensSrc}. Copy it manually.`)
  }
  const cnSrc = path.join(packageRoot, "src/utils/cn.ts")
  if (fs.existsSync(cnSrc)) {
    fs.mkdirSync(utilsDir, { recursive: true })
    fs.copyFileSync(cnSrc, path.join(utilsDir, "cn.ts"))
    write(`  ✅  Copied cn.ts → ${utilsDir}/cn.ts`)
  }

  write(`
  Next steps:
    1. Import tokens in your root CSS:
       @import "${tokensPath}";

    2. Set data-theme on <html> for dark mode:
       <html data-theme="dark">

    3. Add components:
       npx @sandeep-jaiswar/ui add button
  `)
}
