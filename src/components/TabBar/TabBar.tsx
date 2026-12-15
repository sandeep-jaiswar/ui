import type { HTMLAttributes, ReactNode } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"

export interface TabBarItem {
  id: string
  label: string
  /** Any node, typically an inline SVG. Decorative; the label is the accessible name. */
  icon?: ReactNode
  /** Small count shown on the item. Hidden when 0 or undefined. */
  badge?: number
}

export interface TabBarProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: ReadonlyArray<TabBarItem>
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  "aria-label"?: string
}

/** Bottom tab bar. Items are buttons with `aria-current` on the active one. */
export function TabBar({
  items,
  value,
  defaultValue,
  onValueChange,
  className,
  "aria-label": ariaLabel = "Main",
  ...rest
}: TabBarProps) {
  const [active, setActive] = useControllableState(value, defaultValue ?? items[0]?.id ?? "", onValueChange)

  return (
    <nav className={cx("ios-tab-bar", className)} aria-label={ariaLabel} {...rest}>
      {items.map((item) => {
        const isActive = item.id === active
        return (
          <button
            key={item.id}
            type="button"
            className={cx("ios-tab-bar__item", isActive && "ios-tab-bar__item--active")}
            aria-current={isActive ? "page" : undefined}
            onClick={() => setActive(item.id)}
          >
            <span className="ios-tab-bar__icon">
              {item.icon}
              {item.badge ? (
                <span className="ios-tab-bar__badge" aria-label={`${item.badge} new`}>
                  {item.badge}
                </span>
              ) : null}
            </span>
            <span className="ios-tab-bar__label">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
