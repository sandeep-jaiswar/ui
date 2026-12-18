import type { HTMLAttributes, ReactNode } from "react"
import { createPortal } from "react-dom"
import { cx } from "../../core/cx"
import { useAutoDismiss } from "../../core/hooks"
import { CloseGlyph } from "../../core/icons"
import { useColorScheme, useThemeVariables } from "../../core/ThemeProvider"

export type NotificationBannerTone = "dark" | "tint" | "success" | "warning" | "destructive"

export interface NotificationBannerAction {
  label: string
  onPress: () => void
}

export interface NotificationBannerProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  open: boolean
  title: ReactNode
  message?: ReactNode
  icon?: ReactNode
  tone?: NotificationBannerTone
  /** Optional auto-dismiss timeout in milliseconds. */
  duration?: number
  action?: NotificationBannerAction
  onDismiss?: () => void
  /** Render fixed at the top of the viewport via portal. Defaults to false for inline/container placement. */
  portal?: boolean
}

/** Slide-down notification banner for non-blocking app or system feedback. */
export function NotificationBanner({
  open,
  title,
  message,
  icon,
  tone = "dark",
  duration,
  action,
  onDismiss,
  portal = false,
  className,
  style,
  ...rest
}: NotificationBannerProps) {
  useAutoDismiss(open, duration, onDismiss)
  const variables = useThemeVariables()
  const colorScheme = useColorScheme()

  if (!open) return null

  const banner = (
    <div
      role="status"
      aria-live="polite"
      className={cx("ios-banner", `ios-banner--${tone}`, portal && "ios-banner--floating", className)}
      style={portal ? { ...variables, ...style } : style}
      data-color-scheme={portal ? colorScheme : undefined}
      {...rest}
    >
      {icon ? (
        <span className="ios-banner__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <div className="ios-banner__content">
        <div className="ios-banner__title">{title}</div>
        {message ? <div className="ios-banner__message">{message}</div> : null}
      </div>
      {action ? (
        <button type="button" className="ios-banner__action" onClick={action.onPress}>
          {action.label}
        </button>
      ) : null}
      {onDismiss ? (
        <button type="button" className="ios-banner__close" aria-label="Dismiss notification" onClick={onDismiss}>
          <CloseGlyph className="ios-banner__close-icon" />
        </button>
      ) : null}
    </div>
  )

  if (!portal) return banner
  if (typeof document === "undefined") return null

  return createPortal(<div className="ios-banner-portal ios-theme">{banner}</div>, document.body)
}
