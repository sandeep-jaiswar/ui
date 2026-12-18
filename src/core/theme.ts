/**
 * Design tokens for the @sandeep-jaiswar/ui design system.
 *
 * This file is the single source of truth. `scripts/postbuild.mjs` bundles it
 * and emits every value as a CSS custom property (`--ios-color-tint`, ...),
 * so the stylesheet and the React theme can never drift apart.
 */

export const defaultTheme = {
  color: {
    tint: "#0058BC",
    tintPressed: "#0070EB",
    onTint: "#FFFFFF",
    destructive: "#BA1A1A",
    destructiveSubtle: "#FFF5F5",
    success: "#15803D",
    warning: "#B45309",
    background: "#F1F3FE",
    surface: "#FFFFFF",
    surfaceMuted: "#ECEDF9",
    text: "#181C23",
    textSecondary: "#414755",
    textPlaceholder: "#717786",
    separator: "#C1C6D7",
    fill: "#E6E8F3",
    fillStrong: "#C1C6D7",
    navBar: "#F1F3FE",
    navBarText: "#0058BC",
    tabBar: "#F1F3FE",
    tabBarInactive: "#414755",
    overlay: "rgba(16, 19, 27, 0.45)",
    focusRing: "#0058BC",
    hudBackground: "rgba(24, 28, 35, 0.9)",
    hudText: "#FFFFFF",
    bannerBackground: "#181C23",
    bannerText: "#FFFFFF",
    bannerSubtext: "#C1C6D7",
  },
  font: {
    family: '"Instrument Sans", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif',
    mono: '"Source Code Pro", ui-monospace, SFMono-Regular, Menlo, monospace',
    sizeXs: "11px",
    sizeSm: "13px",
    sizeMd: "17px",
    sizeLg: "20px",
    weightRegular: "400",
    weightMedium: "500",
    weightSemibold: "600",
    weightBold: "700",
  },
  space: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
  },
  radius: {
    sm: "4px",
    md: "6px",
    lg: "10px",
    xl: "14px",
    pill: "999px",
  },
  shadow: {
    sm: "0 1px 2px rgba(16, 19, 27, 0.12)",
    md: "0 8px 24px rgba(16, 19, 27, 0.18)",
  },
  size: {
    navBar: "44px",
    tabBar: "49px",
    toolbar: "44px",
    cellMinHeight: "44px",
    switchWidth: "51px",
    switchHeight: "31px",
    touchTarget: "44px",
    iconBadge: "28px",
  },
  motion: {
    durationFast: "120ms",
    durationBase: "250ms",
    easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  },
} as const

/** Widens literal token values to `string` so consumers can override them. */
export type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> }

export type Theme = Widen<typeof defaultTheme>

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends string ? string : DeepPartial<T[K]>
}

export type ColorScheme = "light" | "dark"

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

/**
 * Returns a new theme with `overrides` deep-merged over `base` (defaults to `defaultTheme`).
 * Inputs are never mutated.
 */
export function createTheme(overrides: DeepPartial<Theme> = {}, base: Theme = defaultTheme): Theme {
  return mergeDeep(base, overrides) as Theme
}

/** Built-in dark color scheme preset. */
export const darkTheme: Theme = createTheme({
  color: {
    tint: "#4D9BFF",
    tintPressed: "#2B7DE9",
    onTint: "#FFFFFF",
    destructive: "#F87171",
    destructiveSubtle: "rgba(186, 26, 26, 0.2)",
    success: "#4ADE80",
    warning: "#FBBF24",
    background: "#10131B",
    surface: "#181C23",
    surfaceMuted: "#1C2028",
    text: "#E0E2ED",
    textSecondary: "#C1C6D7",
    textPlaceholder: "#8A91A2",
    separator: "#38383A",
    fill: "#2C2C2E",
    fillStrong: "#3A3A3C",
    navBar: "#1C1C1E",
    navBarText: "#4D9BFF",
    tabBar: "#1C1C1E",
    tabBarInactive: "#9CA3AF",
    overlay: "rgba(0, 0, 0, 0.65)",
    focusRing: "#4D9BFF",
    hudBackground: "rgba(28, 32, 40, 0.94)",
    hudText: "#FFFFFF",
    bannerBackground: "#1C2028",
    bannerText: "#E0E2ED",
    bannerSubtext: "#C1C6D7",
  },
  shadow: {
    sm: "0 1px 3px rgba(0, 0, 0, 0.35)",
    md: "0 8px 24px rgba(0, 0, 0, 0.5)",
  },
})

/** Classic iOS 8 (iPhone 6 era) palette preset for consumers who prefer the original colors. */
export const iosClassicTheme: Theme = createTheme({
  color: {
    tint: "#007aff",
    tintPressed: "#0062cc",
    onTint: "#ffffff",
    destructive: "#ff3b30",
    destructiveSubtle: "#fff5f5",
    success: "#4cd964",
    warning: "#ffcc00",
    background: "#efeff4",
    surface: "#ffffff",
    surfaceMuted: "#f7f7f7",
    text: "#000000",
    textSecondary: "#8e8e93",
    textPlaceholder: "#c7c7cc",
    separator: "#c8c7cc",
    fill: "#e5e5ea",
    fillStrong: "#d1d1d6",
    navBar: "#f7f7f7",
    navBarText: "#007aff",
    tabBar: "#f7f7f7",
    tabBarInactive: "#8e8e93",
    overlay: "rgba(0, 0, 0, 0.4)",
    focusRing: "#007aff",
  },
  font: {
    family: '-apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif',
  },
})

export const themePresets = {
  light: defaultTheme,
  dark: darkTheme,
  iosClassic: iosClassicTheme,
} as const

export type ThemePresetName = keyof typeof themePresets

function mergeDeep(base: unknown, override: unknown): unknown {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return override === undefined ? base : override
  }
  const result: Record<string, unknown> = { ...base }
  for (const key of Object.keys(override)) {
    result[key] = mergeDeep(base[key], override[key])
  }
  return result
}

const toKebab = (value: string) => value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()

/**
 * Flattens a theme into CSS custom properties.
 * `{ color: { tint: "#0058BC" } }` becomes `{ "--ios-color-tint": "#0058BC" }`.
 */
export function themeToCssVariables(theme: Theme | DeepPartial<Theme>, prefix = "ios"): Record<string, string> {
  const vars: Record<string, string> = {}
  const walk = (node: unknown, path: string[]) => {
    if (isPlainObject(node)) {
      for (const key of Object.keys(node)) walk(node[key], [...path, toKebab(key)])
      return
    }
    if (node !== undefined) {
      vars[`--${prefix}-${path.join("-")}`] = String(node)
    }
  }
  walk(theme, [])
  return vars
}
