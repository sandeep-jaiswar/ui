import { write } from "@/cli/utils/logger"
import { loadRegistry } from "@/cli/utils/registry"

export async function list() {
  const registry = await loadRegistry()

  write("\n  📋  @sandeep-jaiswar/ui — Available components\n")
  const byCategory = new Map<string, typeof registry.components>()
  for (const comp of registry.components) {
    const cat = comp.category ?? "other"
    if (!byCategory.has(cat)) byCategory.set(cat, [])
    byCategory.get(cat)!.push(comp)
  }

  for (const [category, components] of byCategory.entries()) {
    write(`  ${capitalize(category)}`)
    for (const comp of components) {
      const deps = comp.registryDependencies?.length ? ` (deps: ${comp.registryDependencies.join(", ")})` : ""
      write(`    • ${comp.name.padEnd(22)} ${comp.description}${deps}`)
    }
    write()
  }

  write("  Hooks")
  for (const hook of registry.hooks ?? []) {
    write(`    • ${hook.name.padEnd(22)} ${hook.description}`)
  }

  write()
  write("  Usage:")
  write("    npx @sandeep-jaiswar/ui add <component>")
  write("    npx @sandeep-jaiswar/ui add button dialog card\n")
}

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
