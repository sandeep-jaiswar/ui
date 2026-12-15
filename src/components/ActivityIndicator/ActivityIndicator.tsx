import type { HTMLAttributes } from "react"
import { cx } from "../../core/cx"

export interface ActivityIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md" | "lg"
  /** Hidden from assistive tech when false. Defaults to announcing "Loading". */
  label?: string
  color?: "tint" | "gray" | "white"
}

/** Spinning activity indicator, the iOS "spinny wheel" style. */
export function ActivityIndicator({
  size = "md",
  label = "Loading",
  color = "gray",
  className,
  ...rest
}: ActivityIndicatorProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cx("ios-spinner", `ios-spinner--${size}`, `ios-spinner--${color}`, className)}
      {...rest}
    >
      {Array.from({ length: 12 }, (_, index) => (
        <span
          key={index}
          className="ios-spinner__bar"
          style={{ transform: `rotate(${index * 30}deg)`, animationDelay: `${-(12 - index) * 0.083}s` }}
        />
      ))}
    </span>
  )
}
