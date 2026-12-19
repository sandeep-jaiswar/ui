import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from "react"
import { cx } from "../../core/cx"

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  /** * Renders a hairline border separating the toolbar from adjacent content. Defaults to true. */
  bordered?: boolean
  /** * Semantic position hint (`"bottom"` adds top border, `"top"` adds bottom border). */
  position?: "bottom" | "top"
  "aria-label"?: string
  children: ReactNode
}

/** * 44px action bar with evenly spaced tinted actions. */
export function Toolbar({
  bordered = true,
  position = "bottom",
  "aria-label": ariaLabel = "Actions",
  className,
  children,
  ...rest
}: ToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label={ariaLabel}
      className={cx("toolbar", `toolbar-${position}`, bordered && "toolbar-bordered", className)}
      {...rest}
    >
      {children}
    </div>
  )
}

export interface ToolbarItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode
  label?: ReactNode
  destructive?: boolean
}

/** * Individual action button placed inside a `Toolbar`. */
export const ToolbarItem = forwardRef<HTMLButtonElement, ToolbarItemProps>(function ToolbarItem(
  { icon, label, destructive = false, className, type = "button", children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("toolbar-item", destructive && "toolbar-item-destructive", className)}
      {...rest}
    >
      {icon ? (
        <span className="toolbar-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {(label ?? children) ? <span className="toolbar-label">{label ?? children}</span> : null}
    </button>
  )
})
