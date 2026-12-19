import { ACCENT_SWATCHES } from "../catalog/registry"
import type { PlaygroundThemeConfig } from "../catalog/types"
import { Button, ColorPicker, SegmentedControl } from "@sandeep-jaiswar/ui"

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
            <Button
              key={swatch.color}
              className={`cat-swatch ${themeConfig.tint.toLowerCase() === swatch.color.toLowerCase() ? "is-active" : ""}`}
              style={{ background: swatch.color }}
              aria-label={`Set tint ${swatch.label}`}
              onClick={() => onThemeChange({ tint: swatch.color })}
            />
          ))}
          <ColorPicker
            aria-label="Custom tint color"
            value={themeConfig.tint}
            onValueChange={(value) => onThemeChange({ tint: value })}
          />
        </div>

        <SegmentedControl
          aria-label="Color Scheme"
          value={themeConfig.colorScheme}
          onValueChange={(value) => onThemeChange({ colorScheme: value as "light" | "dark" })}
          options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]}
        />
      </div>
    </header>
  )
}
