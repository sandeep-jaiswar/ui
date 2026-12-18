import { describe, expect, it } from "vitest"
import { createTheme, darkTheme, defaultTheme, iosClassicTheme, themeToCssVariables } from "./theme"

describe("createTheme", () => {
  it("returns the defaults when no overrides are given", () => {
    expect(createTheme()).toEqual(defaultTheme)
  })

  it("deep-merges overrides without mutating the defaults", () => {
    const theme = createTheme({ color: { tint: "#ff2d55" } })
    expect(theme.color.tint).toBe("#ff2d55")
    expect(theme.color.destructive).toBe(defaultTheme.color.destructive)
    expect(defaultTheme.color.tint).toBe("#0058BC")
  })

  it("supports a custom base theme such as darkTheme or iosClassicTheme", () => {
    const dark = createTheme({ color: { tint: "#60A5FA" } }, darkTheme)
    expect(dark.color.background).toBe("#10131B")
    expect(dark.color.tint).toBe("#60A5FA")
    expect(iosClassicTheme.color.tint).toBe("#007aff")
  })
})

describe("themeToCssVariables", () => {
  it("flattens nested tokens into kebab-cased custom properties", () => {
    const vars = themeToCssVariables(defaultTheme)
    expect(vars["--ios-color-tint"]).toBe("#0058BC")
    expect(vars["--ios-color-text-secondary"]).toBe("#414755")
    expect(vars["--ios-size-touch-target"]).toBe("44px")
    expect(vars["--ios-motion-duration-fast"]).toBe("120ms")
  })

  it("only emits what it is given, so partial themes produce partial variables", () => {
    expect(themeToCssVariables({ color: { tint: "red" } })).toEqual({ "--ios-color-tint": "red" })
  })

  it("supports a custom prefix", () => {
    expect(themeToCssVariables({ color: { tint: "red" } }, "acme")).toEqual({ "--acme-color-tint": "red" })
  })
})
