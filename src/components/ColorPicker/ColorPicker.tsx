import { forwardRef, type ChangeEventHandler, type InputHTMLAttributes, type ReactNode } from "react"
import { cx } from "../../core/cx"

export interface ColorPickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange"> {
  label?: ReactNode
  value?: string
  onValueChange?: (value: string) => void
  onChange?: ChangeEventHandler<HTMLInputElement>
}

/** * Labeled color input for theme and token editors. */
export const ColorPicker = forwardRef<HTMLInputElement, ColorPickerProps>(function ColorPicker(
  { label, value, defaultValue, onValueChange, className, onChange, id, ...rest },
  ref,
) {
  return (
    <label className={cx("color-picker", className)}>
      {label ? <span className="color-picker-label">{label}</span> : null}
      <input
        {...rest}
        ref={ref}
        id={id}
        type="color"
        value={value}
        defaultValue={defaultValue}
        onChange={(event) => {
          onChange?.(event)
          onValueChange?.(event.currentTarget.value)
        }}
      />
    </label>
  )
})
