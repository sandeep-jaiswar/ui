import { ACCENT_SWATCHES } from "../catalog/registry"
import type { PlaygroundThemeConfig } from "../catalog/types"

export type PlaygroundView = "catalogue" | "overview" | "preview"

interface TopbarProps {
  view: PlaygroundView
  onViewChange: (view: PlaygroundView) => void
  crumbCategory?: string
  crumbTitle: string
  themeConfig: PlaygroundThemeConfig
  onThemeChange: (patch: Partial<PlaygroundThemeConfig>) => void
}

export function Topbar({ view, onViewChange, crumbCategory, crumbTitle, themeConfig, onThemeChange }: TopbarProps) {
  return (
    <header className="cat-topbar">
      <div className="cat-topbar-left">
        <span>Components</span>
        {crumbCategory ? (
          <>
            <span>/</span>
            <span>{crumbCategory}</span>
          </>
        ) : null}
        <span>/</span>
        <strong style={{ color: "var(--cat-text)" }}>{crumbTitle}</strong>
      </div>

      <div className="cat-topbar-controls">
        <div className="cat-swatch-group" title="Accent Tint Token">
          {ACCENT_SWATCHES.map((swatch) => (
            <button
              key={swatch.color}
              type="button"
              className={`cat-swatch ${themeConfig.tint.toLowerCase() === swatch.color.toLowerCase() ? "is-active" : ""}`}
              style={{ background: swatch.color }}
              aria-label={`Set tint ${swatch.label}`}
              onClick={() => onThemeChange({ tint: swatch.color })}
            />
          ))}
          <input
            type="color"
            aria-label="Custom tint color"
            className="cat-color-input"
            value={themeConfig.tint}
            onChange={(e) => onThemeChange({ tint: e.target.value })}
          />
        </div>

        <div className="cat-seg-toggle" role="group" aria-label="Color Scheme">
          <button
            type="button"
            className={themeConfig.colorScheme === "light" ? "is-active" : ""}
            onClick={() => onThemeChange({ colorScheme: "light" })}
          >
            Light
          </button>
          <button
            type="button"
            className={themeConfig.colorScheme === "dark" ? "is-active" : ""}
            onClick={() => onThemeChange({ colorScheme: "dark" })}
          >
            Dark
          </button>
        </div>
      </div>
    </header>
  )
}
