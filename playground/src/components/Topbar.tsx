import { ACCENT_SWATCHES, RADIUS_OPTIONS } from "../catalog/registry"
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
      <div className="cat-topbar__left">
        <span>Catalogue</span>
        {crumbCategory ? (
          <>
            <span>/</span>
            <span>{crumbCategory}</span>
          </>
        ) : null}
        <span>/</span>
        <strong style={{ color: "var(--cat-text)" }}>{crumbTitle}</strong>
      </div>

      <div className="cat-topbar__controls">
        <div className="cat-seg-toggle" role="tablist" aria-label="Playground View">
          <button
            type="button"
            role="tab"
            aria-selected={view === "catalogue"}
            className={view === "catalogue" ? "is-active" : ""}
            onClick={() => onViewChange("catalogue")}
          >
            Catalogue
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "overview"}
            className={view === "overview" ? "is-active" : ""}
            onClick={() => onViewChange("overview")}
          >
            Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "preview"}
            className={view === "preview" ? "is-active" : ""}
            onClick={() => onViewChange("preview")}
          >
            Device Preview
          </button>
        </div>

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

        <select
          aria-label="Control Radius"
          className="cat-select-compact"
          value={themeConfig.radiusMd}
          onChange={(e) => onThemeChange({ radiusMd: e.target.value })}
        >
          {RADIUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Radius: {opt.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Theme Preset"
          className="cat-select-compact"
          value={themeConfig.preset}
          onChange={(e) => {
            const preset = e.target.value as "light" | "iosClassic"
            onThemeChange({
              preset,
              tint: preset === "iosClassic" ? "#007AFF" : "#0058BC",
            })
          }}
        >
          <option value="light">Preset: Modern</option>
          <option value="iosClassic">Preset: iOS Classic</option>
        </select>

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
