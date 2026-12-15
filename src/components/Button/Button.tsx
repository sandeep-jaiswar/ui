import { forwardRef, type ButtonHTMLAttributes } from "react"
import { cx } from "../../core/cx"

export type ButtonVariant = "filled" | "bordered" | "plain" | "destructive"
export type ButtonSize = "sm" | "md" | "lg"

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `filled` is the primary call to action; `plain` is a text-only tint button. */
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "bordered", size = "md", fullWidth = false, className, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        "ios-button",
        `ios-button--${variant}`,
        `ios-button--${size}`,
        fullWidth && "ios-button--full",
        className,
      )}
      {...rest}
    />
  )
})
