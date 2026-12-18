import { useState } from "react"
import { ThemeProvider } from "@sandeep-jaiswar/ui"
import type { CatalogEntry, PlaygroundThemeConfig, PropValues } from "../catalog/types"
import { PropsInspector } from "./PropsInspector"

interface CatalogueStageProps {
  entry: CatalogEntry
  propsState: PropValues
  onPropChange: (key: string, value: string | number | boolean) => void
  onResetProps: () => void
  themeConfig: PlaygroundThemeConfig
}

export function CatalogueStage({ entry, propsState, onPropChange, onResetProps, themeConfig }: CatalogueStageProps) {
  const [docTab, setDocTab] = useState<"code" | "tokens">("code")
  const [copied, setCopied] = useState<string | null>(null)

  const jsxCode = entry.code(propsState)

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard?.writeText(text)
      setCopied(key)
      window.setTimeout(() => setCopied(null), 1500)
    } catch {
      setCopied(null)
    }
  }

  const themeOverride = {
    color: {
      tint: themeConfig.tint,
      navBarText: themeConfig.tint,
      focusRing: themeConfig.tint,
    },
    radius: {
      md: themeConfig.radiusMd,
    },
  }

  return (
    <div className="cat-content">
      <div className="cat-comp-header">
        <div>
          <div className="cat-comp-title-row">
            <h2 className="cat-comp-title">{entry.name}</h2>
            <span className="cat-comp-cat-tag">{entry.category}</span>
          </div>
          <p className="cat-comp-desc">{entry.description}</p>
        </div>
        <button
          type="button"
          className="cat-import-pill"
          title="Click to copy import"
          onClick={() => copyText("import", entry.importStatement)}
        >
          <code>{copied === "import" ? "Copied import!" : entry.importStatement}</code>
        </button>
      </div>

      <section className="cat-stage-grid">
        <ThemeProvider
          colorScheme={themeConfig.colorScheme}
          preset={themeConfig.colorScheme === "dark" ? "dark" : themeConfig.preset}
          theme={themeOverride}
          className="cat-stage-canvas"
        >
          {entry.renderPreview(propsState, onPropChange, themeConfig)}
        </ThemeProvider>
        <PropsInspector controls={entry.controls} values={propsState} onChange={onPropChange} onReset={onResetProps} />
      </section>

      <section className="cat-section-card">
        <div className="cat-section-head">
          <h2>Variants &amp; States</h2>
          <span className="cat-muted-meta">
            {entry.variants.length} variant{entry.variants.length === 1 ? "" : "s"}
          </span>
        </div>
        <ThemeProvider
          colorScheme={themeConfig.colorScheme}
          preset={themeConfig.colorScheme === "dark" ? "dark" : themeConfig.preset}
          theme={themeOverride}
          className="cat-variant-grid"
        >
          {entry.variants.map((variant) => (
            <div key={variant.label} className="cat-variant-cell">
              <span className="cat-variant-label">{variant.label}</span>
              <div>{variant.render()}</div>
            </div>
          ))}
        </ThemeProvider>
      </section>

      <section className="cat-section-card">
        <div className="cat-section-head">
          <h2>Developer Usage &amp; UX Design Tokens</h2>
          <div className="cat-head-actions">
            {docTab === "code" ? (
              <button type="button" className="cat-copy-btn" onClick={() => copyText("jsx", jsxCode)}>
                {copied === "jsx" ? "Copied" : "Copy JSX"}
              </button>
            ) : null}
            <div className="cat-seg-toggle">
              <button type="button" className={docTab === "code" ? "is-active" : ""} onClick={() => setDocTab("code")}>
                JSX Code
              </button>
              <button
                type="button"
                className={docTab === "tokens" ? "is-active" : ""}
                onClick={() => setDocTab("tokens")}
              >
                Design Tokens
              </button>
            </div>
          </div>
        </div>

        {docTab === "code" ? (
          <pre className="cat-code-body">
            <code>{jsxCode}</code>
          </pre>
        ) : (
          <table className="cat-token-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>CSS Variable</th>
                <th>Default</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {entry.tokens.map((tok) => (
                <tr key={tok.token}>
                  <td>
                    <code>{tok.token}</code>
                  </td>
                  <td>
                    <code>{tok.cssVar}</code>
                  </td>
                  <td>
                    <code>{tok.defaultValue}</code>
                  </td>
                  <td>{tok.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}
