import { useId, useRef, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cx } from "../../core/cx"
import { useModalOverlay } from "../../core/hooks"
import { useColorScheme, useThemeVariables } from "../../core/ThemeProvider"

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
  /** * Called when the alert should close: after an action, on Escape, or on backdrop tap. */
  onDismiss: () => void
  /** * Allow Escape and backdrop taps to dismiss. Defaults to true. */
  dismissible?: boolean
  className?: string
}

/** *
 * Modal alert with a title, message and up to a few actions.
 * Renders into `document.body`, moves focus to the first action, keeps Tab inside the dialog,
 * makes the rest of the page inert and locks body scroll while open, and restores focus on close.
 */
export function Alert({ open, title, message, actions, onDismiss, dismissible = true, className }: AlertProps) {
  const titleId = useId()
  const messageId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const variables = useThemeVariables()
  const colorScheme = useColorScheme()

  const { trapTab } = useModalOverlay({ open, dismissible, onDismiss, dialogRef, overlayRef })

  if (!open || typeof document === "undefined") return null

  const handlePress = (action: AlertAction) => {
    action.onPress?.()
    onDismiss()
  }

  return createPortal(
    <div
      ref={overlayRef}
      role="presentation"
      data-color-scheme={colorScheme}
      className="alert-overlay theme-provider"
      style={variables}
      onKeyDown={trapTab}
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
        className={cx("alert", className)}
      >
        <div className="alert-body">
          <h2 id={titleId} className="alert-title">
            {title}
          </h2>
          {message ? (
            <div id={messageId} className="alert-message">
              {message}
            </div>
          ) : null}
        </div>
        <div className={cx("alert-actions", actions.length > 2 && "alert-actions-stacked")}>
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              className={cx("alert-action", `alert-action-${action.style ?? "default"}`)}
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
