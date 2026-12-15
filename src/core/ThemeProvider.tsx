import { createContext, useContext, useMemo, type CSSProperties, type ReactNode } from "react"
import { createTheme, themeToCssVariables, type DeepPartial, type Theme } from "./theme"
import { cx } from "./cx"

export interface ThemeProviderProps {
  /** Partial overrides, deep-merged over the default iOS tokens. */
  theme?: DeepPartial<Theme>
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

interface ThemeContextValue {
  theme: Theme
  /** CSS custom properties for the theme. Spread onto any element that must match, including portals. */
  variables: CSSProperties
}

const fallback: ThemeContextValue = {
  theme: createTheme(),
  variables: {} as CSSProperties,
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Applies theme tokens as CSS custom properties on a wrapper element.
 * Nest providers to theme one section of an app differently.
 *
 * Next.js App Router: safe to render from a Server Component parent, because
 * the bundled library entry is marked `"use client"`.
 */
export function ThemeProvider({ theme: overrides, children, className, style }: ThemeProviderProps) {
  const value = useMemo<ThemeContextValue>(() => {
    const theme = createTheme(overrides)
    return { theme, variables: themeToCssVariables(theme) as CSSProperties }
  }, [overrides])

  return (
    <ThemeContext.Provider value={value}>
      <div className={cx("ios-theme", className)} style={{ ...value.variables, ...style }}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

/** Returns the nearest theme, or the default theme when no provider is mounted. */
export function useTheme(): Theme {
  return (useContext(ThemeContext) ?? fallback).theme
}

/** Returns the CSS variables of the nearest theme, for elements rendered outside the wrapper (portals). */
export function useThemeVariables(): CSSProperties {
  return (useContext(ThemeContext) ?? fallback).variables
}
