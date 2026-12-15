import { forwardRef, type ButtonHTMLAttributes } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "defaultValue"> {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

/** iOS-style on/off toggle. Works controlled (`checked`) or uncontrolled (`defaultChecked`). */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, defaultChecked = false, onCheckedChange, disabled, className, onClick, ...rest },
  ref,
) {
  const [isOn, setOn] = useControllableState(checked, defaultChecked, onCheckedChange)

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={isOn}
      disabled={disabled}
      data-state={isOn ? "on" : "off"}
      className={cx("ios-switch", className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) setOn(!isOn)
      }}
      {...rest}
    >
      <span className="ios-switch__thumb" aria-hidden="true" />
    </button>
  )
})
