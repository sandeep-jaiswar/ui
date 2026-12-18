import {
  useEffect,
  useId,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react"
import { cx } from "../../core/cx"
import { useControllableState, useEscapeKey } from "../../core/hooks"

export type PopoverPlacement = "bottom-start" | "bottom-end" | "top-start" | "top-end"

export interface PopoverItem {
  label: string
  shortcut?: string
  icon?: ReactNode
  destructive?: boolean
  disabled?: boolean
  onSelect?: () => void
}

export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Trigger element; clicking toggles the popover. Omit when rendering the menu statically. */
  trigger?: ReactNode
  items?: ReadonlyArray<PopoverItem>
  placement?: PopoverPlacement
  children?: ReactNode
}

/** Floating context menu with hairline dividers, keyboard navigation and optional shortcuts. */
export function Popover({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  items,
  placement = "bottom-start",
  className,
  children,
  ...rest
}: PopoverProps) {
  const [isOpen, setIsOpen] = useControllableState(open, defaultOpen, onOpenChange)
  const containerRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const menuId = useId()

  useEscapeKey(isOpen && Boolean(trigger), () => setIsOpen(false))

  useEffect(() => {
    if (!isOpen || !trigger) return
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [isOpen, trigger, setIsOpen])

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!items || items.length === 0) return
    const enabledIndexes = items.map((item, i) => (!item.disabled ? i : -1)).filter((i) => i >= 0)
    if (enabledIndexes.length === 0) return

    const activeIndex = itemRefs.current.findIndex((el) => el === document.activeElement)
    const pos = enabledIndexes.indexOf(activeIndex)

    if (event.key === "ArrowDown") {
      event.preventDefault()
      const next = enabledIndexes[(pos + 1) % enabledIndexes.length]
      itemRefs.current[next]?.focus()
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      const prev = enabledIndexes[(pos - 1 + enabledIndexes.length) % enabledIndexes.length]
      itemRefs.current[prev]?.focus()
    }
  }

  return (
    <div ref={containerRef} className={cx("ios-popover-anchor", className)} {...rest}>
      {trigger ? (
        <span
          className="ios-popover-trigger"
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-haspopup={items ? "menu" : "dialog"}
          onClick={() => setIsOpen(!isOpen)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault()
              setIsOpen(!isOpen)
            }
          }}
        >
          {trigger}
        </span>
      ) : null}

      {isOpen ? (
        <div
          id={menuId}
          role={items ? "menu" : "dialog"}
          tabIndex={-1}
          onKeyDown={handleMenuKeyDown}
          className={cx("ios-popover", Boolean(trigger) && `ios-popover--floating ios-popover--${placement}`)}
        >
          {items ? (
            <ul className="ios-popover__list">
              {items.map((item, index) => (
                <li key={item.label} className="ios-popover__row" role="none">
                  <button
                    ref={(node) => {
                      itemRefs.current[index] = node
                    }}
                    type="button"
                    role="menuitem"
                    disabled={item.disabled}
                    className={cx("ios-popover__item", item.destructive && "ios-popover__item--destructive")}
                    onClick={() => {
                      item.onSelect?.()
                      if (trigger) setIsOpen(false)
                    }}
                  >
                    <span className="ios-popover__item-main">
                      {item.icon ? <span className="ios-popover__icon">{item.icon}</span> : null}
                      <span>{item.label}</span>
                    </span>
                    {item.shortcut ? <span className="ios-popover__shortcut">{item.shortcut}</span> : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="ios-popover__content">{children}</div>
          )}
        </div>
      ) : null}
    </div>
  )
}
