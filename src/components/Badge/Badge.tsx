import { forwardRef, type HTMLAttributes } from "react"
import { cx } from "../../core/cx"

export type BadgeTone = "tint" | "destructive" | "success" | "warning" | "neutral"
export type BadgeVariant = "solid" | "subtle" | "outline"
export type BadgeSize = "sm" | "md"

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  variant?: BadgeVariant
  size?: BadgeSize
  /** Renders a compact status dot instead of text content. */
  dot?: boolean
}

/** Semantic status and count pill badge. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = "tint", variant = "solid", size = "md", dot = false, className, children, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx(
        "ios-badge",
        `ios-badge--${tone}`,
        `ios-badge--${variant}`,
        `ios-badge--${size}`,
        dot && "ios-badge--dot",
        className,
      )}
      {...rest}
    >
      {dot ? null : children}
    </span>
  )
})
