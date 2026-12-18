import { useId, useRef, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cx } from "../../core/cx"
import { useModalOverlay } from "../../core/hooks"
import { useColorScheme, useThemeVariables } from "../../core/ThemeProvider"
import { Button } from "../Button/Button"

export type ModalSheetSize = "sm" | "md" | "lg"

export interface ModalSheetProps {
  open: boolean
  title: string
  cancelLabel?: string
  doneLabel?: string
  onCancel?: () => void
  onDone?: () => void
  onDismiss: () => void
  dismissible?: boolean
  size?: ModalSheetSize
  /** Optional custom header replacing the default Cancel / Title / Done bar. */
  header?: ReactNode
  footer?: ReactNode
  /** Render via portal into `document.body`. Defaults to true. */
  portal?: boolean
  children: ReactNode
  className?: string
}

/** Page-sheet modal container with a built-in NavigationBar-style header. */
export function ModalSheet({
  open,
  title,
  cancelLabel = "Cancel",
  doneLabel = "Done",
  onCancel,
  onDone,
  onDismiss,
  dismissible = true,
  size = "md",
  header,
  footer,
  portal = true,
  children,
  className,
}: ModalSheetProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const variables = useThemeVariables()
  const colorScheme = useColorScheme()

  const { trapTab } = useModalOverlay({ open: open && portal, dismissible, onDismiss, dialogRef, overlayRef })

  if (!open) return null

  const handleCancel = () => {
    onCancel?.()
    onDismiss()
  }

  const handleDone = () => {
    onDone?.()
    if (!onDone) onDismiss()
  }

  const sheet = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal={portal || undefined}
      aria-labelledby={titleId}
      className={cx("ios-modal-sheet", `ios-modal-sheet--${size}`, className)}
    >
      {header ?? (
        <header className="ios-modal-sheet__header">
          <div className="ios-modal-sheet__side ios-modal-sheet__side--leading">
            {cancelLabel ? (
              <Button variant="plain" size="sm" onClick={handleCancel}>
                {cancelLabel}
              </Button>
            ) : null}
          </div>
          <h2 id={titleId} className="ios-modal-sheet__title">
            {title}
          </h2>
          <div className="ios-modal-sheet__side ios-modal-sheet__side--trailing">
            {doneLabel ? (
              <Button variant="plain" size="sm" className="ios-modal-sheet__done" onClick={handleDone}>
                {doneLabel}
              </Button>
            ) : null}
          </div>
        </header>
      )}
      <div className="ios-modal-sheet__body">{children}</div>
      {footer ? <footer className="ios-modal-sheet__footer">{footer}</footer> : null}
    </div>
  )

  if (!portal) return sheet
  if (typeof document === "undefined") return null

  return createPortal(
    <div
      ref={overlayRef}
      role="presentation"
      data-color-scheme={colorScheme}
      className="ios-modal-sheet-overlay ios-theme"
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
