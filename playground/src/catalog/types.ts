import type { ReactNode } from "react"
import type { ColorScheme, ThemePresetName } from "@sandeep-jaiswar/ui"

export type CatalogCategory = "Foundations" | "Actions" | "Inputs & Forms" | "Navigation & Data" | "Feedback & Overlays"

export type ComponentStatus = "core" | "built" | "improved" | "new"

export type PropControlType = "select" | "text" | "boolean" | "number" | "range" | "color"

export interface PropControl {
  key: string
  label: string
  type: PropControlType
  options?: ReadonlyArray<string>
  min?: number
  max?: number
  step?: number
}

export interface VariantSpec {
  label: string
  render: () => ReactNode
}

export interface TokenSpec {
  token: string
  cssVar: string
  defaultValue: string
  role: string
}

export interface PlaygroundThemeConfig {
  colorScheme: ColorScheme
  preset: Exclude<ThemePresetName, "dark">
  tint: string
  radiusMd: string
}

export type PropValues = Record<string, string | number | boolean>

export interface CatalogEntry {
  id: string
  name: string
  category: CatalogCategory
  status: ComponentStatus
  description: string
  importStatement: string
  defaultProps: PropValues
  controls: ReadonlyArray<PropControl>
  renderPreview: (
    props: PropValues,
    updateProp: (key: string, value: string | number | boolean) => void,
    themeConfig: PlaygroundThemeConfig,
  ) => ReactNode
  renderOverview: () => ReactNode
  variants: ReadonlyArray<VariantSpec>
  code: (props: PropValues) => string
  tokens: ReadonlyArray<TokenSpec>
}
