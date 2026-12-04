import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

export interface RegistryItem {
  name: string
  description: string
  files: string[]
  registryDependencies?: string[]
  category?: string
  cssVariables?: string[]
}

export interface Registry {
  version: string
  components: RegistryItem[]
  hooks: RegistryItem[]
  utilities: RegistryItem[]
  primitives: RegistryItem[]
  tokens: { file: string; description: string }
}

export type RegistryComponent = RegistryItem

let _registry: Registry | null = null

type RegistryEntry = { item: RegistryItem; type: string }

function getRegistryEntries(registry: Registry): RegistryEntry[] {
  return [
    ...registry.components.map((item) => ({ item, type: "component" })),
    ...registry.hooks.map((item) => ({ item, type: "hook" })),
    ...(registry.utilities ?? []).map((item) => ({ item, type: "utility" })),
    ...(registry.primitives ?? []).map((item) => ({ item, type: "primitive" })),
  ]
}

export async function loadRegistry(): Promise<Registry> {
  if (_registry) return _registry

  // Try local registry.json first (dev mode or after publish)
  const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
  const localPath = path.join(packageRoot, "registry/registry.json")
  if (fs.existsSync(localPath)) {
    _registry = JSON.parse(fs.readFileSync(localPath, "utf-8")) as Registry
    return _registry
  }

  throw new Error(`Registry not found. Searched at: ${localPath}. Make sure you are running this CLI from the @sandeep-jaiswar/ui package.`)
}

type ResolvedItem = { files: string[]; type: string }

/**
 * Recursively resolves a component and all its registry dependencies.
 * Returns a map of name → { files, type } for all items that need to be copied.
 */
export function resolveComponentDeps(
  name: string,
  registry: Registry,
  visited = new Set<string>(),
  entries = getRegistryEntries(registry)
): Map<string, ResolvedItem> | null {
  if (visited.has(name)) return new Map()
  visited.add(name)

  const result = new Map<string, ResolvedItem>()

  const found = entries.find(({ item }) => item.name === name)

  if (!found) return null

  result.set(name, { files: found.item.files, type: found.type })

  // Recursively resolve dependencies
  for (const dep of found.item.registryDependencies ?? []) {
    const depResolved = resolveComponentDeps(dep, registry, visited, entries)
    if (!depResolved) {
      throw new Error(`Failed to resolve dependency "${dep}" for component "${name}". The dependency may not exist in the registry.`)
    }
    for (const [k, v] of depResolved.entries()) {
      if (!result.has(k)) result.set(k, v)
    }
  }

  return result
}
