import fs from "node:fs"
import path from "node:path"

const sourceRoot = path.resolve("src/components")

function findObjectEnd(source, start) {
  let depth = 0
  let quote = null
  let escaped = false

  for (let index = start; index < source.length; index += 1) {
    const character = source[index]

    if (quote) {
      if (escaped) escaped = false
      else if (character === "\\") escaped = true
      else if (character === quote) quote = null
      continue
    }

    if (character === '"' || character === "'" || character === "`") {
      quote = character
      continue
    }

    if (character === "{") depth += 1
    if (character === "}") {
      depth -= 1
      if (depth === 0) return index + 1
    }
  }

  throw new Error(`Could not find metadata object end in ${source}`)
}

function convertDefinitions(source, fileName) {
  const component = source.match(/component:\s*(\w+)/)?.[1] ?? source.match(/Meta<typeof\s+(\w+)>/)?.[1]
  if (!component) throw new Error(`Could not find component in ${fileName}`)

  const metaStart = source.indexOf("const meta")
  const objectStart = source.indexOf("{", metaStart)
  const objectEnd = findObjectEnd(source, objectStart)
  const exportEnd = source.indexOf("type Story", objectEnd)
  const bodyStart = exportEnd === -1 ? objectEnd : exportEnd
  const body = source.slice(bodyStart).replace(/^type Story[^\n]*\n\n?/m, "")
  const imports = source
    .split(/\r?\n/)
    .filter((line) => line.startsWith("import ") && !line.includes("histoire/story-types"))
    .join("\n")

  return `${imports}\n\nconst storyMeta = { component: ${component} }\ntype Story = {\n  args?: Partial<React.ComponentProps<typeof ${component}>>\n  name?: string\n  parameters?: Record<string, unknown>\n  render?: (args: React.ComponentProps<typeof ${component}>) => React.ReactNode\n}\n\n${body.trim()}`
}

function merge(wrapperPath, definitionsPath) {
  const wrapper = fs.readFileSync(wrapperPath, "utf8")
  const definitions = convertDefinitions(fs.readFileSync(definitionsPath, "utf8"), definitionsPath)
  const wrapperImports = wrapper
    .split(/\r?\n/)
    .filter((line) => line.startsWith("import ") && !line.includes(".stories"))
    .join("\n")
  const wrapperBody = wrapper.slice(wrapper.indexOf("export default function"))
    .replaceAll("renderStory(meta,", "renderStory(storyMeta,")

  const merged = `${wrapperImports}\nimport type React from "react"\nimport ReactRuntime from "react"\nimport { renderStory } from "@/histoire/render-story"\n\n${definitions.replace(/^import type React from "react"\n?/, "").replace(/^import React from "react"\n?/, "")}\n\n${wrapperBody}`
    .replace("import ReactRuntime from \"react\"", "")
  fs.writeFileSync(wrapperPath, `${merged.trim()}\n`)
}

for (const componentDirectory of fs.readdirSync(sourceRoot, { withFileTypes: true })) {
  if (!componentDirectory.isDirectory()) continue
  const directory = path.join(sourceRoot, componentDirectory.name)
  for (const definitions of fs.readdirSync(directory).filter((file) => file.endsWith(".stories.tsx"))) {
    const baseName = definitions.slice(0, -".stories.tsx".length)
    const wrapper = `${baseName}.story.tsx`
    if (!fs.existsSync(path.join(directory, wrapper))) continue
    merge(path.join(directory, wrapper), path.join(directory, definitions))
    fs.unlinkSync(path.join(directory, definitions))
  }
}
