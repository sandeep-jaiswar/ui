import type { HTMLAttributes, ReactNode } from "react"
import { createPortal } from "react-dom"
import { cx } from "../../core/cx"
import { useAutoDismiss } from "../../core/hooks"
import { AlertCircleGlyph, CheckMark } from "../../core/icons"
import { useColorScheme, useThemeVariables } from "../../core/ThemeProvider"
import { ActivityIndicator } from "../ActivityIndicator/ActivityIndicator"

export type HUDIcon = "check" | "error" | "spinner" | ReactNode

export interface HUDProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean
  icon?: HUDIcon
  label?: ReactNode
  /** Optional auto-dismiss timeout in milliseconds. */
  duration?: number
  onDismiss?: () => void
  /** Render centered over the viewport via portal. Defaults to false for inline/container placement. */
  portal?: boolean
  /** Dim/block interaction behind the HUD when `portal` is true. */
  blocking?: boolean
}

/** Translucent rounded-square status overlay for brief confirmations or loading states. */
export function HUD({
  open,
  icon = "check",
  label,
  duration,
  onDismiss,
  portal = false,
  blocking = false,
  className,
  style,
  ...rest
}: HUDProps) {
  useAutoDismiss(open, duration, onDismiss)
  const variables = useThemeVariables()
  const colorScheme = useColorScheme()

  if (!open) return null

  const renderedIcon =
    icon === "check" ? (
      <CheckMark className="ios-hud__glyph" />
    ) : icon === "error" ? (
      <AlertCircleGlyph className="ios-hud__glyph" />
    ) : icon === "spinner" ? (
      <ActivityIndicator size="lg" color="white" label={typeof label === "string" ? label : "Loading"} />
    ) : (
      icon
    )

  const hud = (
    <div
      role="status"
      aria-live="polite"
      className={cx("ios-hud", className)}
      style={portal ? { ...variables, ...style } : style}
      data-color-scheme={portal ? colorScheme : undefined}
      {...rest}
    >
      {renderedIcon ? <div className="ios-hud__icon">{renderedIcon}</div> : null}
      {label ? <span className="ios-hud__label">{label}</span> : null}
    </div>
  )

  if (!portal) return hud
  if (typeof document === "undefined") return null

  return createPortal(
    <div className={cx("ios-hud-portal ios-theme", blocking && "ios-hud-portal--blocking")}>{hud}</div>,
    document.body,
  )
}
