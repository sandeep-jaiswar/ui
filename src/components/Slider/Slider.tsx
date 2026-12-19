import { forwardRef, type CSSProperties, type InputHTMLAttributes } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"

export interface SliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "defaultValue" | "onChange" | "min" | "max"
> {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  onValueChange?: (value: number) => void
  /** * Required: a slider needs an accessible name. */
  "aria-label": string
}

/** * Continuous value picker with the mobile blue track. Uses a native range input for keyboard and AT support. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { value, defaultValue = 0, min = 0, max = 100, step = 1, onValueChange, className, style, ...rest },
  ref,
) {
  const [current, setCurrent] = useControllableState(value, defaultValue, onValueChange)
  const range = max - min || 1
  const percent = ((current - min) / range) * 100
  const cssVars = { "--ui-slider-progress": `${percent}%` } as CSSProperties

  return (
    <input
      ref={ref}
      type="range"
      className={cx("slider", className)}
      style={{ ...cssVars, ...style }}
      min={min}
      max={max}
      step={step}
      value={current}
      onChange={(event) => setCurrent(Number(event.currentTarget.value))}
      {...rest}
    />
  )
})
