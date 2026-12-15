import type { HTMLAttributes } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"

export interface StepperProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  onValueChange?: (value: number) => void
  disabled?: boolean
  /** Accessible name for the control, for example "Quantity". */
  "aria-label": string
}

/** Compact "− / +" control for small integer adjustments. */
export function Stepper({
  value,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  onValueChange,
  disabled = false,
  className,
  ...rest
}: StepperProps) {
  const [current, setCurrent] = useControllableState(value, clamp(defaultValue, min, max), onValueChange)
  const set = (next: number) => setCurrent(clamp(next, min, max))

  return (
    <div role="group" className={cx("ios-stepper", className)} {...rest}>
      <button
        type="button"
        className="ios-stepper__button"
        aria-label="Decrease"
        disabled={disabled || current <= min}
        onClick={() => set(current - step)}
      >
        −
      </button>
      <output className="ios-stepper__value" aria-live="polite">
        {current}
      </output>
      <button
        type="button"
        className="ios-stepper__button"
        aria-label="Increase"
        disabled={disabled || current >= max}
        onClick={() => set(current + step)}
      >
        +
      </button>
    </div>
  )
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}
