/**
 * Design tokens for the iOS 8 (iPhone 6 era) visual language.
 *
 * This file is the single source of truth. `scripts/build-css.mjs` bundles it
 * and emits every value as a CSS custom property (`--ios-color-tint`, ...),
 * so the stylesheet and the React theme can never drift apart.
 */

export const defaultTheme = {
  color: {
    tint: "#007aff",
    tintPressed: "#0062cc",
    onTint: "#ffffff",
    destructive: "#ff3b30",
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
    sizeXs: "11px",
    sizeSm: "13px",
    sizeMd: "17px",
    sizeLg: "20px",
    weightRegular: "400",
    weightMedium: "500",
    weightSemibold: "600",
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
    pill: "999px",
  },
  shadow: {
    sm: "0 1px 2px rgba(0, 0, 0, 0.15)",
    md: "0 4px 16px rgba(0, 0, 0, 0.25)",
  },
  size: {
    navBar: "44px",
    tabBar: "49px",
    cellMinHeight: "44px",
    switchWidth: "51px",
    switchHeight: "31px",
    touchTarget: "44px",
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

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

/**
 * Returns a new theme with `overrides` deep-merged over the defaults.
 * Inputs are never mutated.
 */
export function createTheme(overrides: DeepPartial<Theme> = {}): Theme {
  return mergeDeep(defaultTheme, overrides) as Theme
}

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
 * `{ color: { tint: "#007aff" } }` becomes `{ "--ios-color-tint": "#007aff" }`.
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
