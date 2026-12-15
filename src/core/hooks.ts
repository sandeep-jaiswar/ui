import { useCallback, useEffect, useRef, useState } from "react"

/**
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

/** Calls `handler` when the Escape key is pressed while `enabled` is true. */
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
