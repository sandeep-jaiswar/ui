import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from "react"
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

const FOCUSABLE =
  'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'

/**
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

  useEscapeKey(open && dismissible, onDismiss)

  // While open: remember the trigger, make everything outside the alert inert, lock page scroll
  // and focus the first action. On close, undo inert first so focus can return to the trigger.
  useEffect(() => {
    if (!open) return
    const trigger = document.activeElement as HTMLElement | null
    const overlay = overlayRef.current
    const inerted = Array.from(document.body.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== overlay && !el.hasAttribute("inert"),
    )
    inerted.forEach((el) => el.setAttribute("inert", ""))
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus()
    return () => {
      inerted.forEach((el) => el.removeAttribute("inert"))
      document.body.style.overflow = previousOverflow
      trigger?.focus?.()
    }
  }, [open])

  const trapTab = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return
    const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
    if (items.length === 0) {
      event.preventDefault()
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (event.shiftKey && (active === first || !dialogRef.current?.contains(active))) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (active === last || !dialogRef.current?.contains(active))) {
      event.preventDefault()
      first.focus()
    }
  }

  if (!open || typeof document === "undefined") return null

  const handlePress = (action: AlertAction) => {
    action.onPress?.()
    onDismiss()
  }

  return createPortal(
    <div
      ref={overlayRef}
      role="presentation"
      className="ios-alert-overlay ios-theme"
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
