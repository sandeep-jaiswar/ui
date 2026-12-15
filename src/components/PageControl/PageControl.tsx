import type { HTMLAttributes } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"

export interface PageControlProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  numberOfPages: number
  currentPage?: number
  defaultCurrentPage?: number
  /** When provided, dots become buttons so the user can jump to a page. */
  onPageChange?: (page: number) => void
  "aria-label"?: string
}

/** Row of dots showing position within a paged set of content. */
export function PageControl({
  numberOfPages,
  currentPage,
  defaultCurrentPage = 0,
  onPageChange,
  className,
  "aria-label": ariaLabel = "Page",
  ...rest
}: PageControlProps) {
  const [current, setCurrent] = useControllableState(currentPage, defaultCurrentPage, onPageChange)
  const interactive = Boolean(onPageChange)

  return (
    <div role="group" aria-label={ariaLabel} className={cx("ios-page-control", className)} {...rest}>
      {Array.from({ length: numberOfPages }, (_, index) => {
        const isCurrent = index === current
        const label = `Page ${index + 1} of ${numberOfPages}`
        return interactive ? (
          <button
            key={index}
            type="button"
            aria-label={label}
            aria-current={isCurrent ? "true" : undefined}
            className={cx("ios-page-control__dot", isCurrent && "ios-page-control__dot--current")}
            onClick={() => setCurrent(index)}
          />
        ) : (
          <span
            key={index}
            role="img"
            aria-label={isCurrent ? `${label}, current` : label}
            className={cx("ios-page-control__dot", isCurrent && "ios-page-control__dot--current")}
          />
        )
      })}
    </div>
  )
}
