import { forwardRef, useId, useRef, type InputHTMLAttributes, type ReactNode } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"
import { CloseGlyph } from "../../core/icons"

export type TextFieldLayout = "inline" | "stacked"

export interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange"
> {
  /** Field label. Rendered inline on the left (`inline`) or above (`stacked`). */
  label?: ReactNode
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Validation error message. Sets `aria-invalid` and error styling when truthy. */
  error?: ReactNode
  /** Supporting helper message shown below the control when no `error` is present. */
  helperText?: ReactNode
  /** Shows a clear button when the field has text. Defaults to true. */
  clearable?: boolean
  onClear?: () => void
  layout?: TextFieldLayout
  leading?: ReactNode
  trailing?: ReactNode
}

/** Form input matching grouped hairlines, with inline/stacked labels, clear button and validation state. */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    label,
    value,
    defaultValue = "",
    onValueChange,
    error,
    helperText,
    clearable = true,
    onClear,
    layout = "inline",
    leading,
    trailing,
    disabled = false,
    readOnly = false,
    className,
    style,
    id,
    ...rest
  },
  forwardedRef,
) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = useId()
  const internalRef = useRef<HTMLInputElement>(null)
  const [text, setText] = useControllableState(value, defaultValue, onValueChange)

  const setRef = (node: HTMLInputElement | null) => {
    internalRef.current = node
    if (typeof forwardedRef === "function") forwardedRef(node)
    else if (forwardedRef) forwardedRef.current = node
  }

  const hasError = Boolean(error)
  const message = error || helperText
  const showClear = clearable && text.length > 0 && !disabled && !readOnly

  const handleClear = () => {
    setText("")
    onClear?.()
    internalRef.current?.focus()
  }

  return (
    <div
      className={cx(
        "ios-text-field",
        `ios-text-field--${layout}`,
        hasError && "ios-text-field--error",
        disabled && "ios-text-field--disabled",
        className,
      )}
      style={style}
    >
      <div className="ios-text-field__control">
        {label ? (
          <label htmlFor={inputId} className="ios-text-field__label">
            {label}
          </label>
        ) : null}
        <div className="ios-text-field__input-wrap">
          {leading ? <span className="ios-text-field__affix">{leading}</span> : null}
          <input
            {...rest}
            ref={setRef}
            id={inputId}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={hasError || undefined}
            aria-describedby={message ? messageId : rest["aria-describedby"]}
            className="ios-text-field__input"
            value={text}
            onChange={(event) => setText(event.currentTarget.value)}
          />
          {showClear ? (
            <button
              type="button"
              className="ios-text-field__clear"
              aria-label="Clear input"
              onMouseDown={(event) => event.preventDefault()}
              onClick={handleClear}
            >
              <CloseGlyph className="ios-text-field__clear-icon" />
            </button>
          ) : null}
          {trailing ? <span className="ios-text-field__affix">{trailing}</span> : null}
        </div>
      </div>
      {message ? (
        <div id={messageId} className={cx("ios-text-field__message", hasError && "ios-text-field__message--error")}>
          {message}
        </div>
      ) : null}
    </div>
  )
})
