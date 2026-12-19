import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react"

export const FOCUSABLE_SELECTOR =
  'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'

/** *
 * Supports both controlled (`value` provided) and uncontrolled (`defaultValue`) usage.
 * This is the single place where that logic lives, so every component behaves the same way.
 */
export function useControllableState<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
): [T, (next: T) => void] {
  const [internal, setInternal] = useState<T>(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? (value as T) : internal

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next)
      if (!Object.is(next, current)) onChange?.(next)
    },
    [isControlled, current, onChange],
  )

  return [current, setValue]
}

/** * Calls `handler` when the Escape key is pressed while `enabled` is true. */
export function useEscapeKey(enabled: boolean, handler: () => void): void {
  const handlerRef = useRef(handler)
  handlerRef.current = handler

  useEffect(() => {
    if (!enabled) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handlerRef.current()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [enabled])
}

/** *
 * Shared modal overlay behaviour: Escape-to-dismiss, inert background siblings,
 * body scroll lock, initial focus placement, Tab focus trapping, and focus restoration.
 */
export function useModalOverlay(options: {
  open: boolean
  dismissible?: boolean
  onDismiss: () => void
  dialogRef: RefObject<HTMLElement | null>
  overlayRef: RefObject<HTMLElement | null>
}) {
  const { open, dismissible = true, onDismiss, dialogRef, overlayRef } = options
  useEscapeKey(open && dismissible, onDismiss)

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
    const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
    firstFocusable?.focus()
    return () => {
      inerted.forEach((el) => el.removeAttribute("inert"))
      document.body.style.overflow = previousOverflow
      trigger?.focus?.()
    }
  }, [open, dialogRef, overlayRef])

  const trapTab = useCallback(
    (event: ReactKeyboardEvent<HTMLElement>) => {
      if (event.key !== "Tab") return
      const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? [])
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
    },
    [dialogRef],
  )

  return { trapTab }
}

/** * Auto-dismisses transient notifications/HUDs after `duration` milliseconds when open. */
export function useAutoDismiss(open: boolean, duration: number | undefined, onDismiss?: () => void): void {
  const onDismissRef = useRef(onDismiss)
  onDismissRef.current = onDismiss

  useEffect(() => {
    if (!open || !duration || duration <= 0) return
    const timer = window.setTimeout(() => {
      onDismissRef.current?.()
    }, duration)
    return () => window.clearTimeout(timer)
  }, [open, duration])
}
