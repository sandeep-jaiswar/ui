import { useId, useRef, useState, type InputHTMLAttributes } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"
import { SearchGlyph } from "../../core/icons"

export interface SearchBarProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "type"
> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Show a Cancel button while the field is focused. Defaults to true. */
  cancelable?: boolean
  onCancel?: () => void
}

/** Search field with glyph, clear button and optional Cancel, following the iOS pattern. */
export function SearchBar({
  value,
  defaultValue = "",
  onValueChange,
  cancelable = true,
  onCancel,
  placeholder = "Search",
  className,
  id,
  ...rest
}: SearchBarProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const [text, setText] = useControllableState(value, defaultValue, onValueChange)
  const [focused, setFocused] = useState(false)
  const showCancel = cancelable && focused

  const inputRef = useRef<HTMLInputElement>(null)

  const cancel = () => {
    setText("")
    inputRef.current?.blur()
    onCancel?.()
  }

  const clear = () => {
    setText("")
    inputRef.current?.focus()
  }

  return (
    <div className={cx("ios-search", className)} role="search">
      <div className="ios-search__field">
        <SearchGlyph className="ios-search__glyph" />
        <input
          {...rest}
          ref={inputRef}
          id={inputId}
          type="search"
          className="ios-search__input"
          placeholder={placeholder}
          aria-label={rest["aria-label"] ?? placeholder}
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
          onFocus={(event) => {
            setFocused(true)
            rest.onFocus?.(event)
          }}
          onBlur={(event) => {
            setFocused(false)
            rest.onBlur?.(event)
          }}
        />
        {text ? (
          <button
            type="button"
            className="ios-search__clear"
            aria-label="Clear search"
            onMouseDown={(event) => event.preventDefault()}
            onClick={clear}
          >
            ×
          </button>
        ) : null}
      </div>
      {showCancel ? (
        <button
          type="button"
          className="ios-search__cancel"
          onMouseDown={(event) => event.preventDefault()}
          onClick={cancel}
        >
          Cancel
        </button>
      ) : null}
    </div>
  )
}
