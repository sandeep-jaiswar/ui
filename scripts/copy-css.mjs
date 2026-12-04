import fs from "fs/promises"
import path from "path"

const root = path.resolve("./src")
const out = path.resolve("./dist")

async function copyCss(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const srcPath = path.join(dir, entry.name)
    const relPath = path.relative(root, srcPath)
    const destPath = path.join(out, relPath)

    if (entry.isDirectory()) {
      await copyCss(srcPath)
    } else if (entry.isFile() && srcPath.endsWith(".css")) {
      const relNormalized = relPath.replace(/\\/g, "/")
      if (relNormalized === "styles/global.css") continue
      await fs.mkdir(path.dirname(destPath), { recursive: true })
      await fs.copyFile(srcPath, destPath)
      process.stdout.write(`Copied ${srcPath} -> ${destPath}\n`)
    }
  }
}

async function main() {
  try {
    await fs.mkdir(out, { recursive: true })
    await copyCss(root)
    process.stdout.write("CSS copy complete\n")
  } catch (err) {
    process.stderr.write(`${err}\n`)
    process.exit(1)
  }
}

main()
