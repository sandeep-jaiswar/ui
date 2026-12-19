import { createContext, useContext, useMemo, type CSSProperties, type ReactNode } from "react"
import {
  createTheme,
  darkTheme,
  defaultTheme,
  themePresets,
  themeToCssVariables,
  type ColorScheme,
  type DeepPartial,
  type Theme,
  type ThemePresetName,
} from "./theme"
import { cx } from "./cx"

export interface ThemeProviderProps {
  /** * Partial overrides, deep-merged over the resolved base theme. */
  theme?: DeepPartial<Theme>
  /** * Color scheme (`"light"` or `"dark"`). Inherits from parent provider when omitted. */
  colorScheme?: ColorScheme
  /** * Named preset (`"light"`, `"dark"`, `"classic"`) or full Theme object to use as base. */
  preset?: ThemePresetName | Theme
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

interface ThemeContextValue {
  theme: Theme
  colorScheme: ColorScheme
  /** * CSS custom properties for the theme. Spread onto any element that must match, including portals. */
  variables: CSSProperties
}

const fallback: ThemeContextValue = {
  theme: createTheme(),
  colorScheme: "light",
  variables: {} as CSSProperties,
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

/** *
 * Applies theme tokens as CSS custom properties on a wrapper element.
 * Nest providers to theme one section of an app differently, or switch `colorScheme` / `preset`.
 *
 * Next.js App Router: safe to render from a Server Component parent, because
 * the bundled library entry is marked `"use client"`.
 */
export function ThemeProvider({
  theme: overrides,
  colorScheme,
  preset,
  children,
  className,
  style,
}: ThemeProviderProps) {
  const parent = useContext(ThemeContext)
  const resolvedScheme: ColorScheme = colorScheme ?? (preset === "dark" ? "dark" : (parent?.colorScheme ?? "light"))

  const value = useMemo<ThemeContextValue>(() => {
    let base: Theme
    if (preset) {
      base = typeof preset === "string" ? themePresets[preset] : preset
    } else if (colorScheme) {
      base = colorScheme === "dark" ? darkTheme : defaultTheme
    } else {
      base = parent?.theme ?? defaultTheme
    }
    const theme = createTheme(overrides, base)
    return {
      theme,
      colorScheme: resolvedScheme,
      variables: themeToCssVariables(theme) as CSSProperties,
    }
  }, [overrides, colorScheme, preset, parent?.theme, resolvedScheme])

  return (
    <ThemeContext.Provider value={value}>
      <div
        className={cx("theme-provider", className)}
        data-color-scheme={value.colorScheme}
        style={{ ...value.variables, ...style }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

/** * Returns the nearest theme, or the default theme when no provider is mounted. */
export function useTheme(): Theme {
  return (useContext(ThemeContext) ?? fallback).theme
}

/** * Returns the active color scheme (`"light"` or `"dark"`). */
export function useColorScheme(): ColorScheme {
  return (useContext(ThemeContext) ?? fallback).colorScheme
}

/** * Returns the CSS variables of the nearest theme, for elements rendered outside the wrapper (portals). */
export function useThemeVariables(): CSSProperties {
  return (useContext(ThemeContext) ?? fallback).variables
}
