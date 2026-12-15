import { useRef, type KeyboardEvent as ReactKeyboardEvent, type HTMLAttributes } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"

export interface SegmentedOption<T extends string = string> {
  value: T
  label: string
  disabled?: boolean
}

export interface SegmentedControlProps<T extends string = string> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue"
> {
  options: ReadonlyArray<SegmentedOption<T>>
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
  /** Required: describes what the segments choose between. */
  "aria-label": string
}

/** Mutually exclusive segments with arrow-key navigation, as on iOS. */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  className,
  ...rest
}: SegmentedControlProps<T>) {
  const fallback = (defaultValue ?? options[0]?.value) as T
  const [selected, select] = useControllableState<T>(value, fallback, onValueChange)
  const buttons = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const enabled = options.map((option, index) => ({ option, index })).filter(({ option }) => !option.disabled)
    if (enabled.length === 0) return
    const position = enabled.findIndex(({ option }) => option.value === selected)
    const delta =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0
    if (delta === 0) return
    event.preventDefault()
    const next = enabled[(position + delta + enabled.length) % enabled.length]
    select(next.option.value)
    buttons.current[next.index]?.focus()
  }

  return (
    <div role="radiogroup" className={cx("ios-segmented", className)} {...rest}>
      {options.map((option, index) => {
        const isSelected = option.value === selected
        return (
          <button
            key={option.value}
            ref={(node) => {
              buttons.current[index] = node
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            disabled={option.disabled}
            className={cx("ios-segmented__item", isSelected && "ios-segmented__item--selected")}
            onClick={() => select(option.value)}
            onKeyDown={onKeyDown}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
