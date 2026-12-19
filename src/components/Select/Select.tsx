import { forwardRef, type ChangeEventHandler, type SelectHTMLAttributes } from "react"
import { cx } from "../../core/cx"

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  options: ReadonlyArray<SelectOption>
  onValueChange?: (value: string) => void
  onChange?: ChangeEventHandler<HTMLSelectElement>
}

/** * Compact native select with the library's form styling and value callback. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, value, defaultValue, onValueChange, className, onChange, ...rest },
  ref,
) {
  return (
    <select
      {...rest}
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      className={cx("select", className)}
      onChange={(event) => {
        onChange?.(event)
        onValueChange?.(event.currentTarget.value)
      }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  )
})
