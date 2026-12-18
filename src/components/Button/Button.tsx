import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react"
import { cx } from "../../core/cx"

export type ButtonVariant = "filled" | "bordered" | "plain" | "destructive"
export type ButtonSize = "sm" | "md" | "lg"
export type ButtonShape = "default" | "pill"

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `filled` is the primary call to action; `plain` is a text-only tint button. */
  variant?: ButtonVariant
  size?: ButtonSize
  /** Rounded pill corners (`"pill"`) or token-based corners (`"default"`). */
  shape?: ButtonShape
  /** Displays an inline loading indicator and disables interaction. */
  loading?: boolean
  /** Optional icon rendered before the button label. */
  leadingIcon?: ReactNode
  /** Optional icon rendered after the button label. */
  trailingIcon?: ReactNode
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "bordered",
    size = "md",
    shape = "default",
    loading = false,
    leadingIcon,
    trailingIcon,
    fullWidth = false,
    disabled,
    className,
    type = "button",
    children,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        "ios-button",
        `ios-button--${variant}`,
        `ios-button--${size}`,
        shape === "pill" && "ios-button--pill",
        loading && "ios-button--loading",
        fullWidth && "ios-button--full",
        className,
      )}
      {...rest}
    >
      {loading ? (
        <span className="ios-button__spinner" aria-hidden="true" />
      ) : leadingIcon ? (
        <span className="ios-button__icon" aria-hidden="true">
          {leadingIcon}
        </span>
      ) : null}
      {children}
      {!loading && trailingIcon ? (
        <span className="ios-button__icon" aria-hidden="true">
          {trailingIcon}
        </span>
      ) : null}
    </button>
  )
})
