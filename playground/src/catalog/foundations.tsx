import { Button, ThemeProvider, defaultTheme, themePresets } from "@sandeep-jaiswar/ui"
import type { CatalogEntry } from "./types"

export const foundationEntries: ReadonlyArray<CatalogEntry> = [
  {
    id: "DesignTokens",
    name: "Design Tokens",
    category: "Foundations",
    status: "core",
    description:
      "Single source of truth from src/core/theme.ts. Every token emits a --ios-* CSS custom property consumed by components.",
    importStatement: 'import { defaultTheme, darkTheme, themeToCssVariables } from "@sandeep-jaiswar/ui"',
    defaultProps: { group: "color" },
    controls: [
      { key: "group", label: "Token Category", type: "select", options: ["color", "space", "radius", "font", "size"] },
    ],
    renderPreview(p, _update, themeConfig) {
      const activeTheme = themeConfig.colorScheme === "dark" ? themePresets.dark : themePresets[themeConfig.preset]
      const group = String(p.group)
      if (group === "color") {
        const swatches = [
          ["tint", themeConfig.tint],
          ["destructive", activeTheme.color.destructive],
          ["success", activeTheme.color.success],
          ["warning", activeTheme.color.warning],
          ["background", activeTheme.color.background],
          ["surface", activeTheme.color.surface],
          ["separator", activeTheme.color.separator],
        ]
        return (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {swatches.map(([name, hex]) => (
              <div
                key={name}
                style={{
                  background: "var(--ios-color-surface)",
                  border: "1px solid var(--ios-color-separator)",
                  borderRadius: 8,
                  padding: "8px 10px",
                  minWidth: 108,
                }}
              >
                <div
                  style={{
                    height: 28,
                    borderRadius: 5,
                    background: hex,
                    border: "1px solid rgba(0,0,0,0.1)",
                    marginBottom: 6,
                  }}
                />
                <div style={{ fontSize: 12, fontWeight: 600 }}>{name}</div>
                <div style={{ fontSize: 11, color: "var(--ios-color-text-secondary)" }}>{hex}</div>
              </div>
            ))}
          </div>
        )
      }
      if (group === "space") {
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 260 }}>
            {Object.entries(defaultTheme.space).map(([k, v]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 28, fontSize: 12, fontWeight: 600 }}>{k}</span>
                <div
                  style={{
                    height: 14,
                    width: parseInt(v, 10) * 5,
                    background: "var(--ios-color-tint)",
                    borderRadius: 3,
                  }}
                />
                <span style={{ fontSize: 12, color: "var(--ios-color-text-secondary)" }}>{v}</span>
              </div>
            ))}
          </div>
        )
      }
      if (group === "radius") {
        return (
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {Object.entries(defaultTheme.radius).map(([k, v]) => (
              <div
                key={k}
                style={{
                  width: 68,
                  height: 68,
                  background: "var(--ios-color-surface)",
                  border: "2px solid var(--ios-color-tint)",
                  borderRadius: v,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                }}
              >
                <strong>{k}</strong>
                <span style={{ fontSize: 11, color: "var(--ios-color-text-secondary)" }}>{v}</span>
              </div>
            ))}
          </div>
        )
      }
      if (group === "font") {
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 6, textAlign: "left" }}>
            {[
              ["lg", defaultTheme.font.sizeLg, "600", "Section Heading"],
              ["md", defaultTheme.font.sizeMd, "500", "Body / Control"],
              ["sm", defaultTheme.font.sizeSm, "400", "Secondary / Caption"],
              ["xs", defaultTheme.font.sizeXs, "500", "Tab Label / Micro"],
            ].map(([k, s, w, t]) => (
              <div key={k} style={{ fontSize: s, fontWeight: Number(w) }}>
                {k} ({s}) — {t}
              </div>
            ))}
          </div>
        )
      }
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
          {Object.entries(defaultTheme.size).map(([k, v]) => (
            <div key={k}>
              <code>size.{k}</code>: {v}
            </div>
          ))}
        </div>
      )
    },
    renderOverview() {
      return (
        <div className="pg-swatch-row">
          {[
            defaultTheme.color.tint,
            defaultTheme.color.destructive,
            defaultTheme.color.success,
            defaultTheme.color.warning,
            defaultTheme.color.background,
          ].map((hex) => (
            <span key={hex} className="pg-swatch-chip" style={{ background: hex }} title={hex} />
          ))}
        </div>
      )
    },
    variants: [
      {
        label: "Color Tokens",
        render: () => (
          <div>
            <span className="pg-tok-swatch" style={{ background: "var(--ios-color-tint)" }} />
            <code>--ios-color-tint</code>
          </div>
        ),
      },
      {
        label: "Spacing Scale",
        render: () => <code>4px · 8px · 12px · 16px · 24px</code>,
      },
      {
        label: "Radius Scale",
        render: () => <code>4px · 6px · 10px · 14px · 999px</code>,
      },
    ],
    code: (p) =>
      `import { defaultTheme, themeToCssVariables } from "@sandeep-jaiswar/ui"\n\nconst vars = themeToCssVariables(defaultTheme)\n// Inspecting category: "${p.group}"`,
    tokens: [
      { token: "color.tint", cssVar: "--ios-color-tint", defaultValue: "#0058BC", role: "Primary interactive tint" },
      {
        token: "color.destructive",
        cssVar: "--ios-color-destructive",
        defaultValue: "#BA1A1A",
        role: "Destructive actions & badges",
      },
      {
        token: "color.success",
        cssVar: "--ios-color-success",
        defaultValue: "#15803D",
        role: "Switch active & positive state",
      },
      { token: "space.md / lg", cssVar: "--ios-space-md / lg", defaultValue: "12px / 16px", role: "Padding & gutters" },
      {
        token: "radius.md / lg",
        cssVar: "--ios-radius-md / lg",
        defaultValue: "6px / 10px",
        role: "Controls & card containers",
      },
    ],
  },
  {
    id: "ThemeProvider",
    name: "ThemeProvider",
    category: "Foundations",
    status: "core",
    description:
      "React context provider that deep-merges partial token overrides into CSS custom properties. Supports nested sub-themes, presets, and Light/Dark color schemes.",
    importStatement: 'import { ThemeProvider, createTheme } from "@sandeep-jaiswar/ui"',
    defaultProps: { preset: "Default Cobalt", radius: "6px", scheme: "inherit" },
    controls: [
      {
        key: "preset",
        label: "Subtree Accent",
        type: "select",
        options: ["Default Cobalt", "iOS Blue", "Brand Indigo", "Emerald", "Crimson"],
      },
      { key: "radius", label: "Control Radius", type: "select", options: ["4px", "6px", "10px", "999px"] },
      { key: "scheme", label: "Color Scheme", type: "select", options: ["inherit", "light", "dark"] },
    ],
    renderPreview(p, _update, themeConfig) {
      const map: Record<string, string> = {
        "Default Cobalt": "#0058BC",
        "iOS Blue": "#007AFF",
        "Brand Indigo": "#5856D6",
        Emerald: "#15803D",
        Crimson: "#BA1A1A",
      }
      const tint = map[String(p.preset)] ?? "#0058BC"
      const scheme = p.scheme === "inherit" ? themeConfig.colorScheme : (p.scheme as "light" | "dark")
      return (
        <ThemeProvider
          colorScheme={scheme}
          theme={{ color: { tint }, radius: { md: String(p.radius) } }}
          style={{
            padding: 18,
            borderRadius: 12,
            border: "1px solid var(--ios-color-separator)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            width: 280,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 600 }}>Nested Theme Preview ({scheme})</div>
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="filled">Primary</Button>
            <Button variant="bordered">Outline</Button>
          </div>
        </ThemeProvider>
      )
    },
    renderOverview() {
      return <code>{'<ThemeProvider colorScheme="dark" theme={{ color: { tint } }}>'}</code>
    },
    variants: [
      {
        label: "React ThemeProvider",
        render: () => <code>{"<ThemeProvider theme={{ color: { tint } }}>"}</code>,
      },
      {
        label: "Dark Mode Scheme",
        render: () => <code>{'<ThemeProvider colorScheme="dark">'}</code>,
      },
    ],
    code: (p) => {
      const map: Record<string, string> = {
        "Default Cobalt": "#0058BC",
        "iOS Blue": "#007AFF",
        "Brand Indigo": "#5856D6",
        Emerald: "#15803D",
        Crimson: "#BA1A1A",
      }
      const schemeProp = p.scheme === "inherit" ? "" : ` colorScheme="${p.scheme}"`
      return `<ThemeProvider${schemeProp}\n  theme={{\n    color: { tint: "${map[String(p.preset)] ?? "#0058BC"}" },\n    radius: { md: "${p.radius}" },\n  }}\n>\n  <App />\n</ThemeProvider>`
    },
    tokens: [
      { token: "color.tint", cssVar: "--ios-color-tint", defaultValue: "#0058BC", role: "Overridable per subtree" },
      { token: "radius.md", cssVar: "--ios-radius-md", defaultValue: "6px", role: "Overridable control radius" },
    ],
  },
]
