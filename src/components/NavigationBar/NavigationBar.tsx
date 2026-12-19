import type { HTMLAttributes, ReactNode } from "react"
import { cx } from "../../core/cx"
import { BackChevron } from "../../core/icons"

function Heading({ level, className, children }: { level: number; className: string; children: ReactNode }) {
  const Tag = `h${level}` as "h1"
  return <Tag className={className}>{children}</Tag>
}

export interface NavigationBarProps extends HTMLAttributes<HTMLElement> {
  title: string
  /** * Heading level for the title, so it fits the page outline. Defaults to 1. */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
  /** * Shows a back button with chevron on the left. Pair with `onBack`. */
  backLabel?: string
  onBack?: () => void
  /** * Custom content on the left, used when no back button is shown. */
  leftAction?: ReactNode
  /** * Custom content on the right, for example a `Button variant="plain"`. */
  rightAction?: ReactNode
}

/** * Top bar with a centred title and optional leading and trailing actions. */
export function NavigationBar({
  title,
  headingLevel = 1,
  backLabel = "Back",
  onBack,
  leftAction,
  rightAction,
  className,
  ...rest
}: NavigationBarProps) {
  const leading = onBack ? (
    <button type="button" className="nav-bar-back" onClick={onBack} aria-label={backLabel}>
      <BackChevron className="nav-bar-chevron" />
      <span>{backLabel}</span>
    </button>
  ) : (
    leftAction
  )

  return (
    <header className={cx("nav-bar", className)} {...rest}>
      <div className="nav-bar-side nav-bar-side-leading">{leading}</div>
      <Heading level={headingLevel} className="nav-bar-title">
        {title}
      </Heading>
      <div className="nav-bar-side nav-bar-side-trailing">{rightAction}</div>
    </header>
  )
}
