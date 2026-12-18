import { useId, useRef, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cx } from "../../core/cx"
import { useModalOverlay } from "../../core/hooks"
import { useColorScheme, useThemeVariables } from "../../core/ThemeProvider"

export type ActionSheetActionStyle = "default" | "destructive"

export interface ActionSheetAction {
  label: string
  style?: ActionSheetActionStyle
  disabled?: boolean
  onPress?: () => void
}

export interface ActionSheetProps {
  open: boolean
  title?: ReactNode
  message?: ReactNode
  actions: ReadonlyArray<ActionSheetAction>
  /** Label for the separated bottom cancel button. Defaults to `"Cancel"`. */
  cancelLabel?: string
  /** Called when the sheet closes via action, Cancel, Escape or backdrop tap. */
  onDismiss: () => void
  /** Allow Escape and backdrop taps to dismiss. Defaults to true. */
  dismissible?: boolean
  /** Render via portal into `document.body`. Defaults to true. */
  portal?: boolean
  className?: string
}

/** Bottom action sheet with grouped choices and a separated cancel button. */
export function ActionSheet({
  open,
  title,
  message,
  actions,
  cancelLabel = "Cancel",
  onDismiss,
  dismissible = true,
  portal = true,
  className,
}: ActionSheetProps) {
  const titleId = useId()
  const messageId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const variables = useThemeVariables()
  const colorScheme = useColorScheme()

  const { trapTab } = useModalOverlay({ open: open && portal, dismissible, onDismiss, dialogRef, overlayRef })

  if (!open) return null

  const handleAction = (action: ActionSheetAction) => {
    if (action.disabled) return
    action.onPress?.()
    onDismiss()
  }

  const sheet = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal={portal || undefined}
      aria-labelledby={title ? titleId : undefined}
      aria-label={!title ? "Action Sheet" : undefined}
      aria-describedby={message ? messageId : undefined}
      className={cx("ios-action-sheet", className)}
    >
      <div className="ios-action-sheet__group">
        {title || message ? (
          <div className="ios-action-sheet__header">
            {title ? (
              <div id={titleId} className="ios-action-sheet__title">
                {title}
              </div>
            ) : null}
            {message ? (
              <div id={messageId} className="ios-action-sheet__message">
                {message}
              </div>
            ) : null}
          </div>
        ) : null}
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            disabled={action.disabled}
            className={cx("ios-action-sheet__btn", `ios-action-sheet__btn--${action.style ?? "default"}`)}
            onClick={() => handleAction(action)}
          >
            {action.label}
          </button>
        ))}
      </div>
      <div className="ios-action-sheet__group">
        <button type="button" className="ios-action-sheet__btn ios-action-sheet__btn--cancel" onClick={onDismiss}>
          {cancelLabel}
        </button>
      </div>
    </div>
  )

  if (!portal) return sheet
  if (typeof document === "undefined") return null

  return createPortal(
    <div
      ref={overlayRef}
      role="presentation"
      data-color-scheme={colorScheme}
      className="ios-action-sheet-overlay ios-theme"
      style={variables}
      onKeyDown={trapTab}
      onMouseDown={(event) => {
        if (dismissible && event.target === event.currentTarget) onDismiss()
      }}
    >
      {sheet}
    </div>,
    document.body,
  )
}
