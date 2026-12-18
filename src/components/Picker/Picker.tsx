import { useId, type HTMLAttributes, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"

export interface PickerOptionObject<T extends string = string> {
  value: T
  label: string
  disabled?: boolean
}

export type PickerOption<T extends string = string> = T | PickerOptionObject<T>

export interface PickerProps<T extends string = string> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
  options: ReadonlyArray<PickerOption<T>>
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
  disabled?: boolean
  /** Accessible name for the picker listbox. */
  "aria-label": string
}

function normalizeOption<T extends string>(opt: PickerOption<T>): PickerOptionObject<T> {
  return typeof opt === "string" ? { value: opt, label: opt } : opt
}

/** Wheel-style vertical selector with a hairline selection band and keyboard navigation. */
export function Picker<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  className,
  onKeyDown,
  ...rest
}: PickerProps<T>) {
  const normalized = options.map(normalizeOption)
  const fallback = (defaultValue ?? normalized[0]?.value) as T
  const [selected, setSelected] = useControllableState<T>(value, fallback, onValueChange)
  const baseId = useId()

  const enabledOptions = normalized.filter((o) => !o.disabled)

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (disabled || enabledOptions.length === 0) return

    const currentIndex = enabledOptions.findIndex((o) => o.value === selected)
    let nextIndex = -1
    if (event.key === "ArrowDown") {
      nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % enabledOptions.length
    } else if (event.key === "ArrowUp") {
      nextIndex = currentIndex <= 0 ? enabledOptions.length - 1 : currentIndex - 1
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = enabledOptions.length - 1
    }

    if (nextIndex >= 0) {
      event.preventDefault()
      setSelected(enabledOptions[nextIndex].value)
    }
  }

  const activeIndex = normalized.findIndex((o) => o.value === selected)

  return (
    <div
      role="listbox"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-activedescendant={activeIndex >= 0 ? `${baseId}-opt-${activeIndex}` : undefined}
      className={cx("ios-picker", disabled && "ios-picker--disabled", className)}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {normalized.map((opt, index) => {
        const isSelected = opt.value === selected
        const isOptionDisabled = disabled || opt.disabled
        return (
          <button
            key={opt.value}
            id={`${baseId}-opt-${index}`}
            type="button"
            role="option"
            tabIndex={-1}
            disabled={isOptionDisabled}
            aria-selected={isSelected}
            className={cx(
              "ios-picker__option",
              isSelected && "ios-picker__option--selected",
              isOptionDisabled && "ios-picker__option--disabled",
            )}
            onClick={() => {
              if (!isOptionDisabled) setSelected(opt.value)
            }}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
