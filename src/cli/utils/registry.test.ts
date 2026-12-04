import { describe, expect, it } from "vitest"
import { resolveComponentDeps, type Registry } from "@/cli/utils/registry"

const registry: Registry = {
  version: "1",
  components: [
    { name: "dialog", description: "", files: ["dialog.tsx"], registryDependencies: ["portal", "cn"] },
  ],
  hooks: [],
  utilities: [{ name: "cn", description: "", files: ["cn.ts"] }],
  primitives: [{ name: "portal", description: "", files: ["portal.tsx"] }],
  tokens: { file: "tokens.css", description: "" },
}

describe("resolveComponentDeps", () => {
  it("resolves transitive dependencies in dependency order", () => {
    expect([...resolveComponentDeps("dialog", registry)!.keys()]).toEqual(["dialog", "portal", "cn"])
  })

  it("returns null for unknown registry items", () => {
    expect(resolveComponentDeps("missing", registry)).toBeNull()
  })

  it("handles cyclic dependencies without recursing forever", () => {
    const cyclic: Registry = {
      ...registry,
      components: [{ name: "dialog", description: "", files: ["dialog.tsx"], registryDependencies: ["cycle"] }],
      utilities: [{ name: "cycle", description: "", files: ["cycle.ts"], registryDependencies: ["dialog"] }],
    }

    expect([...resolveComponentDeps("dialog", cyclic)!.keys()]).toEqual(["dialog", "cycle"])
  })
})
