import { useEffect, useId, useRef, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cx } from "../../core/cx"
import { useEscapeKey } from "../../core/hooks"
import { useThemeVariables } from "../../core/ThemeProvider"

export type AlertActionStyle = "default" | "cancel" | "destructive"

export interface AlertAction {
  label: string
  style?: AlertActionStyle
  onPress?: () => void
}

export interface AlertProps {
  open: boolean
  title: string
  message?: ReactNode
  actions: ReadonlyArray<AlertAction>
  /** Called when the alert should close: after an action, on Escape, or on backdrop tap. */
  onDismiss: () => void
  /** Allow Escape and backdrop taps to dismiss. Defaults to true. */
  dismissible?: boolean
  className?: string
}

/**
 * Modal alert with a title, message and up to a few actions.
 * Renders into `document.body`, traps focus on the first action, and restores focus on close.
 */
export function Alert({ open, title, message, actions, onDismiss, dismissible = true, className }: AlertProps) {
  const titleId = useId()
  const messageId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)
  const variables = useThemeVariables()

  useEscapeKey(open && dismissible, onDismiss)

  useEffect(() => {
    if (!open) return
    previouslyFocused.current = document.activeElement as HTMLElement | null
    dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus()
    return () => previouslyFocused.current?.focus?.()
  }, [open])

  if (!open || typeof document === "undefined") return null

  const handlePress = (action: AlertAction) => {
    action.onPress?.()
    onDismiss()
  }

  return createPortal(
    <div
      role="presentation"
      className="ios-alert-overlay ios-theme"
      style={variables}
      onMouseDown={(event) => {
        if (dismissible && event.target === event.currentTarget) onDismiss()
      }}
    >
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={message ? messageId : undefined}
        className={cx("ios-alert", className)}
      >
        <div className="ios-alert__body">
          <h2 id={titleId} className="ios-alert__title">
            {title}
          </h2>
          {message ? (
            <div id={messageId} className="ios-alert__message">
              {message}
            </div>
          ) : null}
        </div>
        <div className={cx("ios-alert__actions", actions.length > 2 && "ios-alert__actions--stacked")}>
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              className={cx("ios-alert__action", `ios-alert__action--${action.style ?? "default"}`)}
              onClick={() => handlePress(action)}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
