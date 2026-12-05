import { describe, expect, it } from "vitest"
import { rewriteInternalImports } from "@/cli/utils/files"

describe("rewriteInternalImports", () => {
  it("rewrites shared utility aliases to the configured consumer path", () => {
    const source = 'import { devWarning } from "@/utils/dev-warning"'
    const result = rewriteInternalImports(source, "src/components/ui/Button.tsx", {
      componentsDir: "src/components/ui",
      hooksDir: "src/hooks",
      utilsDir: "src/utils",
      primitivesDir: "src/primitives",
    })

    expect(result).toContain('from "../../utils/dev-warning"')
  })

  it("rewrites component-local aliases to flattened copied files", () => {
    const source = 'import "@/components/Button/button.css"'
    const result = rewriteInternalImports(source, "src/components/ui/Button.tsx", {
      componentsDir: "src/components/ui",
      hooksDir: "src/hooks",
      utilsDir: "src/utils",
      primitivesDir: "src/primitives",
    })

    expect(result).toContain('import "./button.css"')
  })
})
