import type { HTMLAttributes } from "react"
import { cx } from "../../core/cx"

export interface ProgressViewProps extends HTMLAttributes<HTMLDivElement> {
  /** Fraction complete from 0 to 1. Omit for an indeterminate bar. */
  value?: number
  /** Accessible name, required so assistive tech knows what is progressing. */
  "aria-label": string
}

/** Thin horizontal progress bar in the iOS tint colour. */
export function ProgressView({ value, className, "aria-label": label, ...rest }: ProgressViewProps) {
  const clamped = value === undefined ? undefined : Math.min(1, Math.max(0, value))
  const percent = clamped === undefined ? undefined : Math.round(clamped * 100)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={cx("ios-progress", clamped === undefined && "ios-progress--indeterminate", className)}
      {...rest}
    >
      <div className="ios-progress__fill" style={{ width: clamped === undefined ? undefined : `${percent}%` }} />
    </div>
  )
}
